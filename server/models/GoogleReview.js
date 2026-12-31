import mongoose from 'mongoose'

const GoogleReviewSchema = new mongoose.Schema(
  {
    googleReviewId: { type: String, required: true, unique: true, index: true },
    authorName: { type: String, required: true },
    authorPhotoUrl: { type: String, default: '' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, default: '' },
    relativePublishTime: { type: String, default: '' },
    publishTime: { type: Date, default: null },
  },
  { timestamps: true },
)

export default mongoose.models.GoogleReview ||
  mongoose.model('GoogleReview', GoogleReviewSchema)
