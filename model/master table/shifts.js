import mongoose from 'mongoose';

export const ShiftSchema = mongoose.Schema({
    shiftName:{
        type:String,
        required:Boolean,
    },
    shiftTiming:{
        type:String,
        required:Boolean,
    },
})

export const Shift = mongoose.model('Shift', ShiftSchema);