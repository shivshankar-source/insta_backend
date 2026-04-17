import mongoose from "mongoose";
import User from "./user.js";

const ObjectId = mongoose.Schema.Types.ObjectId;

const postSchema = new mongoose.Schema({
   user_Id: {
      type: ObjectId,
      ref: "User"
   },
   title: {
      type: String
   },
   image_url: {
      type: String
   },
   video_url: {
      type: String
   },
   audio_url: {
      type: String
   },
   like_count: {
      type: Number,
      default: 0
   },
   comments_count: {
      type: Number,
      default: 0
   },
   archieved: {
      type: Boolean,
      default: false
   },
   post_visble_users: [
      { type: ObjectId, ref: "User" }
   ]
}, {
   timestamps: true
});

const Post = mongoose.model("Post", postSchema);

export default Post;