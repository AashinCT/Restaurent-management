/**
 * Environment Configuration Module
 * Purpose: Centralize all environment variable validation and access
 * File: server/config/environment.js
 */

import dotenv from 'dotenv'

dotenv.config()

/**
 * Required environment variables
 */
const REQUIRED_VARS = [
  'MONGODB_URI',
  'JWT_SECRET',
  'PORT',
]

/**
 * Validate that all required environment variables are set
 */
function validateEnvironment() {
  const missing = REQUIRED_VARS.filter(varName => !process.env[varName])
  
  if (missing.length > 0) {
    console.error('❌ Missing required environment variables:')
    missing.forEach(varName => {
      console.error(`   - ${varName}`)
    })
    throw new Error(`Missing environment variables: ${missing.join(', ')}`)
  }
}

/**
 * Export environment configuration
 */
export const env = {
  // Server
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  apiUrl: process.env.API_URL || 'http://localhost:3001',
  
  // Database
  mongodbUri: process.env.MONGODB_URI,
  dbName: process.env.DB_NAME || 'restauranthub',
  
  // JWT
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '30d',
  
  // CORS
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  corsCredentials: process.env.CORS_CREDENTIALS === 'true',
  
  // Files
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '52428800', 10),
  uploadDir: process.env.UPLOAD_DIR || './server/uploads',
  
  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',
  logFile: process.env.LOG_FILE || './logs/server.log',
  
  // Feature Flags
  enableReservations: process.env.ENABLE_RESERVATIONS === 'true',
  enableDelivery: process.env.ENABLE_DELIVERY === 'true',
  enablePayments: process.env.ENABLE_PAYMENTS === 'true',
  enableNotifications: process.env.ENABLE_NOTIFICATIONS === 'true',
  
  // Development helpers
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',
}

// Validate on import
validateEnvironment()

console.log('✅ Environment variables validated')

export default env
