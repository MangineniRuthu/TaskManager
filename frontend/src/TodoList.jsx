import {useState,useEffect} from "react";
import axios from "axios";
import { FaEdit } from "react-icons/fa";      // edit icon
import { MdDelete } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { MdOutlineCheckCircle } from "react-icons/md";


export default function TodoList() {
  const [taskTodo,setTaskTodo]=useState("");
  const[newTodo,setNewTodo]=useState([]);
  const[editTodo,setEditTodo]=useState(null);
  const[editText,setEditText]=useState("");


  useEffect(()=>{
    const fetchTodo= async() =>{
      try{
         const res= await axios.get("/api/todos");
    setNewTodo(res.data);
      }catch(err){console.log(err.message)}
     
    }
    fetchTodo();
  },[])

  const addTodo= async(e)=>{
    e.preventDefault();
    if(!taskTodo.trim()) return;
    try{
      const res=await axios.post("/api/todos",{task:taskTodo})
    setNewTodo([...newTodo,res.data]);
    setTaskTodo("")

    }catch(err){
      console.log(err.message);
    }
    
  }

const startEditing=(todo)=>{
  setEditTodo(todo._id);
  setEditText(todo.task);
}

const confirmText=async(id)=>{
  const res= await axios.patch(`/api/todos/${id}`,{task:editText});
  setNewTodo(newTodo.map((todo)=>(todo._id===id? res.data:todo)));
  setEditTodo("");
  setEditText("");
 
}
const deleteTask= async(id)=>{
  try{
    await axios.delete(`/api/todos/${id}`);
    setNewTodo(newTodo.filter((todo)=> todo.id!==id))
  }catch(err){
    console.log(err.message)
  }
  
}
  return (
    <div>
       <h1 className='bg-amber-300 text-center p-5 font-extrabold'>Task Manager</h1> 
       <div>
        <form className="flex items-center gap-2" onSubmit={addTodo}>
          <input  className="bg-black text-white rounded m-5 p-3 flex-1 outline-none" value={taskTodo} onChange={(e)=>setTaskTodo(e.target.value)}placeholder="Enter Your Task Here"/>
          <button  type="submit" className="bg-amber-950 m-5 p-2 rounded text-white curser-pointer hover:bg-blue-500">Add Task</button>
        </form>
       </div>
       <div className="ml-5">
        {newTodo.length===0 ?(<div></div>):(
            <div>
          {newTodo.map((todo)=>(
            <div key={todo._id}>
              {editTodo===todo._id?(
                <div>
                  <input type="text" value={editText} onChange={(e)=>setEditText(e.target.value)}/>
                  <button onClick={()=>setEditTodo(null)}><IoClose/></button>
                  <button onClick={()=>confirmText(todo._id)}><MdOutlineCheckCircle/></button>
                </div>
               
              ):(
                <div>
                  {todo.task}
                  <button onClick={()=>{startEditing(todo)}}><FaEdit/></button>
                  <button onClick={()=>{deleteTask(todo._id)}}><MdDelete/></button>
                </div>
              )}
            </div>
          ))}
        </div>
        )}
       </div>
    </div>
  )
}
