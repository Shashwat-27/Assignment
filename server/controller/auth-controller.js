const User= require("../models/user-model"); 
const bcrypt = require("bcryptjs");

// Controller functions for authentication
// These functions will handle the logic for home, register, login, and logout routes
// They will interact with the User model to perform database operations

// Home controller
// Register controller
// Login controller
// Logout controller

const home = async (req, res) => {
  try {
    res.status(200).send("hello");
  } catch (error) {
    console.log("error");
  }
};

// Register controller
// This function handles user registration
// It checks if the user already exists, hashes the password, and creates a new user in the database
// If successful, it returns the created user; otherwise, it returns an error message

const register = async (req, res) => {
  try {
    console.log(req.body);
    const{username, email, phone, password} = req.body;

    const userExist = await User.findOne({email});
    if(userExist){
      return res.status(400).json({message: "User already exists"});
    }

   

    // Create a new user
     

    const userCreated = await User.create({
      username,
      email,
      phone,
      password, // Store the hashed password
    });

    res.status(200).json({
      msg: "registered successfully", 
      token:await userCreated.generateToken(),
      userId: userCreated._id.toString(),});
  } catch (error) {
    res.status(500).json({message: "Internal server error"});
  }
};


// ------------user login controller------------------
// This function handles user login
// It checks if the user exists, verifies the password, and returns a token if successful
// If the user does not exist or the password is incorrect, it returns an error message

const login = async (req, res) => {
  try{
    const{email,password} = req.body;

    // Check if the user exists
    const userExist = await User.findOne({email},{password :1});
    if(!userExist){
      return res.status(400).json({message: "User does not exist"});
    }
    // Verify the password
    const isPasswordValid = await userExist.comparePassword(password);
    if(!isPasswordValid){
      return res.status(400).json({message: "Invalid password"});
    }
    // Generate a token for the user
    const token = await userExist.generateToken();
    res.status(200).json({
      msg: "Login successful",
      token,
      userId: userExist._id.toString(),
    });
  }catch(error){
    res.status(500).json({message: "Internal server error"});
  }
}


//------------------contact controller------------------

module.exports = {home ,register,login};

