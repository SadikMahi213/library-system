import mongoose, { Schema, models, model } from 'mongoose';

export interface IBook {
  _id: mongoose.Types.ObjectId;
  title: string;
  author: string;
  description: string;
  category: 'Story' | 'Tech' | 'Science';
  available_quantity: number;
  image_url: string;
}

const BookSchema = new Schema<IBook>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    category: {
      type: String,
      enum: ['Story', 'Tech', 'Science'],
      required: [true, 'Category is required'],
    },
    available_quantity: {
      type: Number,
      required: [true, 'Available quantity is required'],
      min: 0,
      default: 1,
    },
    image_url: {
      type: String,
      required: [true, 'Image URL is required'],
    },
  },
  {
    timestamps: true,
  }
);

export const Book = models.Book || model<IBook>('Book', BookSchema);