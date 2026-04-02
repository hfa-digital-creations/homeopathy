import { deleteGallery, updateGallery } from "@/controller/gallery/gallery.controller";

export const config = {
  api: {
    bodyParser: false, // Required for multer
  },
};

/**
 * @swagger
 * /api/gallery/{id}:
 *   put:
 *     summary: Update gallery item (Image optional)
 *     tags:
 *       - Gallery
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Gallery ID
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               headline:
 *                 type: string
 *               location:
 *                 type: string
 *               heroImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Gallery updated successfully
 *       404:
 *         description: Gallery not found
 *
 *   delete:
 *     summary: Delete gallery item
 *     tags:
 *       - Gallery
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted successfully
 */

export default async function handler(req, res) {
  switch (req.method) {
    case "PUT":
      return updateGallery(req, res);

    case "DELETE":
      return deleteGallery(req, res);

    default:
      res.setHeader("Allow", ["PUT", "DELETE"]);
      return res.status(405).json({ message: "Method not allowed" });
  }
}
