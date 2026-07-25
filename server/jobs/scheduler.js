/**
 * Background Job Scheduler
 * 
 * Schedules recurring maintenance tasks like:
 * - Denormalization refresh (daily)
 * - Data consistency checks (weekly)
 * - Cleanup jobs (automated)
 * 
 * Uses node-schedule for cron-like scheduling
 * 
 * Install: npm install node-schedule
 */

import schedule from 'node-schedule'
import {
  runAllDenormalizationJobs,
  checkDataConsistency
} from './denormalization.js'

let scheduledJobs = []

/**
 * Initialize all scheduled jobs
 * Called once when server starts
 * 
 * @returns {void}
 */
export function initializeScheduler() {
  console.log('\n' + '═'.repeat(60))
  console.log('📅 INITIALIZING BACKGROUND JOB SCHEDULER')
  console.log('═'.repeat(60))
  
  try {
    // Job 1: Daily denormalization refresh at 2 AM
    const denormJob = schedule.scheduleJob('0 2 * * *', async () => {
      try {
        await runAllDenormalizationJobs()
      } catch (error) {
        console.error('❌ Scheduled denormalization job failed:', error.message)
      }
    })
    scheduledJobs.push(denormJob)
    console.log('✅ Job 1: Daily denormalization refresh scheduled (2:00 AM)')
    
    // Job 2: Weekly consistency check on Sunday at 3 AM
    const consistencyJob = schedule.scheduleJob('0 3 * * 0', async () => {
      try {
        await checkDataConsistency()
      } catch (error) {
        console.error('❌ Scheduled consistency check failed:', error.message)
      }
    })
    scheduledJobs.push(consistencyJob)
    console.log('✅ Job 2: Weekly consistency check scheduled (Sunday 3:00 AM)')
    
    console.log('═'.repeat(60))
    console.log(`📊 Total scheduled jobs: ${scheduledJobs.length}`)
    console.log('═'.repeat(60) + '\n')
    
  } catch (error) {
    console.error('❌ Scheduler initialization failed:', error.message)
    throw error
  }
}

/**
 * Gracefully shutdown all scheduled jobs
 * Called when server shuts down
 * 
 * @returns {void}
 */
export function shutdownScheduler() {
  console.log('\n🛑 Shutting down job scheduler...')
  scheduledJobs.forEach(job => {
    job.cancel()
  })
  console.log(`✅ Cancelled ${scheduledJobs.length} scheduled jobs`)
}

/**
 * Manually trigger a denormalization job (for admin endpoints)
 * Useful for immediate refresh without waiting for scheduled time
 * 
 * @returns {Promise<Object>} Job execution results
 */
export async function triggerDenormalizationJob() {
  console.log('🔄 Manual trigger: Denormalization job')
  return await runAllDenormalizationJobs()
}

/**
 * Manually trigger a consistency check (for admin endpoints)
 * 
 * @returns {Promise<Object>} Consistency check results
 */
export async function triggerConsistencyCheck() {
  console.log('🔍 Manual trigger: Consistency check')
  return await checkDataConsistency()
}

/**
 * Get status of all scheduled jobs
 * 
 * @returns {Array} Job information
 */
export function getScheduledJobsStatus() {
  return scheduledJobs.map((job, index) => ({
    id: index + 1,
    nextInvocation: job.nextInvocation(),
    status: 'scheduled'
  }))
}

export default {
  initializeScheduler,
  shutdownScheduler,
  triggerDenormalizationJob,
  triggerConsistencyCheck,
  getScheduledJobsStatus
}
