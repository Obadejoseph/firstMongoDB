const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    firstName : {
        type: String,
        require: true,
        trim: true

    },
     lastName : {
        type: String,
        require: true,
        trim: true
    },
     email : {
        type: String,
        require: true,
        unique:true,
        lowercase:true,
        trim: true
        
    },
     phoneNumber: {
        type: String,
        require: true,
        trim: true
        
    },
     gender: {
        type: String,
        require: true,
        enum:["male","female"],
        
    },
    
        
    
},{
timestamps:true
});

const  userModel = mongoose.model('user', userSchema);

module.exports = userModel;