import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new Schema(
    {
        userName: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true, 
            index: true
        },
        email: { 
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true, 
        },
     
        password: {
            type: String,
            required: [true, 'Password is required']
        },
        role:{
            type:String,
            enum: ["user", "admin"],
            default:"user",
        },
        cartData:{
            type:Object
        },
        date:{
            type:Date,
            default:Date.now
        }
    },

    {
        timestamps: true
    }
)


// Hashing password before saving it
userSchema.pre("save", async function () { 
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

// Custom method to compare password 
userSchema.methods.isPasswordCorrect = function(password){ 
    return bcrypt.compare(password, this.password)
}

export const UserModel= mongoose.models.User || mongoose.model("User", userSchema);
