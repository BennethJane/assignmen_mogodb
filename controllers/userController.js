// impport Model
const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');
const sendMail =require('../utils/nodemailer')

exports.signUp = async(req,res)=>{
    try {
        const OTP = Math.floor(Math.random()*1E4)
        const {fullName,password,phoneNumber,email} = req.body;

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt);
// create the user to tge database
        const user  = await userModel.create({
          fullName,
          email,
          phoneNumber,
          password:hashedPassword
        })


   const emailOptions={
    email:user.email,
    subject:'confirmation of email',
    html:`<!DOCTYPE html>
<html lang= "en">
<head>
   <meta charset="UTF-8">
    <title>Email Confirmation</title>
</head>
<body>

    <center>

        <h2>Please confirm your email</h2>

        <p><strong>Yes, we know.</strong></p>

        <p>An email to confirm an email</p>

        <p>
            Please validate your email address in order to get started using {Product}.
        </p>

        <p>
            <a href="#">Confirm Your Email</a>
        </p>

        <br><br>

        <p>Or verify using this link:</p>

        <p>
            <a href="https://www.htmlemailtemplates.net/free-html-emails-for-startups">
                https://www.htmlemailtemplates.net/free-html-emails-for-startups
            </a>
        </p>

        <br><br>

        <h3> do Need Help?</h3>

        <p>
            Please send any feedback or bug info to
            <a href="mailto:info@onyebennth20.com">info@onyebenneth20.com</a>
        </p>

        <br><br>

        <p>
            Some Firm Ltd, 35 Avenue, City 10115, Nigeria
        </p>

        <p>
            <a href="#">Unsubscribe</a> from our emails
        </p>

    </center>

</body>
</html>`
     
   }
    await sendMail(emailOptions)
    res.status(201).json({
      message:'User created sucessfully',
      data:user
    })
    } catch (error) {
      res.status(500) .json({
        message:error.message
      }) 
    }
}

exports.allUsers =async(req,res)=>{
  try {
     const users = await userModel.find()
     res.status(200).json({
      message:'all users',
      data:users
       
     })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}

exports.oneUser = async(req,res)=>{
  try {
    const {id} = req.params
     const user = await userModel.findById(id)
     if(!user){
      return res.status(404).json({
        message:'user not found'
      })
     }
     res.status(200).json({
      message:'user found',
      data:user
     })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}

exports.updateUser = async(req,res)=>{
  try {
    const {id} = req.params
    const{fullName,password,phoneNumber,email}= req.body;

    const updateData = {
      fullName,
      email,
      phoneNumber,
      password
    }
    const updateUser = await userModel.findByIdAndUpdate(id,updateData,{new:true})

    if(!updateUser){
      return res.status(404).json({
        message:'user not found'
      })
    }
    res. status(200).json({
      message:'user updated succesfully',
      data:updateUser

    })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}
exports.deleteUser = async(req,res)=>{
  try {

const {id}=req.params

const user = await userModel.findByIdAndDelete(id)
if(!user){
  return res.status(404).json({
    message:'user deleted sucessfully'
  })
}
 
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}

