const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
        name:{
                type:String,
                required:true
        },
        age:{
                type:Number,
                required:true,
        },
        email:{
                type:String,
                required:true,
        }
})

const User = mongoose.model('User',userSchema);

const user = new User({ name: "John Doe", age: 25, email: "john@example.com" }); 
user.save(); 

