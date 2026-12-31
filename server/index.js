import 'dotenv/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import fs from 'node:fs'
import GoogleReview from './models/GoogleReview.js'

const app = express()
const port = Number(process.env.API_PORT || 3001)
const mongoUri = process.env.MONGODB_URI
const googleApiKey = process.env.GOOGLE_PLACES_API_KEY
const googlePlaceId = process.env.GOOGLE_PLACE_ID

app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }))
app.use(express.json())

let syncPromise = null
let lastSyncAt = null

async function connectDatabase() {
  if (!mongoUri) return false
  if (mongoose.connection.readyState === 1) return true
  await mongoose.connect(mongoUri)
  return true
}

async function syncGoogleReviews() {
  if (syncPromise) return syncPromise
  syncPromise = (async () => {
    if (!googleApiKey || !googlePlaceId) {
      return { configured: false, synced: 0 }
    }

    const placeUrl =
      `https://places.googleapis.com/v1/places/${encodeURIComponent(googlePlaceId)}`

    const response = await fetch(placeUrl, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': googleApiKey,
        'X-Goog-FieldMask':
          'displayName,rating,userRatingCount,reviews.authorAttribution,'
          + 'reviews.rating,reviews.text,reviews.publishTime,reviews.relativePublishTimeDescription',
      },
    })

    if (!response.ok) {
      const details = await response.text()
      throw new Error(`Google Places sync failed (${response.status}): ${details}`)
    }

    const place = await response.json()
    const reviews = Array.isArray(place.reviews) ? place.reviews : []

    await connectDatabase()

    for (const review of reviews) {
      const authorName =
        review.authorAttribution?.displayName ||
        review.authorAttribution?.text ||
        'Google reviewer'
      const googleReviewId =
        `${googlePlaceId}-${authorName}-${review.publishTime || review.relativePublishTimeDescription || ''}`
      const text =
        typeof review.text?.text === 'string'
          ? review.text.text
          : typeof review.text === 'string'
            ? review.text
            : ''

      await GoogleReview.findOneAndUpdate(
        { googleReviewId },
        {
          googleReviewId,
          authorName,
          authorPhotoUrl: review.authorAttribution?.photoUri || '',
          rating: Number(review.rating || 5),
          text,
          relativePublishTime:
            review.relativePublishTimeDescription ||
            '',
          publishTime: review.publishTime ? new Date(review.publishTime) : null,
        },
        { upsert: true, setDefaultsOnInsert: true },
      )
    }

    lastSyncAt = new Date()
    return {
      configured: true,
      synced: reviews.length,
      placeName: place.displayName?.text || '',
      rating: Number(place.rating || 0),
      userRatingCount: Number(place.userRatingCount || 0),
      lastSyncAt,
    }
  })()

  try {
    return await syncPromise
  } finally {
    syncPromise = null
  }
}

app.get('/api/health', (_request, response) => {
  response.json({
    ok: true,
    databaseConfigured: Boolean(mongoUri),
    googleConfigured: Boolean(googleApiKey && googlePlaceId),
  })
})

app.get('/api/reviews', async (request, response) => {
  try {
    if (!mongoUri) {
      return response.status(503).json({
        reviews: [],
        averageRating: 0,
        ratingCount: 0,
        configured: false,
        error: 'MongoDB is not configured.',
      })
    }
    await connectDatabase()
    if (
      mongoUri &&
      googleApiKey &&
      googlePlaceId &&
      (!lastSyncAt || Date.now() - lastSyncAt.getTime() >= 6 * 60 * 60 * 1000)
    ) {
      await syncGoogleReviews().catch(() => undefined)
    }
    const limit = Math.min(Number(request.query.limit || 20), 50)
    const reviews = await GoogleReview.find({})
      .sort({ publishTime: -1, createdAt: -1 })
      .limit(limit)
      .lean()

    const ratings = reviews.map((review) => review.rating)
    const averageRating =
      ratings.length
        ? ratings.reduce((total, rating) => total + rating, 0) / ratings.length
        : 0

    response.json({
      reviews: reviews.map((review) => ({
        id: review.googleReviewId,
        name: review.authorName,
        photoUrl: review.authorPhotoUrl,
        rating: review.rating,
        comment: review.text,
        relativePublishTime: review.relativePublishTime,
        publishTime: review.publishTime,
      })),
      averageRating,
      ratingCount: reviews.length,
      configured: Boolean(mongoUri),
      googleConfigured: Boolean(googleApiKey && googlePlaceId),
      lastSyncAt,
    })
  } catch (error) {
    response.status(503).json({
      reviews: [],
      averageRating: 0,
      ratingCount: 0,
      configured: false,
      googleConfigured: Boolean(googleApiKey && googlePlaceId),
      error: error instanceof Error ? error.message : 'MongoDB connection failed.',
    })
  }
})

app.post('/api/reviews/sync', async (_request, response) => {
  try {
    const result = await syncGoogleReviews()
    response.json(result)
  } catch (error) {
    response.status(500).json({
      configured: false,
      synced: 0,
      error: error instanceof Error ? error.message : 'Review sync failed.',
    })
  }
})

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir))
  app.use((_request, response) => response.sendFile(path.join(distDir, 'index.html')))
}

app.listen(port, async () => {
  console.log(`Zonortho API listening on http://localhost:${port}`)

  if (mongoUri) {
    await connectDatabase().catch((error) => {
      console.error('MongoDB connection failed:', error.message)
    })
  }

  if (googleApiKey && googlePlaceId) {
    await syncGoogleReviews().catch((error) => {
      console.error('Initial Google review sync failed:', error.message)
    })
  }

  setInterval(() => {
    syncGoogleReviews().catch((error) => {
      console.error('Scheduled Google review sync failed:', error.message)
    })
  }, 6 * 60 * 60 * 1000)
})
