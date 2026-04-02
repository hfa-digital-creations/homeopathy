import mongoose from "mongoose";
import { getUserById, deleteUser, updateUser } from "@/controller/admin/adminUser.controller";
import { requireAuth } from "@/middleware/authMiddleware";

/**
 * @swagger
 * /api/admin/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: MongoDB ObjectId of the Admin User
 *       schema:
 *         type: string
 *
 *   get:
 *     summary: Get Admin User by ID
 *     tags: [AdminUsers]
 *     responses:
 *       200:
 *         description: User fetched successfully
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 *
 *   put:
 *     summary: Update Admin User
 *     tags: [AdminUsers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 *
 *   delete:
 *     summary: Delete Admin User
 *     tags: [AdminUsers]
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User not found
 */

async function handler(req, res) {

  const { id } = req.query;

  const userId = Array.isArray(id) ? id[0] : id;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid User ID",
    });
  }

  req.query.id = userId;

  switch (req.method) {

    case "GET":
      return getUserById(req, res);

    case "PUT":
      return updateUser(req, res);

    case "DELETE":
      return deleteUser(req, res);

    default:
      res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
      return res.status(405).json({
        success: false,
        message: `Method ${req.method} not allowed`,
      });
  }
}

export default requireAuth(handler);