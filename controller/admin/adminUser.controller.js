import adminUser from "@/model/admin/adminUser.model";
import connectDb from "@/lib/db";
import multer from "multer";
import streamifier from "streamifier";
import { v2 as cloudinary } from "cloudinary";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({ storage: multer.memoryStorage() });

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}



/* ---------------- UPDATE PROFILE ---------------- */

export async function updateProfile(req, res) {
  await connectDb();

  try {
    // This helper executes Multer. 
    // It populates req.file (image) AND req.body (fullName, etc.)
    await runMiddleware(req, res, upload.single("avatar"));

    // Check if requireAuth successfully attached the user
    const userId = req.user?.id; 

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized: No user ID found" });
    }

    const user = await adminUser.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // After runMiddleware, req.body is now populated by Multer
    const { fullName, phoneNumber } = req.body;
    if (fullName) user.fullName = fullName;
    if (phoneNumber) user.phoneNumber = phoneNumber;

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "avatars" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
      user.avatar = result.secure_url;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        avatar: user.avatar,
        phoneNumber: user.phoneNumber
      },
    });

  } catch (error) {
    console.error("Update Profile Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}

// ✅ REGISTER CONTROLLER
export async function registerUser(req, res) {
  await connectDb();

  try {
    const { fullName, email, phoneNumber, password } = req.body || {};
    console.log(fullName)
    // Required validation
    if (!fullName || !email || !phoneNumber || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(phoneNumber)) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number",
      });
    }

    const existingUser = await adminUser.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const newUser = await adminUser.create({
      fullName,
      email,
      phoneNumber,
      password,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        email: newUser.email,
      },
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error); // 🔥 important for debugging
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
// ✅ LOGIN CONTROLLER
export async function loginUser(req, res) {
  await connectDb();
  try {
    const { email, password } = req.body;

    // Find user
    const user = await adminUser.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Verify Password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: user._id, email: user.email }, 
      process.env.JWT_SECRET || "your_super_secret_key", 
      { expiresIn: "1d" }
    );

    res.status(200).json({ success: true, message: "Login successful", token, user: { id: user._id, fullName: user.fullName, email: user.email } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ GET ALL USERS CONTROLLER
export async function getAllUsers(req, res) {
  await connectDb();
  try {
    // .select("-password") ensures passwords are NOT returned in the response
    const users = await adminUser.find({}).select("-password");
    
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ GET SINGLE USER BY ID CONTROLLER
export async function getUserById(req, res) {
  await connectDb();
  try {
    const { id } = req.query; // Extracted from the dynamic URL

    const user = await adminUser.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ UPDATE CONTROLLER
export async function updateUser(req, res) {
  await connectDb();
  try {
    const { id } = req.query; // Gets ID from the dynamic API route
    const updates = req.body;

    const user = await adminUser.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // We assign updates this way instead of findByIdAndUpdate 
    // to ensure the pre-save hook runs if the password is updated
    Object.keys(updates).forEach((key) => {
      user[key] = updates[key];
    });

    await user.save(); 

    res.status(200).json({ success: true, message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ DELETE CONTROLLER
export async function deleteUser(req, res) {
  await connectDb();
  try {
    const { id } = req.query;

    const deletedUser = await adminUser.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// ✅ FORGOT PASSWORD (Simple - No Token)
export async function forgotPassword(req, res) {
  await connectDb();

  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const user = await adminUser.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Assign new password (pre-save hook will hash it)
    user.password = newPassword;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}