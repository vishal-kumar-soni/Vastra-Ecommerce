import { UserModel } from "../models/user.model.js";


const isAdmin = async (req, res, next) => {
    try {
        const {email, password } = req.body;

        const user = await UserModel.findOne({email})
            .select("role");

        if (!user) {
            return res.status(401).json({
                message: "User not found in middlware"
            });
        }

            req.user = user;
            next();

    } catch (error) {
        console.error("Admin authorization error:", error);

        return res.status(500).json({
            message: "Authorization check failed"
        });
    }
};

export default isAdmin;