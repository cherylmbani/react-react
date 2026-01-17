import React from "react";
import {NavLink} from "react-router-dom";

function NavBar(){
    return (
        <div>
            <nav>
                <NavLink to="/todos">TodoManager</NavLink>
            
            </nav>
        </div>
    )
}
export default NavBar;