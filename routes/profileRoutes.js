import express from "express";
import Profile from "../models/profile.js";
import customLogin from "../middleware/customlogin.js";
import customResponse from "../Utils/customResponse.js";

let profileRouter = express.Router();


// ✅ 1. Create Profile (first time)
profileRouter.post("/create", customLogin, async (req, res) => {
  let userId = req.user._id;

  let existing = await Profile.findOne({ userId });
  if (existing) {
    return customResponse(res, 400, false, "Profile already exists");
  }

  let newProfile = new Profile({
    userId,
    ...req.body
  });

  let saved = await newProfile.save();

  return customResponse(res, 200, true, "Profile created", "", saved);
});


// ✅ 2. Get My Profile
profileRouter.get("/me", customLogin, async (req, res) => {
  let userId = req.user._id;

  let profile = await Profile.findOne({ userId }).populate("userId", "username email");

  if (!profile) {
    return customResponse(res, 400, false, "Profile not found");
  }

  return customResponse(res, 200, true, "Profile fetched", "", profile);
});


// ✅ 3. Get Profile by UserId
profileRouter.get("/:userId", async (req, res) => {
  let userId = req.params.userId;

  let profile = await Profile.findOne({ userId }).populate("userId", "username");

  if (!profile) {
    return customResponse(res, 400, false, "Profile not found");
  }

  return customResponse(res, 200, true, "Profile fetched", "", profile);
});


// ✅ 4. Update Profile
profileRouter.put("/update", customLogin, async (req, res) => {
  let userId = req.user._id;

  let profile = await Profile.findOne({ userId });

  if (!profile) {
    return customResponse(res, 400, false, "Profile not found");
  }

  Object.assign(profile, req.body);

  await profile.save();

  return customResponse(res, 200, true, "Profile updated", "", profile);
});


// ✅ 5. Delete Profile (optional)
profileRouter.delete("/delete", customLogin, async (req, res) => {
  let userId = req.user._id;

  await Profile.deleteOne({ userId });

  return customResponse(res, 200, true, "Profile deleted");
});

export default profileRouter;