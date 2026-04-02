import connectDb from "@/lib/db";
import User from "@/model/admin/adminUser.model";

export default async function handler(req, res) {
    await connectDb();

    const user = await User.create({
        "fullName": "Kamalesh",
        "email": "kamal@test.com",
        "phoneNumber": "9876543210",
        "password": "123456",
        "role": "Admin"
    });

    res.json(user);
}