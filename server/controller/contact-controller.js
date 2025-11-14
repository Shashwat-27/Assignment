const Contact = require("../models/contact-model");


const contactForm = async (req, res) => {
    try{
        const {username, email, message} = req.body;

        // Validate the input
        if(!username || !email || !message){
           return res.status(400).json({message: "All fields are required"}); 
        }
        // Create a new contact entry
        const newContact = await Contact.create({
            username,
            email,
            message,
        });
        // Respond with success message
        res.status(201).json({
            message: "Contact form submitted successfully",
            contactId: newContact._id.toString(),
        });
    // Handle errors 

    }catch(error){
        const errorMessage = error.message || "Internal server error";
        next({status: 500, message: errorMessage});


    }

    
};

module.exports = contactForm;