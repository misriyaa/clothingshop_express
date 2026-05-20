import mongoose from "mongoose";

const addtocartSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'signups',
        required:true
    },
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Addproduct'
    },
    quantity:{
        type:Number
    }
})

export const cartmodel=mongoose.model('cartpage',addtocartSchema)