// pages/api/patients/index.js
import { createPatient, getPatients } from "@/controller/patient/patient.controller";
import { requireAuth } from "@/middleware/authMiddleware";

/**
 * @swagger
 * /api/patients:
 *   get:
 *     summary: Get all patients with pagination (Requires Token)
 *     tags: [Patients]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Paginated list of patients
 *   post:
 *     summary: Submit a new patient inquiry (Public)
 *     tags: [Patients]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - phoneNumber
 *               - healthProblem
 *               - preferredDate
 *               - gender
 *               - age
 *             properties:
 *               name:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *               healthProblem:
 *                 type: string
 *               preferredDate:
 *                 type: string
 *                 format: date
 *               address:
 *                 type: string
 *               state:
 *                 type: string
 *               country:
 *                 type: string
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *               age:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Patient created successfully
 */
export default async function handler(req, res) {
  if (req.method === "POST") {
    // Public route: Anyone can submit a form
    return createPatient(req, res);
  } else if (req.method === "GET") {
    // Protected route: Only admins can view the paginated list
    return requireAuth(getPatients)(req, res);
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  }
}