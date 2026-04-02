import nextConnect from "next-connect";
import multer from "multer";
import {
  getSingleBlog,
  updateBlog,
  deleteBlog,
} from "@/controller/blog/blog.controller";
import { requireAuth } from "@/middleware/authMiddleware";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const handler = nextConnect({
  onError(error, req, res) {
    res.status(500).json({ success: false, message: error.message });
  },
  onNoMatch(req, res) {
    res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  },
});

/**
 * @swagger
 * /api/blogs/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: Blog ID
 *
 *   get:
 *     summary: Get a single blog by ID
 *     tags:
 *       - Blogs
 *     responses:
 *       200:
 *         description: Blog retrieved successfully
 *
 *   put:
 *     summary: Update a blog post (Requires Token)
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
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *               featuredImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Blog updated successfully
 *
 *   delete:
 *     summary: Delete a blog post (Requires Token)
 *     tags:
 *       - Blogs
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Blog deleted successfully
 */

handler.use(upload.single("featuredImage"));

handler.get(getSingleBlog);
handler.put((req, res) => requireAuth(updateBlog)(req, res));
handler.delete((req, res) => requireAuth(deleteBlog)(req, res));

export const config = {
  api: {
    bodyParser: false,
  },
};

export default handler;