import React from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import NavBar from "./NavBartodo";
import Todo from "./todo";

 function App(){
    return (
        <div>
            <BrowserRouter>
            <NavBar />
            <Routes>
                <Route path="/todos" element={<Todo />}/>
                <Route path="/todos/:id" element={<Todo />}/>

            </Routes>
            
            
            </BrowserRouter>

        </div>
    )
    
 }