/**
 * Database Configuration Module
 * Purpose: Centralized MongoDB connection setup with error handling
 * File: server/config/database.js
 */

import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI
const DB_NAME = process.env.DB_NAME || 'restauranthub'

if (!MONGODB_URI) {
  throw new Error('❌ MONGODB_URI is not defined in .env file')
}

const mongooseOptions = {
  dbName: DB_NAME,
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  connectTimeoutMS: 10000,
  retryWrites: true,
  w: 'majority',
}

/**
 * Connect to MongoDB Atlas
 * @returns {Promise<typeof mongoose>} - Mongoose connection
 */
export async function connectDatabase() {
  try {
    console.log('\n📡 Attempting to connect to MongoDB...')
    console.log(`📍 Database: ${DB_NAME}`)
    
    const connection = await mongoose.connect(MONGODB_URI, mongooseOptions)
    
    console.log(`✅ MongoDB Connected Successfully`)
    console.log(`   Host: ${connection.connection.host}`)
    console.log(`   Database: ${connection.connection.name}`)
    
    return connection
  } catch (error) {
    console.error('\n❌ MongoDB Connection Failed')
    console.error(`   Error: ${error.message}`)
    
    if (error.message.includes('getaddrinfo')) {
      console.error('   💡 Check your internet connection')
    } else if (error.message.includes('authentication failed')) {
      console.error('   💡 Check your MongoDB credentials in .env')
    } else if (error.message.includes('IP address')) {
      console.error('   💡 Check IP whitelist in MongoDB Atlas')
      console.error('   📌 Add your IP: cloud.mongodb.com → Security → Network Access')
    }
    
    throw error
  }
}

/**
 * Disconnect from MongoDB
 */
export function disconnectDatabase() {
  mongoose.disconnect()
  console.log('🔌 MongoDB Disconnected')
}

/**
 * Handle connection events
 */
mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err.message)
})

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected')
})

mongoose.connection.on('reconnected', () => {
  console.log('🔄 MongoDB reconnected')
})

export default mongoose
