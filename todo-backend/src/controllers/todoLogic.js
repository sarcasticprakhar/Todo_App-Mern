import Todo from "../models/todo";


export const createtodo = async (req, res, next) => 
{
  try 
  {
        const { Task , difficulty } = req.body;
   
          const todo = new Todo({
          title,  
          difficulty: difficulty || "easy", 
        });

        await todo.save();
        res.json(todo);
  } 
  catch (error) 
  {
         res.status(500).json({ message: "Creating Todo User Issue"});
  }
};