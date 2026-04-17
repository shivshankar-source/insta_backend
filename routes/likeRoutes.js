import express from "express";
import Like from "../models/likes.js";
import Post from "../models/posts.js";
import customResponse from "../Utils/customResponse.js";
import customLogin from "../middleware/customlogin.js";


let likeRouter=express.Router()

//like
likeRouter.get("/like/:postId", customLogin, async (req, res) => {
  let postId = req.params.postId
  let userId = req.user._id

  let foundPost = await Post.findById(postId)
  if (!foundPost) {
    return customResponse(res,400,false,"","No post found",null)
  }

  let foundLike = await Like.findOne({ post_id: postId, userId }) 

  if (foundLike) {
    return customResponse(res,200,true,"already liked","",null)
  }

  let newLike = new Like({
    userId,
    post_id: postId,   
    liked:true
  })

  let savedLike = await newLike.save()

  if (!savedLike) {
    return customResponse(res,500,false,"","like not saved",null)
  }

  return customResponse(res,200,true,"like saved","",null)
})



//unlike api
likeRouter.get("/unlike/:postId", customLogin, async (req, res) => {
  let postId = req.params.postId
  let userId = req.user._id

  let foundLike = await Like.findOne({ post_id: postId, userId })

  if (!foundLike) {
    return customResponse(res,400,false,"","Like not found",null)
  }

  await Like.deleteOne({ _id: foundLike._id })

  return customResponse(res,200,true,"unliked successfully","",null)
})
//--------------------------------------------------------------------
// get post likes
likeRouter.get("/post-likes/:postId", async (req, res) => {
  let postId = req.params.postId

  let likes = await Like.find({ post_id: postId }).populate("userId","username")

  return customResponse(res,200,true,"likes fetched","",likes)
})


export default likeRouter

