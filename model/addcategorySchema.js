import mongoose from "mongoose";


const addcategorySchema=new mongoose.Schema({
    category:{type:String,required:true}
})

export const addcategorymodel=mongoose.model('Add Category',addcategorySchema)