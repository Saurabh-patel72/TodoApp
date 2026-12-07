// import model 
const Todo = require("../models/todo.js");

// define rout handler 

exports.getTodo = async(req,res) => {
    try{
         // Fetch all Todo items from database
        const todos = await Todo.find({});
        // response update 
        res.status(200).json({
            success:true,
            data:todos,
            message: "All Todos Fetched Successfully",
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


// get todo by id --------------------------------------

exports.getTodoById = async(req,res) => {
    try{
        // extract todo item basis on id 
        const id = req.params.id;
        const todo = await Todo.findById(id);

        // data not found by given id 
        if(!todo){
            return res.status(404).json({
                success:false,
                message:"No data found with given ID",
            })
        }

        // data are found by given id 

        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${id} data successfully fetch.`,
        })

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
