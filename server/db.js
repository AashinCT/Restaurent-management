import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('❌  MONGODB_URI is not defined in .env')
  console.error('    Copy .env.example → .env and fill in your Atlas connection string.')
  process.exit(1)
}

const OPTIONS = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  connectTimeoutMS: 30000,
}

export async function connectDB(retries = 5) {
  // Demo mode - if DEMO_MODE is set, skip database
  if (process.env.DEMO_MODE === 'true') {
    console.log('📌  Demo Mode: Running without database connection')
    return null
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await mongoose.connect(MONGODB_URI, OPTIONS)
      const host = mongoose.connection.host
      console.log(`✅  MongoDB connected → ${host}`)
      return mongoose.connection
    } catch (err) {
      const isLast = attempt === retries
      console.error(`❌  MongoDB attempt ${attempt}/${retries} failed: ${err.message}`)

      if (err.message.includes('whitelist') || err.message.includes('IP')) {
        console.error('')
        console.error('  ⚠️  Your IP is not whitelisted in MongoDB Atlas.')
        console.error('  👉  Fix: cloud.mongodb.com → Security → Network Access')
        console.error('       → Add IP Address → Allow Access From Anywhere (0.0.0.0/0)')
        console.error('')
      }

      if (isLast) {
        console.error('💀  All connection attempts exhausted.')
        console.warn('⚠️   Continuing without database in DEMO mode...')
        return null  // Allow server to continue without database
      }

      const delay = attempt * 3000
      console.log(`⏳  Retrying in ${delay / 1000}s…`)
      await new Promise(r => setTimeout(r, delay))
    }
  }
}

export function disconnectDB() {
  mongoose.disconnect()
  console.log('🔌  MongoDB disconnected')
}

mongoose.connection.on('disconnected', () => console.warn('⚠️   MongoDB disconnected'))
mongoose.connection.on('reconnected',  () => console.log('🔄  MongoDB reconnected'))
mongoose.connection.on('error',        err => console.error('❌  MongoDB error:', err.message))

export default mongoose
