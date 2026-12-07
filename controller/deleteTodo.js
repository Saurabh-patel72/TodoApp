// import model 
const Todo = require("../models/todo.js");

// define rout handler 

exports.deleteTodo = async(req,res) => {
    try{
            const {id} = req.params;
            const todo = await Todo.findByIdAndDelete(id);

            // check if todo not exits 
            if(!todo){
                return res.status(404).json({
                    success:false,
                    message:"Todo Not found!"
                });
            }

            // send response 
            res.status(200).json({
                success:true,
                data:todo,
                message:"Todo delete successfully"
            });
    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            error:err.message,
            message:"Server Error",
        })
    }
}