import express from "express";
import customLogin from "../middleware/customlogin.js";
import customResponse from "../Utils/customResponse.js";
import Post from "../models/posts.js";
import upload from "../Utils/upload.js";


let postRouter = express.Router();

// my posts
postRouter.get("/myposts", customLogin, async (req, res) => {

   let currentuserid = req.user._id;

   let posts = await Post.find({ userId: currentuserid });

   if (posts.length < 1) {
      return customResponse(res, 400, false, "No posts found");
   }

   return customResponse(res, 200, true, "Posts found", "", posts);
});

postRouter.post("/upload", upload.single("file"), async (req, res) => {

   if (!req.file) {
      return customResponse(res, 400, false, "No file chosen");
   }

   const uploadLink = req.file.path;

   return customResponse(res, 200, true, "File uploaded successfully", "", uploadLink);
});

postRouter.post("/create",customLogin,async(req,res)=>{
   let {image_url,video_url,audio_url,title}=req.body
   let user_Id=req.user._id
   if(!title){
      return customResponse(res,400,false,"","title cannot be empty",null)
   }
   if(!image_url&&!video_url&&!audio_url){
         return customResponse(res,400,false,"","link of post must need to for post creation",null) 
      
   }
   let newPost=await new Post({ 
      title,
   image_url: image_url,
   video_url: video_url,
   audio_url:audio_url,user_Id:user_Id
   })
   let savedUser=await newPost.save()
   if(!savedUser){
      return customResponse(res,500,false,"","post not saved due to server problem",null) 
   }
   return customResponse(res,200,true,"post created","",newPost) 
})

//feed 
postRouter.get("/feed", customLogin, async (req, res) => {
  postRouter.get("/feed", customLogin, async (req, res) => {
  try {
    let posts = await Post.find()
      .populate("user_Id", "username")
      .sort({ createdAt: -1 })

    return customResponse(res, 200, true, "feed fetched", "", posts)

  } catch (err) {
    console.log("FEED ERROR:", err)   // 👈 ye IMPORTANT hai
    return customResponse(res, 500, false, err.message)
  }
})
})

//2. Single Post API
// Ek post ka detail view
postRouter.get("/post/:postId", async (req, res) => {
   let postId = req.params.postId

   let post = await Post.findById(postId).populate("user_Id", "username")

   if (!post) {
      return customResponse(res, 400, false, "post not found")
   }

   return customResponse(res, 200, true, "post found", "", post)
})
//3. Delete Post API
// User apna post delete kar sake
postRouter.delete("/delete/:postId", customLogin, async (req, res) => {
   let postId = req.params.postId
   let userId = req.user._id

   let post = await Post.findById(postId)

   if (!post) {
      return customResponse(res, 400, false, "post not found")
   }

   if (post.user_Id.toString() !== userId.toString()) {
      return customResponse(res, 403, false, "unauthorized")
   }

   await Post.deleteOne({ _id: postId })

   return customResponse(res, 200, true, "post deleted")
})

//4. Update Post API (optional but useful)

postRouter.put("/update/:postId", customLogin, async (req, res) => {
   let postId = req.params.postId
   let userId = req.user._id
   let { title } = req.body

   let post = await Post.findById(postId)

   if (!post) {
      return customResponse(res, 400, false, "post not found")
   }

   if (post.user_Id.toString() !== userId.toString()) {
      return customResponse(res, 403, false, "unauthorized")
   }

   post.title = title || post.title
   await post.save()

   return customResponse(res, 200, true, "post updated", "", post)
})

export default postRouter;