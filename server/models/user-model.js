const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// -----------------------------Define the user schema--------------------
// This schema defines the structure of the user document in the MongoDB database
// It includes fields for username, email, phone, password, and isAdmin status
// The password field will be hashed before saving to ensure security


const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    
  },
  email: {
    type: String,
    required: true,
  },
  phone:{
    type: String,
    required: true,
  },

    password: {
    type: String,
    required: true,
  },
    isAdmin: {
    type: Boolean,
    default: false,
    }
});

//--------------------------secure password------------------------------ 
// This pre-save hook hashes the password before saving it to the database
// It uses bcrypt to hash the password with a salt round of 10
// This ensures that the password is stored securely in the database
// If the password is modified, it will be hashed before saving

userSchema.pre("save", async function(next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);

  }
    next();
    
  });

//-----------------------json web token token--------------------
// This method generates a JSON Web Token (JWT) for the user
// token is a compact, URL-safe means of representing claims to be transferred between two parties
// It uses the user's ID as the payload and signs it with a secret key
// header is the metadata about the token, including the algorithm used to sign it
// payload is the data that will be encoded in the token
// The secret key is used to sign the token and verify its authenticity
// The token is used for authentication and authorization in the application
// The secret key should be stored in an environment variable for security
// best and secure way other than json token are session and cookies(study later);

// note:
// the token should not be stored in database along with other details it stored in the client side
// because it is used to verify the user in the client side

userSchema.methods.generateToken = async function() {
   try{
    return jwt.sign({
        userId: this._id.toString(),
        email: this.email,
        isAdmin: this.isAdmin,
    },process.env.JWT_SECRET_Key, {
      expiresIn: "30d" // Token will expire in 7 days
    } 
 );
    } catch(error) {
    console.error("Error generating token:", error);
    throw new Error("Token generation failed");
   }
};

//------------------custom password compare method------------------------
// This method compares a plain text password with the hashed password stored in the database
// It uses bcrypt to compare the passwords and returns true if they match, otherwise false
// This is used during user login to verify the password

userSchema.methods.comparePassword = async function(plainPassword) {
  try {
    return await bcrypt.compare(plainPassword, this.password);
  } catch (error) {
    console.error("Error comparing password:", error);
    throw new Error("Password comparison failed");
  }
};


// -----------------------define model name--------------------------
const User = new mongoose.model('User', userSchema);

module.exports = User; 