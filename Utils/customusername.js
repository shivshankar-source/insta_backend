import User from "../models/user.js";
import customResponse from "./customResponse.js";
import { v4 as uuidv4 } from "uuid";

async function generateUsername(username, res) {

   // 1. Check if username exists
   const existingUser = await User.findOne({ username });

   if (!existingUser) {
      return null;
   }

   
   let suggestedUsername = finalUsername(username);

   
   let suggestedExists = await User.findOne({ username: suggestedUsername });

   if (!suggestedExists) {
      return customResponse(
         res,
         400,
         false,
         "Username not available. Try suggested one",
         "",
         { suggestedUsername }
      );
   }

   
   suggestedUsername = finalUsername(username);

   return customResponse(
      res,
      400,
      false,
      "Username not available. Try this instead",
      "",
      { suggestedUsername }
   );
}


function finalUsername(username) {
   const randomStr = uuidv4().slice(0, 4);
   return username + randomStr;
}

export default generateUsername;

