import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";

dotenv.config();


// ✅ 1. Cloudinary Config
cloudinary.config({
   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
   api_key: process.env.CLOUDINARY_API_KEY,
   api_secret: process.env.CLOUDINARY_SECRET_KEY,
});


// ✅ 2. Cloudinary Storage Setup
const storage = new CloudinaryStorage({
   cloudinary: cloudinary,
   params: async (req, file) => {

      const ext = file.originalname.split(".").pop().toLowerCase();

      let resourceType = "image";

      // if video/audio
      if (["mp4", "mov", "avi", "mp3", "wav", "ogg"].includes(ext)) {
         resourceType = "video"; // cloudinary handles audio as video
      }

      return {
         folder: "user_uploads",
         resource_type: resourceType,
         format: ext,
         public_id: `${Date.now()}-${file.originalname.split(".")[0]}`
      };
   }
});


// ✅ 3. File Filter (allowed formats)
const allowedExtensions = [
   "png", "jpg", "jpeg",
   "mp4", "mov", "avi",
   "mp3", "wav", "ogg"
];

const fileFilter = (req, file, cb) => {
   const ext = file.originalname.split(".").pop().toLowerCase();

   if (!allowedExtensions.includes(ext)) {
      return cb(
         new Error("Only images, videos, and audio files are allowed"),
         false
      );
   }

   cb(null, true);
};


// ✅ 4. Multer Upload Config
const upload = multer({
   storage,
   fileFilter,
   limits: {
      fileSize: 100 * 1024 * 1024 // 100MB
   }
});


export default upload;