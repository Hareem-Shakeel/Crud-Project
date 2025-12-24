// in this file we write a code that sends a mail
import nodemailer from "nodemailer";
// Create a transport protocole
const transporter=nodemailer.createTransport({
    secure:true,
    host:"smtp.gmail.com",
    port:465,
    auth:{
        user:'your Email',
        pass:'Your App Password'
    }
})
export const sendMail=async(to,sub,message)=>{
    try {
    await    transporter.sendMail({
        to:to,
        subject:sub,
        html:message
    })
    console.log("Email Sent Successfully:");
    } catch (error) {
       console.log(error);
        }
    }
    

