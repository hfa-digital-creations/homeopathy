// controller/patient/patient.controller.js
import Patient from "@/model/patient/patient.model";
import connectDb from "@/lib/db";

// ✅ CREATE PATIENT (POST)
export async function createPatient(req, res) {
  await connectDb();
  try {
    const newPatient = new Patient(req.body);
    await newPatient.save();
    res.status(201).json({ success: true, message: "Patient created successfully", data: newPatient });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ GET ALL PATIENTS WITH PAGINATION (GET)
export async function getPatients(req, res) {

  await connectDb();

  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const search = req.query.search || "";
    const status = req.query.status || "";

    const skip = (page - 1) * limit;

    const query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (status) {
      query.status = status;
    }

    const patients = await Patient.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalDocuments = await Patient.countDocuments(query);

    res.status(200).json({
      success: true,
      data: patients,
      pagination: {
        totalDocuments,
        totalPages: Math.ceil(totalDocuments / limit),
        currentPage: page
      }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
}

// ✅ GET SINGLE PATIENT (GET)
export async function getPatientById(req, res) {
  await connectDb();
  try {
    const { id } = req.query;
    const patient = await Patient.findById(id);
    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });
    
    res.status(200).json({ success: true, data: patient });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ UPDATE PATIENT (PUT)
export async function updatePatient(req,res){

  await connectDb();

  const { id } = req.query;

  const updated = await Patient.findByIdAndUpdate(
    id,
    req.body,
    { new:true }
  );

  res.status(200).json({
    success:true,
    data:updated
  });

}

// ✅ DELETE PATIENT (DELETE)
export async function deletePatient(req, res) {
  await connectDb();
  try {
    const { id } = req.query;
    const deletedPatient = await Patient.findByIdAndDelete(id);
    
    if (!deletedPatient) return res.status(404).json({ success: false, message: "Patient not found" });
    
    res.status(200).json({ success: true, message: "Patient deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}