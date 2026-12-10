const Contact = require('../models/Contact')
const sendMessage = async(req, res)=>{
    try{
        const{
            fullname,
            email,
            tel,
            message
        } = req.body;

        const newContact = new Contact({
        fullname,
        email,
        tel,
        message
    }
);

 await newContact.save()

 res.status(201).json({
    message:"Message send successfuly",
    contact:newContact
 })

    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}
module.exports={sendMessage}