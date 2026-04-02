import jwt from "jsonwebtoken";

export const requireAuth = (handler) => async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_super_secret_key");

    // Attach user to request
    req.user = decoded;

    return handler(req, res);
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export function optionalAuth(handler) {
  return async (req, res) => {
    const authHeader = req.headers.authorization;

    // 1. If no token is provided, proceed as a PUBLIC user
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return handler(req, res);
    }

    // 2. If a token IS provided, verify it
    try {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_super_secret_key");
      
      // Attach user to request so the controller knows it's an admin
      req.user = decoded; 
      
      return handler(req, res);
    } catch (error) {
      // If they tried to use a token but it's fake/expired, reject them
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
  };
}