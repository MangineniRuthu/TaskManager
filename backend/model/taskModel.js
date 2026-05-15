import mongoose from "mongoose";

const taskSchema= mongoose.Schema({
    task:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        default:false
    },
    
},{timestamps:true})

const Todo= mongoose.model("Todo",taskSchema);
export default Todo;