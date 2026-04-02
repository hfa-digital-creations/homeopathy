// pages/api/patients/[id].js
import { getPatientById, updatePatient, deletePatient } from "@/controller/patient/patient.controller";
import { requireAuth, optionalAuth } from "@/middleware/authMiddleware";

/**
 * @swagger
 * /api/patients/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: The patient ID
 *   get:
 *     summary: Get a single patient by ID (Public & Auth)
 *     tags: [Patients]
 *     security: 
 *       - BearerAuth: []
 *       - {}  # <-- This empty bracket tells Swagger that Auth is OPTIONAL
 *     responses:
 *       200:
 *         description: Returns the patient object
 *   put:
 *     summary: Update a patient's details (Requires Token)
 *     tags: [Patients]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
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
 *     responses:
 *       200:
 *         description: Patient updated successfully
 *   delete:
 *     summary: Delete a patient (Requires Token)
 *     tags: [Patients]
 *     responses:
 *       200:
 *         description: Patient deleted successfully
 */
export default async function handler(req, res) {
  switch (req.method) {
    case "GET":
      // 🔓 OPTIONAL: Works for both Public (no token) and Admins (with token)
      return optionalAuth(getPatientById)(req, res);
      
    case "PUT":
      // 🔒 STRICT: Only works with Token
      return requireAuth(updatePatient)(req, res);
      
    case "DELETE":
      // 🔒 STRICT: Only works with Token
      return requireAuth(deletePatient)(req, res);
      
    default:
      res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
      return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  }
}