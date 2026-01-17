import React, {useState, useEffect} from "react";

function TodoManager(){
    const [todos, setTodos] = useState([])

    useEffect(()=>{
        fetch("http://localhost:3000/todos")
        .then(res=>res.json())
        .then(data=>{
            setTodos(data),
            console.log("Data loaded")
        })

    }, [])
    const newTodo={
        task: "Washing",
        details: "Washing clothes"
    }

    function handleAddTodo(){
        fetch("http://localhost:3000/todos",{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body:JSON.stringify(newTodo)
        })
        .then(res=>res.json())
        .then(createdTodo=>{
            setTodos(prev=> [...prev, createdTodo]);
            
        })
    }
    

    function handlePatch(id){
        fetch(`http://localhost:3000/todos/${id}`, {
            method: "PATCH",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({task:"Laundry"})
        })
        .then(res=>res.json())
        .then(updatedTodo=>{
            setTodos(prev=>{
                return prev.map(todo=>todo.id===id?updatedTodo: todo)
            })
        })

    }
    function handleDelete(id){
        fetch(`http://localhost:3000/todos/${id}`, {
            method: "DELETE"
        })
        .then(()=>{
            setTodos(prev=>{
                return prev.filter(todo=>todo.id!==id)
            })
        })
    }


    return (
        <div>
            <ul>
                {todos.map(todo=>(
                    <li key={todo.id}>{todo.task}
                    <button onClick={()=>handlePatch(todo.id)}>Edit</button>
                    <button onClick={()=>handleDelete(todo.id)}>Delete</button>                    
                    </li>
                ))}
            </ul>
            
            <button onClick={handleAddTodo}>Add Todo</button>

        </div>
    )
}
