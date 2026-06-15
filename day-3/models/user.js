const mongooes=require("mongoose")
const validator = require("validator")
const userSchema = new mongooes.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("email is not valid");

            }
        }
    },
    password:{ 
        type:String,
        require:true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("weak password");
            }
        }
    }
})
module.exports=mongooes.model("users",userSchema)