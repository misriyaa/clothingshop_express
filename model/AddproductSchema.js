import mongoose from "mongoose";

export const addproduct=new mongoose.Schema({
    proName:{type:String,required:true},
    proCategory:{type:String,required:true},
    proPrice:{type:Number,required:true},
    image:{type:String,required:true},
    isshow:{type:Boolean,default:false}
})

export const addproductmodel=mongoose.model('Addproduct',addproduct)