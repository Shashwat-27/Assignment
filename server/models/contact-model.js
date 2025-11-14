const {Schema,model} = require('mongoose');

const contactSchema = new Schema({
  username: {
    type: String, 
    required: true,
  },
  email: {
    type: String,
    required: true,
  },   
    message: {
    type: String,
    required: true,
    },
});

// Create a Contact model using the contactSchema
const Contact = model('Contact', contactSchema);

module.exports = Contact;
