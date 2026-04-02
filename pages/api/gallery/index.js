import { createGallery, getAllGallery } from "@/controller/gallery/gallery.controller";

/**
 * @swagger
 * /api/gallery:
 *   get:
 *     summary: Get all gallery items
 *     tags:
 *       - Gallery
 *     responses:
 *       200:
 *         description: Gallery list fetched successfully
 *
 *   post:
 *     summary: Create a new gallery item (Upload Image)
 *     tags:
 *       - Gallery
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - headline
 *               - location
 *               - heroImage
 *             properties:
 *               headline:
 *                 type: string
 *                 example: Natural Healing for a Better Life
 *               location:
 *                 type: string
 *                 example: Mumbai
 *               heroImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Gallery created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  switch (req.method) {
    case "POST":
      return createGallery(req, res);

    case "GET":
      return getAllGallery(req, res);

    default:
      res.setHeader("Allow", ["POST", "GET"]);
      return res.status(405).json({ message: "Method not allowed" });
  }
}