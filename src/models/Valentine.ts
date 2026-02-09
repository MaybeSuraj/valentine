import mongoose, { Schema, Document } from "mongoose";

export interface IValentine extends Document {
  shortId: string;
  senderName: string;
  recipientName: string;
  message: string;
  images: string[];
  createdAt: Date;
}

const ValentineSchema = new Schema<IValentine>(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    senderName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    recipientName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator: (v: string[]) => v.length <= 4,
        message: "Maximum 4 images allowed",
      },
    },
  },
  { timestamps: true }
);

export default mongoose.models.Valentine ||
  mongoose.model<IValentine>("Valentine", ValentineSchema);
