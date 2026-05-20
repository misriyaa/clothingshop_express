import mongoose from "mongoose";

const sighnupSchema=new mongoose.Schema({
    username:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    phone:{type:String,required:true},
    image:{type:String},
    role:{type:String,default:'user'}
})

export const signupmodel=mongoose.model('Signup',sighnupSchema)