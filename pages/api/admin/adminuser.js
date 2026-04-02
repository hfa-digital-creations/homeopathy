import { getAllUsers } from "@/controller/admin/adminUser.controller";
import { requireAuth } from "@/middleware/authMiddleware";


/**
 * @swagger
 * /api/admin/adminuser:
 *   get:
 *     summary: Get all admin users
 *     tags: [AdminUsers]
 *     responses:
 *       200:
 *         description: Returns a list of users
 *       401:
 *         description: Unauthorized (Token missing or invalid)
 */
async function handler(req, res) {
  if (req.method === "GET") {
    return getAllUsers(req, res);
  } else {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  }
}

export default requireAuth(handler);
