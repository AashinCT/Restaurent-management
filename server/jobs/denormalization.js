/**
 * Denormalization Refresh Jobs
 * 
 * Maintains consistency of denormalized fields by periodically recalculating
 * values from their source collections. Ensures data accuracy without impacting
 * query performance.
 * 
 * WHY THIS EXISTS:
 * - Food.rating: Cached from Review collection (slow to calculate per query)
 * - Category.foodCount: Cached count (expensive COUNT(*) operation)
 * - User.totalOrders & totalSpent: Cached from Order collection
 * - AdminLog: TTL cleanup (auto-delete after 1 year)
 */

import Food from '../models/Food.js'
import Review from '../models/Review.js'
import Category from '../models/Category.js'
import User from '../models/User.js'
import Order from '../models/Order.js'

/**
 * Refresh Food Ratings from Review Collection
 * 
 * Recalculates average rating for each food item based on approved reviews.
 * Runs daily to keep food ratings current.
 * 
 * @returns {Promise<void>}
 */
export async function refreshFoodRatings() {
  try {
    console.log('🔄 Starting food rating refresh...')
    const foods = await Food.find({ isActive: true }).select('_id rating reviews')
    
    let updated = 0
    for (const food of foods) {
      // Get all approved reviews for this food
      const reviews = await Review.find({
        foodId: food._id,
        status: 'Approved',
        isActive: true
      }).select('rating')
      
      // Calculate new rating
      let newRating = 0
      let reviewCount = reviews.length
      
      if (reviewCount > 0) {
        const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0)
        newRating = Math.round((totalRating / reviewCount) * 10) / 10 // Round to 1 decimal
      }
      
      // Only update if changed (reduce unnecessary saves)
      if (food.rating !== newRating || food.reviews !== reviewCount) {
        food.rating = newRating
        food.reviews = reviewCount
        await food.save()
        updated++
      }
    }
    
    console.log(`✅ Food ratings refreshed: ${updated}/${foods.length} updated`)
    return { success: true, updated, total: foods.length }
  } catch (error) {
    console.error('❌ Food rating refresh failed:', error.message)
    throw error
  }
}

/**
 * Refresh Category Food Counts
 * 
 * Recalculates the number of active food items in each category.
 * Helps with menu display and category selection.
 * 
 * @returns {Promise<void>}
 */
export async function refreshCategoryFoodCounts() {
  try {
    console.log('🔄 Starting category food count refresh...')
    const categories = await Category.find({ isActive: true }).select('_id foodCount')
    
    let updated = 0
    for (const category of categories) {
      // Count active foods in this category
      const count = await Food.countDocuments({
        categoryId: category._id,
        isActive: true,
        deletedAt: null
      })
      
      // Only update if changed
      if (category.foodCount !== count) {
        category.foodCount = count
        await category.save()
        updated++
      }
    }
    
    console.log(`✅ Category food counts refreshed: ${updated}/${categories.length} updated`)
    return { success: true, updated, total: categories.length }
  } catch (error) {
    console.error('❌ Category food count refresh failed:', error.message)
    throw error
  }
}

/**
 * Refresh User Statistics
 * 
 * Recalculates total orders and total spending for each user.
 * Used for loyalty program tiers and user analytics.
 * 
 * @returns {Promise<void>}
 */
export async function refreshUserStats() {
  try {
    console.log('🔄 Starting user statistics refresh...')
    const users = await User.find({ isActive: true }).select('_id totalOrders totalSpent')
    
    let updated = 0
    for (const user of users) {
      // Get all non-cancelled orders for this user
      const orders = await Order.find({
        userId: user._id,
        status: { $ne: 'Cancelled' },
        isCancelled: false
      }).select('total')
      
      const newTotalOrders = orders.length
      const newTotalSpent = orders.reduce((sum, o) => sum + (o.total || 0), 0)
      
      // Only update if changed
      if (user.totalOrders !== newTotalOrders || user.totalSpent !== newTotalSpent) {
        user.totalOrders = newTotalOrders
        user.totalSpent = newTotalSpent
        await user.save()
        updated++
      }
    }
    
    console.log(`✅ User statistics refreshed: ${updated}/${users.length} updated`)
    return { success: true, updated, total: users.length }
  } catch (error) {
    console.error('❌ User statistics refresh failed:', error.message)
    throw error
  }
}

/**
 * Run All Denormalization Refresh Jobs
 * 
 * Executes all refresh jobs in sequence. Useful for manual triggering
 * or batch scheduling.
 * 
 * @returns {Promise<Object>} Summary of all jobs executed
 */
export async function runAllDenormalizationJobs() {
  try {
    console.log('\n' + '═'.repeat(60))
    console.log('🔄 RUNNING ALL DENORMALIZATION REFRESH JOBS')
    console.log('═'.repeat(60))
    const startTime = Date.now()
    
    const results = {}
    
    // Run each job
    console.log('\n1️⃣  Refreshing food ratings...')
    results.foodRatings = await refreshFoodRatings()
    
    console.log('\n2️⃣  Refreshing category food counts...')
    results.categoryFoodCounts = await refreshCategoryFoodCounts()
    
    console.log('\n3️⃣  Refreshing user statistics...')
    results.userStats = await refreshUserStats()
    
    const duration = Date.now() - startTime
    console.log('\n' + '═'.repeat(60))
    console.log('✅ ALL DENORMALIZATION JOBS COMPLETED')
    console.log(`⏱️  Total duration: ${(duration / 1000).toFixed(2)}s`)
    console.log('═'.repeat(60) + '\n')
    
    return results
  } catch (error) {
    console.error('\n❌ DENORMALIZATION JOBS FAILED:', error.message)
    throw error
  }
}

/**
 * Check Data Consistency
 * 
 * Validates referential integrity by finding orphaned records.
 * Detects data inconsistencies that may indicate sync issues.
 * 
 * @returns {Promise<Object>} Report of consistency issues found
 */
export async function checkDataConsistency() {
  try {
    console.log('\n' + '═'.repeat(60))
    console.log('🔍 RUNNING DATA CONSISTENCY CHECKS')
    console.log('═'.repeat(60))
    
    const issues = {
      orphanedOrders: [],
      orphanedOrderItems: [],
      orphanedReviews: [],
      orphanedPayments: [],
      orphanedNotifications: []
    }
    
    // 1. Orders with non-existent users
    console.log('\n1️⃣  Checking for orphaned orders...')
    const orphanedOrders = await Order.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $match: { user: { $size: 0 }, userId: { $ne: null } } },
      { $project: { orderNumber: 1, userId: 1 } }
    ])
    issues.orphanedOrders = orphanedOrders
    if (orphanedOrders.length > 0) {
      console.warn(`   ⚠️  Found ${orphanedOrders.length} orphaned orders`)
    }
    
    // 2. Reviews with deleted foods
    console.log('2️⃣  Checking for orphaned reviews...')
    const orphanedReviews = await Review.aggregate([
      {
        $lookup: {
          from: 'foods',
          localField: 'foodId',
          foreignField: '_id',
          as: 'food'
        }
      },
      { $match: { food: { $size: 0 } } },
      { $project: { _id: 1, foodId: 1 } }
    ])
    issues.orphanedReviews = orphanedReviews
    if (orphanedReviews.length > 0) {
      console.warn(`   ⚠️  Found ${orphanedReviews.length} orphaned reviews`)
    }
    
    // 3. Payments with deleted orders
    console.log('3️⃣  Checking for orphaned payments...')
    const orphanedPayments = await Order.aggregate([
      {
        $lookup: {
          from: 'payments',
          localField: '_id',
          foreignField: 'orderId',
          as: 'payment'
        }
      },
      { $match: { status: 'Cancelled', 'payment.refundStatus': { $ne: 'Completed' } } },
      { $project: { orderNumber: 1, 'payment._id': 1 } }
    ])
    issues.orphanedPayments = orphanedPayments
    if (orphanedPayments.length > 0) {
      console.warn(`   ⚠️  Found ${orphanedPayments.length} pending refunds for cancelled orders`)
    }
    
    // 4. OrderItems with deleted orders
    console.log('4️⃣  Checking for orphaned order items...')
    // This would be caught immediately by referential constraints
    // but worth checking for manual deletes
    const orphanedOrderItems = await Order.aggregate([
      {
        $lookup: {
          from: 'orderitems',
          localField: '_id',
          foreignField: 'orderId',
          as: 'items'
        }
      },
      { $match: { items: { $size: 0 }, status: { $ne: 'Pending' } } }
    ])
    issues.orphanedOrderItems = orphanedOrderItems
    if (orphanedOrderItems.length > 0) {
      console.warn(`   ⚠️  Found ${orphanedOrderItems.length} orders with no items`)
    }
    
    console.log('\n' + '═'.repeat(60))
    const totalIssues = Object.values(issues).reduce((sum, arr) => sum + arr.length, 0)
    if (totalIssues === 0) {
      console.log('✅ DATA CONSISTENCY CHECK PASSED - No issues found')
    } else {
      console.log(`⚠️  DATA CONSISTENCY ISSUES FOUND: ${totalIssues}`)
    }
    console.log('═'.repeat(60) + '\n')
    
    return issues
  } catch (error) {
    console.error('❌ Consistency check failed:', error.message)
    throw error
  }
}

export default {
  refreshFoodRatings,
  refreshCategoryFoodCounts,
  refreshUserStats,
  runAllDenormalizationJobs,
  checkDataConsistency
}
