import mongoose from "mongoose"

// Department Schema
export const departmentSchema = new mongoose.Schema({
    deptCode:{
        type:String,
        required:true,
    }, // Department code is a string that describes the department
    deptName:{
        type:String,
        required:true,
    }, // Department name is a string that describes the department
    desc:{
        type:String,
        required:true,
    } // Description is a string that describes the department
}) 


// Export the model
export const departments = mongoose.model('departments',departmentSchema)