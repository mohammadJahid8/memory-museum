import mongoose from 'mongoose';
import { CATEGORIES, MOODS, STATUSES } from '../constants.js';

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A title is required.'],
      trim: true,
      maxlength: [120, 'Title must be 120 characters or fewer.'],
    },
    status: {
      type: String,
      required: [true, 'Status (lost or found) is required.'],
      enum: { values: STATUSES, message: 'Status must be "lost" or "found".' },
    },
    category: {
      type: String,
      required: [true, 'A category is required.'],
      enum: { values: CATEGORIES, message: '{VALUE} is not a valid category.' },
    },
    mood: {
      type: String,
      required: [true, 'A mood is required.'],
      enum: { values: MOODS, message: '{VALUE} is not a valid mood.' },
    },
    location: {
      type: String,
      required: [true, 'A location is required.'],
      trim: true,
      maxlength: [200, 'Location must be 200 characters or fewer.'],
    },
    dateFoundOrLost: {
      type: String,
      required: [true, 'A date is required.'],
      trim: true,
      maxlength: [60, 'Date must be 60 characters or fewer.'],
    },
    story: {
      type: String,
      required: [true, 'A story is required.'],
      trim: true,
      maxlength: [5000, 'Story must be 5000 characters or fewer.'],
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) =>
        (Array.isArray(tags) ? tags : [])
          .map((tag) => String(tag).trim())
          .filter(Boolean)
          .slice(0, 15),
    },
    coverImage: {
      type: String,
      required: [true, 'A cover image is required.'],
    },
    images: {
      type: [String],
      default: [],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

postSchema.index({
  title: 'text',
  location: 'text',
  story: 'text',
  tags: 'text',
});

postSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform(_doc, ret) {
    delete ret._id;
    return ret;
  },
});

export const Post = mongoose.model('Post', postSchema);
