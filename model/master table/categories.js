import mongoose from "mongoose"

// Category Schema
export const CategorySchema = new mongoose.Schema({
    categoryName:{
        type:String,  
        required:true,  
        unique:true,
    } // Category name is a string that describes the category
});

// Export the model
export const Category = mongoose.model("Category",CategorySchema)