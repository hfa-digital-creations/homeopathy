import { forgotPassword } from "@/controller/admin/adminUser.controller";
import { requireAuth } from "@/middleware/authMiddleware";

/**
 * @swagger
 * /api/admin/forgot-password:
 *   post:
 *     summary: Change password using email (Requires Token)
 *     tags: [AdminUsers]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - newPassword
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@gmail.com
 *               newPassword:
 *                 type: string
 *                 example: newpassword123
 *     responses:
 *       200:
 *         description: Password changed successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 */

export default async function handler(req, res) {
    if (req.method === "POST") {
        return forgotPassword(req, res);
    }

    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({
        success: false,
        message: `Method ${req.method} not allowed`,
    });
}