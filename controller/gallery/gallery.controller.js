import Gallery from "@/model/gallery/gallery.model";
import connectDb from "@/lib/db";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import streamifier from "streamifier";

// ✅ Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ Multer Memory Storage
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// Helper to run middleware in Next.js
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

// ✅ CREATE GALLERY
export const createGallery = async (req, res) => {
  await connectDb();

  try {
    // Run multer
    await runMiddleware(req, res, upload.single("heroImage"));

    const { headline, location } = req.body;

    if (!headline || !location || !req.file) {
      return res.status(400).json({
        success: false,
        message: "All fields including image are required",
      });
    }

    // Upload to Cloudinary using stream
    const uploadStream = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "gallery" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const result = await uploadStream();

    const newGallery = await Gallery.create({
      headline,
      location,
      heroImage: result.secure_url,
    });

    res.status(201).json({
      success: true,
      data: newGallery,
    });

  } catch (error) {
    console.error("CREATE GALLERY ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ✅ GET ALL
export const getAllGallery = async (req, res) => {

  await connectDb();

  const page = Number(req.query.page) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const data = await Gallery.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    data,
  });

};

// ✅ DELETE
export const deleteGallery = async (req, res) => {
  await connectDb();
  const { id } = req.query;

  const gallery = await Gallery.findById(id);
  if (!gallery) {
    return res.status(404).json({
      success: false,
      message: "Not found",
    });
  }

  // Delete image from cloudinary safely
  try {
    const publicId = gallery.heroImage
      ?.split("/upload/")[1]
      ?.split(".")[0];

    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    }
  } catch (err) {
    console.log("Cloudinary delete skipped");
  }

  await Gallery.findByIdAndDelete(id);

  res.status(200).json({
    success: true,
    message: "Deleted successfully",
  });
};

// ✅ UPDATE GALLERY
export const updateGallery = async (req, res) => {
  await connectDb();

  try {
    const { id } = req.query;

    const gallery = await Gallery.findById(id);
    if (!gallery) {
      return res.status(404).json({
        success: false,
        message: "Gallery not found",
      });
    }

    // Run multer (image optional)
    await runMiddleware(req, res, upload.single("heroImage"));

    const { headline, location } = req.body;

    // Update text fields if provided
    if (headline) gallery.headline = headline;
    if (location) gallery.location = location;

    // If new image uploaded → replace
    if (req.file) {
      // Delete old image from Cloudinary
      try {
        const publicId = gallery.heroImage
          ?.split("/upload/")[1]
          ?.split(".")[0];

        if (publicId) {
          await cloudinary.uploader.destroy(publicId);
        }
      } catch (err) {
        console.log("Old image delete skipped");
      }

      // Upload new image
      const uploadStream = () =>
        new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "gallery" },
            (error, result) => {
              if (result) resolve(result);
              else reject(error);
            }
          );
          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });

      const result = await uploadStream();

      gallery.heroImage = result.secure_url;
    }

    await gallery.save();

    res.status(200).json({
      success: true,
      message: "Gallery updated successfully",
      data: gallery,
    });

  } catch (error) {
    console.error("UPDATE GALLERY ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
