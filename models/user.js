import mongoose from "mongoose";


let userSchema=new mongoose.Schema({
   username:{
      type:String,
      required:true
   },
   profile_pic:{
   type:String
},
 name:{
    type:String,
    default:"annomynous",
    required:true
 },
 email:{
    type:String,
required:true,
unique:true
 },
 password:{
    type:String,
    required:true,
 },

email_verified:{
   type:Boolean,
   default:false
},
 token:{
        type:String
    }
},
{
timestamps:true
})

const User=mongoose.model("User",userSchema)

export default User