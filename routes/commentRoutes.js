import express from "express";
import Comment from "../models/comments.js";
import Post from "../models/posts.js";
import customLogin from "../middleware/customlogin.js";
import customResponse from "../Utils/customResponse.js";

let commentRouter = express.Router();


// ✅ 1. Add Comment
commentRouter.post("/add/:postId", customLogin, async (req, res) => {
  let postId = req.params.postId;
  let userId = req.user._id;
  let { comment } = req.body;

  let foundPost = await Post.findById(postId);
  if (!foundPost) {
    return customResponse(res,400,false,"","Post not found",null);
  }

  if (!comment) {
    return customResponse(res,400,false,"","Comment cannot be empty",null);
  }

  let newComment = new Comment({
    userId,
    post_id: postId,
    comment
  });

  let saved = await newComment.save();

  return customResponse(res,200,true,"comment added","",saved);
});


// ✅ 2. Get Comments of a Post
commentRouter.get("/post-comments/:postId", async (req, res) => {
  let postId = req.params.postId;

  let comments = await Comment.find({ post_id: postId })
    .populate("userId","username")
    .sort({ createdAt: -1 });

  return customResponse(res,200,true,"comments fetched","",comments);
});


// ✅ 3. Delete Comment (only owner)
commentRouter.delete("/delete/:commentId", customLogin, async (req, res) => {
  let commentId = req.params.commentId;
  let userId = req.user._id;

  let comment = await Comment.findById(commentId);

  if (!comment) {
    return customResponse(res,400,false,"","Comment not found",null);
  }

  if (comment.userId.toString() !== userId.toString()) {
    return customResponse(res,403,false,"","unauthorized",null);
  }

  await Comment.deleteOne({ _id: commentId });

  return customResponse(res,200,true,"comment deleted","",null);
});

export default commentRouter;