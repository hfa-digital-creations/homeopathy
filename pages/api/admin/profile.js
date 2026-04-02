import { updateProfile } from "@/controller/admin/adminUser.controller";
import { requireAuth } from "@/middleware/authMiddleware";

export const config = {
  api: {
    bodyParser: false,
  },
};


async function handler(req, res) {

  if (req.method === "PUT") {
    return updateProfile(req, res);
  }

  res.setHeader("Allow", ["PUT"]);
  res.status(405).json({
    success: false,
    message: "Method not allowed",
  });

}



export default requireAuth(handler);