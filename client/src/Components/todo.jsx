import React, {useState, useEffect} from "react";
import {Link} from "react-router-dom";


function Todo(){
    const [todos, setTodos]=useState([])
    const [newTask, setNewTask] =useState({
        task:"",
        details:""
    })
    

    useEffect(()=>{
        fetch("http://example.com/todos")
        .then(res=>res.json())
        .then(data=>{
            setTodos(data)
        })
        }, [])

        function handleEdit(id){
            fetch(`http://example.com/todos/${id}`, {
                method: "PATCH", 
                headers: {
                    "Content-Type": "application/json"
                },
                body:JSON.stringify({task: "new task"}),
            })
            .then(res=>res.json())
            .then(updatedTask=>{
                setTodos(prev=> (
                    prev.map(todo=>todo.id===id? updatedTask: todo))
                )
            })

        }

        function handleAdd(){
            fetch("http://example.com/todos", {
                method: "POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body:JSON.stringify(newTask)
            })
            .then(res=>res.json())
            .then(createdTodo=>{
                setTodos(prev=> [...prev, createdTodo]
                );
            });
        }

        function handleDelete(id){
            fetch(`http://example.com/todos/${id}`, {
                method: "DELETE"
            })
            .then(()=>{
                setTodos(prev=> prev.filter(todo=>todo.id!==id))
            })
        }

        function handleSubmit(e){
            e.preventDefault()
            handleAdd()

        }
       
    
    return (
        <div>
            <ul>
                {todos.map(todo=>(
                    <li key={todo.id}>{todo.task}
                    <Link to={`/todos/${todo.id}`}>View</Link>
                    <button onClick={()=>handleDelete(todo.id)}>Delete</button>
                    <button onClick={()=>handleEdit(todo.id)}>Edit</button>
                    
                    </li>
                ))}
            </ul>
            <form onSubmit={handleSubmit}>
               <label htmlFor="task">Task</label>
               <input
               type="text"
               value={newTask.task}
               onChange={(e)=>setNewTask(prev=>({...prev, task: e.target.value}))}
               placeholder="Type the task"
               />
               <label htmlFor="details">Details</label>
               <input 
               type="text"
               value={newTask.details}
               onChange={(e)=>setNewTask(prev=> ({...prev, details: e.target.value}))}
               placeholder="Type details"
               />
               <button type="submit">Add Todo</button>
            </form>
            

        </div>
    )
}
export default Todo;
