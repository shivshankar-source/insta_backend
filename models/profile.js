import mongoose from "mongoose";
import User from "./user.js";
let profileSchema=new mongoose.Schema({
 userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
 },
 bio:{
    type:String
 },
 loaction:{
    type:String
 },
 links:{
    type:String
 },
 profile_picture:{
    type:String
 },
 post_count:{
    type:Number
 },
 follow_count:{
    type:Number
 },
 profile_music:{
    type:String
 }


})

let Profile=mongoose.model("Profile",profileSchema)
export default Profile