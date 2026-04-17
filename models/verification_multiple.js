import mongoose from "mongoose";
import User from "./user.js";



let ObjectId=mongoose.Schema.Types.ObjectId
let verificationSchema=new mongoose.Schema({
    user_Id:{
        type:ObjectId,
        ref:"User"
    },
    auth_token:{
        type: String
    },
    email_token:{
        type:String

    },
   
},{
    timestamps:true
})

const Verify=mongoose.model("Verify",verificationSchema)
export default Verify