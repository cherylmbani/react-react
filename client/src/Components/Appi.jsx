import React from "react";
import {BrowserRouter, Routes, Route, NavLink, Link} from "react-router-dom";




function Home(){
    return (
        <div>
            <h1>Home</h1>

        </div>
    )
}

function TodoManager(){
    const todos = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Practice Router" },
    { id: 3, task: "Build Project" },
  ] ;
    return (
        <div>
            <h1>My Todo</h1>
            <ul>
                {todos.map(todo=>(
                    <li key={todo.id}>{todo.task}
                    <Link to={`/todos/${todo.id}`}>View</Link>
                    
                    </li>
                ))}
            </ul>

        </div>
    )
}

function About(){
    return (
        <div>
            <h1>About</h1>

        </div>
    )

}


function TodoDetails() {
  const { id } = useParams();

  return (
    <div>
      <h1>Todo Details</h1>
      <p>Todo ID: {id}</p>
    </div>
  );
}


function Navbar(){
    return (
        <div>
            <nav>
                <NavLink to="/home">Home</NavLink>
                <NavLink to="/todos">Todo Manager</NavLink>
                <NavLink to="/about">About</NavLink>


            </nav>
        </div>
    )
}

function App(){
    return (
        <div>
            <BrowserRouter>
            <Navbar />
                <Routes>
                   <Route path="/home" element={<Home />}/>
                   <Route path="/todos" element={<TodoManager />} />
                   <Route path="/about" element={<About />}/>
                   <Route path="/todos/:id" element={<TodoDetails />} />
                </Routes>
            
            
            </BrowserRouter>

        </div>
    )
}

