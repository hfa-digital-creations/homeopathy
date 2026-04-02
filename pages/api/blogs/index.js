import multer from "multer";
import { createBlog, getAllBlogs } from "@/controller/blog/blog.controller";
import { optionalAuth, requireAuth } from "@/middleware/authMiddleware";

// Multer setup
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

// Helper to run middleware
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

/**
 * @swagger
 * /api/blogs:
 *   get:
 *     summary: Get all published blogs (Public)
 *     tags:
 *       - Blogs
 *     security: []
 *     responses:
 *       200:
 *         description: Blogs retrieved successfully
 *
 *   post:
 *     summary: Create and Auto-Publish a new blog post (Requires Token)
 *     tags:
 *       - Blogs
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               slug:
 *                 type: string
 *               category:
 *                 type: string
 *               content:
 *                 type: string
 *               featuredImage:
 *                 type: string
 *                 format: binary
 *               metaTitle:
 *                 type: string
 *               metaDescription:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 */

export default async function handler(req, res) {
  try {

    // Run multer
    await runMiddleware(req, res, upload.single("featuredImage"));
    if (req.method === "GET") {
      return getAllBlogs(req, res);
    }

    if (req.method === "POST") {
      return requireAuth(createBlog)(req, res);
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({
      success: false,
      message: `Method ${req.method} not allowed`,
    });

  } catch (error) {

    console.error("API Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
}

// Required for multer
export const config = {
  api: {
    bodyParser: false,
  },
};