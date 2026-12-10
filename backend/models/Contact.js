const mongoose = require('mongoose');
const ContactSchema = new mongoose.Schema({
    fullname:{
        type:String,
        required: true
    }, 
    email:{
        type: String,
        required: True
    },
    tel :{
        type: String,
        required:True
    },
    message : {
        type: String,
        required: True
    }
})
const Contact = mongoose.model(
    'Contact', ContactSchema
);
module.exports = Contact;
