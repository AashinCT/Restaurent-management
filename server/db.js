import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI
const DB_NAME = process.env.DB_NAME || 'restauranthub'

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not found in .env file')
  process.exit(1)
}

export async function connectDB() {
  try {
    console.log('🔗 Connecting to MongoDB...')
    
    await mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    })
    
    console.log('✅ Connected to MongoDB successfully!')
    console.log(`📦 Database: ${DB_NAME}`)
    
    return mongoose.connection
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message)
    console.error('   Ensure your MongoDB URI is correct and network access is enabled')
    process.exit(1)
  }
}

export function disconnectDB() {
  mongoose.disconnect()
  console.log('🔌 Disconnected from MongoDB')
}

export default mongoose
