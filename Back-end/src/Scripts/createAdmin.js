import dotenv from "dotenv";
dotenv.config();
import connection from "../Config/DB.config.js";
import { UserModel } from "../models/user.model.js";


const createAdmin = async () => {
    try {
        await connection();

        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password) {
            throw new Error("Admin credentials are missing in .env");
        }

        const existingAdmin = await UserModel.findOne({ email });

        if (existingAdmin) {
            existingAdmin.role = "admin";
            await existingAdmin.save();

            console.log("Existing user promoted to admin.");
        } else {
            
            await UserModel.create({
                userName: "Vashtra Admin",
                email,
                password,
                role: "admin"
            });

            console.log("Admin created successfully.");
        }

    } catch (error) {
        console.error("Error creating admin:", error);
    } finally {
        process.exit();
    }
};

createAdmin();