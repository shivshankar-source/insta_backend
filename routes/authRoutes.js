import express from "express";
import customResponse from "../Utils/customResponse.js";
import User from "../models/user.js";
import { v4 as uuidv4 } from 'uuid';
import bcrypt from "bcrypt"
import customLogin from "../middleware/customlogin.js";
import Verify from "../models/verification_multiple.js";
import generateUsername from "../Utils/customusername.js";




let authRouter=express.Router()

//signup
authRouter.post("/signup",async (req,res,next)=>{
     let {username,name,email,password}=req.body

   
   if (!username || !email || !name || !password) {
      return customResponse(res, 400, false, "All fields are mandatory");
   }

   



if (!/^[a-zA-Z0-9]+$/.test(username)) {
   return customResponse(res, 400, false, "Username can only include letters and numbers");
}

const usernameCheck = await generateUsername(username, res);
if (usernameCheck) {
   return usernameCheck
}


   if (!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/) ){
      return customResponse(res, 400, false, "Enter a valid email (e.g., example@gmail.com)");
   }

   
   let newEmail = await User.findOne({ email });
   if (newEmail) {
      return customResponse(res, 400, false, "Email already exists. Try another one.");
   }


   if (password.length < 6) {
      return customResponse(res, 400, false, "Password must be at least 6 characters long");
   }

 let hashedPassword= await bcrypt.hash(password,10)

  
  let newUser=new User({
  username, name,email,password:hashedPassword
  })
  
 try {
   const savedUser = await newUser.save();

   if (!savedUser) {
      return customResponse(res, 500, false, "User not saved");
   }

   const verification = new Verify({
      user_Id: savedUser._id,
      auth_token: uuidv4(),
      email_token: uuidv4()
   });

   const savedVerification = await verification.save();

   console.log("Verification saved:", savedVerification); 

   return customResponse(res, 200, true, "User registered successfully", "", savedUser);

} catch (error) {
   console.log("ERROR:", error); 
   return customResponse(res, 500, false, "Server error", error.message);
}

})

authRouter.post("/login",async(req,res,next)=>{
   let {email,username,password}=req.body
    let user=await User.findOne({$or:[{email:email},{username:username}]})
    if(!user){
      return customResponse(res,400,"","enter valid credenditails",null)
    }
let comparepassword=await bcrypt.compare(password,user.password)

    if(!comparepassword){
       return customResponse(res,400,false,"","password is incorrect",null)
    }


    let verify=await new Verify({
      user_Id:user._id,
      auth_token:uuidv4(),
      email_token:uuidv4()
    })
    let savedUser=await verify.save()
    if(!savedUser){
         return customResponse(res,400,false,"","user not verfied",null)
    }

    return customResponse(res,200,true,"log in sucessfully","",savedUser)

})

//logout

authRouter.delete("/logout", customLogin, async (req, res) => {

   const result = await Verify.deleteOne({
      auth_token: req.auth_token   
   });

   if (result.deletedCount === 0) {
      return customResponse(res, 400, false, "Session not found");
   }

   return customResponse(res, 200, true, "Logout successfully");
});


authRouter.delete("/logoutfromalldevices", customLogin, async (req, res) => {

   const result = await Verify.deleteMany({
      user_Id: req.user._id.toString()
   });

   if (result.deletedCount === 0) {
      return customResponse(res, 400, false, "No sessions found");
   }

   return customResponse(res, 200, true, "Logged out from all devices", "", result);
});



authRouter.patch("/reset-password", customLogin, async (req, res) => {

   let newpass = req.body?.newpass?.trim();
   let currentuserid = req.user._id;

   let foundUser = await User.findById(currentuserid);

   if (!foundUser) {
      return customResponse(res, 400, false, "User not found");
   }

   if (!newpass || newpass.length < 6) {
      return customResponse(res, 400, false, "Password must be at least 6 characters long");
   }

   let checkpass = await bcrypt.compare(newpass, foundUser.password);

   if (checkpass) {
      return customResponse(res, 400, false, "Password must be different from old password");
   }

   let hashedPassword = await bcrypt.hash(newpass, 10);

   foundUser.password = hashedPassword;

   await foundUser.save();

   return customResponse(res, 200, true, "Password changed successfully");
});



//-------------------------------------------------------------------------

//current user
authRouter.get("/me", customLogin, async (req, res) => {
   return customResponse(res, 200, true, "user data", "", req.user)
})
//email token
authRouter.get("/verify-email/:token", async (req, res) => {
   let token = req.params.token

   let record = await Verify.findOne({ email_token: token })

   if (!record) {
      return customResponse(res, 400, false, "Invalid token")
   }

   let user = await User.findById(record.user_Id)
   user.email_verified = true
   await user.save()

   return customResponse(res, 200, true, "Email verified successfully")
})
//forgot password
authRouter.post("/forgot-password", async (req, res) => {
   let { email } = req.body

   let user = await User.findOne({ email })
   if (!user) {
      return customResponse(res, 400, false, "User not found")
   }

   let token = uuidv4()

   user.token = token
   await user.save()

   return customResponse(res, 200, true, "Reset token generated", "", token)
})
//reset via token
authRouter.post("/reset-password/:token", async (req, res) => {
   let token = req.params.token
   let { password } = req.body

   let user = await User.findOne({ token })
   if (!user) {
      return customResponse(res, 400, false, "Invalid token")
   }

   let hashed = await bcrypt.hash(password, 10)
   user.password = hashed
   user.token = null

   await user.save()

   return customResponse(res, 200, true, "Password reset success")
})
export default authRouter