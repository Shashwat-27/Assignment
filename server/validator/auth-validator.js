const {z}= require("zod");


// Define the schema for user registration validation 
// This schema will validate the structure of the request body for user registration
// It includes fields for username, email, phone, and password
// Each field has specific validation rules, such as required, minimum and maximum length, and format
//string is used for text fields, and email is used for email validation
// The schema will throw an error if the validation fails, which can be caught and handled in the controller
// This ensures that the data sent to the server is in the correct format and meets the specified criteria

//note: 
// trim() is used to remove any leading or trailing whitespace from the string
// min() and max() are used to set the minimum and maximum length of the string
// email() is used to validate the email format
// required_error is used to specify a custom error message if the field is required but not provided
// zodo is a validation library that provides a simple and powerful way to define and validate schemas
// zod is a TypeScript-first schema declaration and validation library




// this for user registration validation
// This schema will validate the structure of the request body for user registration
// It includes fields for username, email, phone, and password

const signupSchema = z.object({
  
    username: z
  .string({required_error: "Username is required"})
  .trim()
  .min(3, {message: "Username must be at least 3 characters long"})
  .max(20, {message: "Username must be at most 20 characters long"}),
  
  email: z
    .string({required_error: "Email is required"})
    .trim()
    .email("Invalid email format"),

    phone: z
    .string({required_error: "Phone number is required"})
    .trim()
    .min(10, {message: "Phone number must be at least 10 characters long"})
    .max(15, {message: "Phone number must be at most 15 characters long"}),

    password: z
    .string({required_error: "Password is required"})
    .trim()
    .min(6, {message: "Password must be at least 6 characters long"})
    .max(20, {message: "Password must be at most 20 characters long"}),
});


// this for user login validation
// This schema will validate the structure of the request body for user login
// It includes fields for email and password
// Each field has specific validation rules, such as required and format
// The schema will throw an error if the validation fails, which can be caught and handled in the controller

const loginschema = z.object({
  email: z
    .string({required_error: "Email is required"})
    .trim()
    .email("Invalid email format"),
  password: z
    .string({required_error: "Password is required"})
    .trim()
    .min(6, {message: "Password must be at least 6 characters long"})
    .max(20, {message: "Password must be at most 20 characters long"}),
});

module.exports = {signupSchema,loginschema};
// This schema will validate the structure of the request body for user login