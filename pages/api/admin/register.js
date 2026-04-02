import { registerUser } from "@/controller/admin/adminUser.controller";


/**
 * @swagger
 * /api/admin/register:
 *   post:
 *     summary: Register admin
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *               email:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *               password:
 *                 type: string
 *               
 *     responses:
 *       200:
 *         description: Admin registered successfully
 */
export default async function handler(req, res) {
    if (req.method === "POST") {
        return registerUser(req, res);
    } else {
        res.setHeader("Allow", ["POST"]);
        return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
    }
}