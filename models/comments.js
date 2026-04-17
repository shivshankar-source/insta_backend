import mongoose from "mongoose";
import User from "./user.js";
import Post from "./posts.js";
let ObjectId=mongoose.Schema.Types.ObjectId
let commentSchema=new mongoose.Schema({
     userId:{
        type:ObjectId,
        ref:"User"
     },
     post_id:{
 type:ObjectId,
 ref:Post
     },
     comment_count:{
        type:Number,
        default:0
     },
     comment:{
        type:String,
        reqiured:true
     }
},{
    timestamps:true
})
let Comment=mongoose.model("Comment",commentSchema)
export default Comment