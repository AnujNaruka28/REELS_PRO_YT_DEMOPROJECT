import mongoose, { Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser {
    name: string,
    email : string ,
    password: string,
    _id?: mongoose.Types.ObjectId,
    createdAt?: Date,
    updatedAt?: Date
}

const userSchema = new Schema<IUser> ({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    }
}, {timestamps: true});

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next(); //if password is not modified, skip the hashing
    this.password = await bcrypt.hash(this.password,10); //hash the password
    next(); //call the next middleware
})

const User = models?.User || model<IUser>("User", userSchema);

export default User;