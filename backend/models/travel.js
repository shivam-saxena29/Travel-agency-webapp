


import mongoose from "mongoose";


const TravelSchema = new mongoose.Schema({
    name: {
        type:String,
        unique:true,
        required:true
    },email:{
        type:{
            
        }
    }
})