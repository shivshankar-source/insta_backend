import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()
import fs from "fs"



const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"shivshakti.ss771@gmail.com",
        // pass:process.env.GOOGLE_APP_PASSWORD
        pass:"ceykuahwmdwmmyms"

    }
})
let html=fs.readFileSync("../templates/template1.html","utf-8")
html=html.replace("{{receiverName}}","shivshankar")
html=html.replaceAll("{{senderName}}","shivshankar")
html=html.replace("{{message}}","this is your last email")
let sendEmail=async()=>{
    try{


const info=await transporter.sendMail({
    from:"shivshakti.ss771@gmail.com",
    to:"shivpshakti.ss771@gmail.com",
    subject:"your subject",
    text:" any plain text from hee we are able to send",
    html:html 
}
)
console.log("message sent")
    }
    catch(err){
console.log("err occured at sending email")
    }
} 
sendEmail()
// export default sendEmail

