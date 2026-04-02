import Blog from "@/model/blog/blog.model";
import connectDb from "@/lib/db";
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const getPublicId = (url) => {
  if (!url || typeof url !== "string") return null;

  try {
    const matches = url.match(/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z]+$/);
    return matches ? matches[1] : null;
  } catch {
    return null;
  }
};
// GET ALL
export const getAllBlogs = async (req, res) => {
  try {

    await connectDb();

    // Query params
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    // Search filter
    const filter = {
      is_publishing: true,
      title: { $regex: search, $options: "i" }
    };

    // Total count
    const total = await Blog.countDocuments(filter);

    // Fetch paginated data
    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: blogs,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// GET SINGLE
// GET SINGLE BLOG
export const getSingleBlog = async (req, res) => {
  try {
    await connectDb();

    // 1. Extract ID safely
    const { id } = req.query;

    // In some Next.js configurations, id might come as an array [id]
    const cleanId = Array.isArray(id) ? id[0] : id;

    if (!cleanId) {
      return res.status(400).json({ success: false, message: "ID parameter is missing" });
    }

    // 2. Find the blog
    const blog = await Blog.findById(cleanId);

    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog post not found" });
    }

    // 3. Return response
    res.status(200).json({ success: true, data: blog });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error: " + error.message });
  }
};

export const createBlog = async (req, res) => {
  try {
    await connectDb();

    let imageUrl = "";

    if (req.file) {
      const upload = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "blog_posts" },
          (error, result) => {
            if (error) reject(error);
            resolve(result);
          }
        );

        stream.end(req.file.buffer);
      });

      imageUrl = upload.secure_url;
    }

    const blog = await Blog.create({
      ...req.body,
      featuredImage: imageUrl,
    });

    res.status(201).json({
      success: true,
      data: blog,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE (Delete old image if changed)
export const updateBlog = async (req, res) => {
  try {

    await connectDb();

    const id = req.query.id;

    const oldBlog = await Blog.findById(id);

    if (!oldBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    let updateData = { ...req.body };

    if (req.file) {

      if (oldBlog.featuredImage) {

        const publicId = getPublicId(oldBlog.featuredImage);

        if (publicId) {
          await cloudinary.uploader.destroy(publicId);
        }

      }

      const upload = await new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
          { folder: "blog_posts" },
          (error, result) => {
            if (error) reject(error);
            resolve(result);
          }
        );

        stream.end(req.file.buffer);

      });

      updateData.featuredImage = upload.secure_url;

    }

    const updated = await Blog.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: updated,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// DELETE (Delete from DB + Cloudinary)
export const deleteBlog = async (req, res) => {
  await connectDb();
  const id = req.query.id;

  const blog = await Blog.findById(id);
  if (!blog)
    return res.status(404).json({ message: "Not found" });

  // ✅ Safe Cloudinary delete
  try {
    const publicId = getPublicId(blog.featuredImage);

    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    }
  } catch (err) {
    console.log("Cloudinary delete skipped:", err.message);
  }

  await Blog.findByIdAndDelete(id);

  res.status(200).json({
    success: true,
    message: "Deleted successfully",
  });
};