// import model 
const Todo = require("../models/todo.js");


// define rout handler 

exports.updateTodo = async(req,res) => {
    try{
        // kya kay update hoga = title , des, time 
       const {id} = req.params;
       const {title, description} = req.body;

       const todo = await Todo.findByIdAndUpdate(id,
            {
                title,
                description,
                updatedAt: Date.now()
            },
            {
                new: true,
                runValidators: true
            }
        ); 
       
       res.status(200).json({
        success:true,
        data:todo,
        message:`Updated Successfully`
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