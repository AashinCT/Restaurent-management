/**
 * Admin Job Management Routes
 * 
 * Provides endpoints for admins to manually trigger maintenance jobs
 * and view job status/history.
 * 
 * Routes:
 * POST   /api/admin/jobs/denormalization  - Run denormalization refresh now
 * POST   /api/admin/jobs/consistency      - Run consistency check now
 * GET    /api/admin/jobs/status           - View scheduled job status
 */

import express from 'express'
import {
  triggerDenormalizationJob,
  triggerConsistencyCheck,
  getScheduledJobsStatus
} from '../jobs/scheduler.js'

const router = express.Router()

/**
 * POST /api/admin/jobs/denormalization
 * 
 * Manually trigger denormalization refresh job
 * Recalculates: food ratings, category counts, user stats
 * 
 * REQUIRES: admin role
 * 
 * @returns {Object} Job results
 */
router.post('/denormalization', async (req, res) => {
  try {
    // TODO: Add admin authorization middleware
    // if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    
    console.log('📞 Admin requested denormalization job')
    const results = await triggerDenormalizationJob()
    
    res.json({
      success: true,
      message: 'Denormalization job triggered successfully',
      results
    })
  } catch (error) {
    console.error('❌ Denormalization job error:', error.message)
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

/**
 * POST /api/admin/jobs/consistency
 * 
 * Manually trigger consistency check
 * Finds orphaned records and referential integrity issues
 * 
 * REQUIRES: admin role
 * 
 * @returns {Object} Issues found report
 */
router.post('/consistency', async (req, res) => {
  try {
    // TODO: Add admin authorization middleware
    // if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    
    console.log('📞 Admin requested consistency check')
    const issues = await triggerConsistencyCheck()
    
    res.json({
      success: true,
      message: 'Consistency check completed',
      issues
    })
  } catch (error) {
    console.error('❌ Consistency check error:', error.message)
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

/**
 * GET /api/admin/jobs/status
 * 
 * View next invocation times for all scheduled jobs
 * Helps verify scheduler is running correctly
 * 
 * REQUIRES: admin role
 * 
 * @returns {Array} Job status information
 */
router.get('/status', (req, res) => {
  try {
    // TODO: Add admin authorization middleware
    // if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    
    const jobStatus = getScheduledJobsStatus()
    
    res.json({
      success: true,
      scheduledJobs: jobStatus,
      message: 'Scheduler is running',
      nextJobs: jobStatus.map(job => ({
        id: job.id,
        nextRun: job.nextInvocation?.toISOString() || 'No invocation scheduled'
      }))
    })
  } catch (error) {
    console.error('❌ Job status error:', error.message)
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

export default router
