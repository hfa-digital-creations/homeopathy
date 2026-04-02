import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
  {
    headline: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    heroImage: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Gallery ||
  mongoose.model("Gallery", gallerySchema);
