import mongoose from "mongoose";
import User from "./user.js";
import Post from "./posts.js";
let ObjectId=mongoose.Schema.Types.ObjectId
const likeSchema=new mongoose.Schema({
    userId:{
          type:ObjectId,
          ref:"User"
    },
     post_id:{
        type:ObjectId,
        ref:"Post"
     },
     liked:{
        type:Boolean,
        default:false
     }
})

let Like=mongoose.model("Like",likeSchema)
export default Like