import Verify from "../models/verification_multiple.js";
import User from "../models/user.js";

async function customLogin(req, res, next) {

   const token = req.headers["authorization"];

   if (!token) {
      return customResponse(res, 400, false, "Token required");
   }

   const foundSession = await Verify.findOne({ auth_token: token });

   if (!foundSession) {
      return customResponse(res, 401, false, "Invalid session");
   }

   const currentUser = await User.findById(foundSession.user_Id);

   
   req.user = currentUser;
   req.auth_token = token;   

   next();
}
export default customLogin