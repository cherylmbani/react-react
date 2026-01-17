import React, {useState} from "react";
import {BrowserRouter, Routes, Route, NavLink, Link} from "react-router-dom"

function App(){
    return (
        <div>
            <Profile username="Cheryl" />
            <Stats posts={12} followers={340} />

        </div>
    )
}

function Profile({username}){
    return (
        <div>
            <p>Username: {username}</p>

        </div>
    )
}

function Stats({posts, followers}){
    return (
        <div>
            <p>Posts: {posts}</p>
            <p>Followers: {followers}</p>
        </div>
    )
}


function LikeBox(){
    const [likes, setLikes]=useState(0)

    return (
        <div>
            <p>Likes: {likes}</p>
            <button onClick={()=>setLikes(likes + 1)}>Like</button>
            <button onClick={()=>setLikes(0)}>Reset</button>
        </div>
    )
    
}
 function PasswordBox(){
    const[show, setShow] = useState(false)
    return (
        <div>
            <input 
            type={show?"text": "password"}

            />
            <button onClick={()=>setShow(!show)}>{show? "Hide": "Show"}</button>
        </div>
    )
 }

 function MessageToggle(){
    const [showMessage, setShowMessage] = useState(false)
    return (
        <div>
            <p>{showMessage? "Hello World!": "Goodbye World!"}</p>
            <button onClick={()=> setShowMessage(!showMessage)}>{showMessage? "Hide Message": " Show Message"}</button>

        </div>
    );
 }

 function LoginPanel(){
    const [loggedIn, setLoggedIn]=useState(false)
    return (
        <div>
            <p>{loggedIn? "Welcome back!": "Please log in"}</p>
            <button onClick={()=> setLoggedIn(!loggedIn)}>{loggedIn? "Login": "Logout"}</button>

        </div>
    );
 }

 function HighlightBox(){
    const [highlight, setHighlight]=useState(false)
    return (
        <div>
            <div style={{backgroundColor:highlight? "red":"white"}}>Hello</div>
            <button onClick={()=>setHighlight(!highlight)}>Toggle</button>

        </div>
    );
 }
 
 function ProfileDashboard(){
    const [loggedIn, setLoggedIn]=useState(false)
    const [showDetails, setShowDetails]=useState(false)
    return (
        <div>
            <p>{!loggedIn? "Please log in to see your profile": "Welcome Cheryl"}</p>
            <button onClick={()=>setLoggedIn(!loggedIn)}>{loggedIn? "Logout": "Login"}</button>
            <p>{loggedIn && showDetails&& "Email: cheryl@example.com, Role: Admin"}</p>
        </div>
    )
 }

 function NotificationBar(){
    const [hasNotification, setHasNotification]=useState(false)
    return (
        <div>
            {hasNotification && (<div> You have a new message</div>)}
            <button onClick={()=>setHasNotification(!hasNotification)}>Toggle Notification</button>

        </div>
    );
 }

 function StudentList(){
    const [students, setStudents] = useState([
    "Cheryl",
    "Amina",
    "John"
  ]);
    return (
        <div>
            <ul>
                {students.map((student, index)=>{
                    return <li key={index}>{student}</li>
                })}
            </ul>
            <button onClick={()=> setStudents([...students, "New Student"])}>Add New Student</button>
        </div>
    )
 }

 function TaskManager(){
    const [tasks, setTasks] = useState([
        "Study React",
        "Build a project",
        "Apply for jobs"
    ]);
    function handleDeleteTask(taskToDelete){
        setTasks(tasks.filter(task=> task!==taskToDelete))
    }

    return (
        <div>
            <ul>
                {tasks.map((task, index)=>(
                    <li key={index}>{task}
                    <button onClick={()=>handleDeleteTask(task)}></button>
                    </li>
                    
                ))}
            </ul>
            <button onClick={()=>setTasks([...tasks, "New Task"])}>Add task</button>
            

        </div>
    )
 }

 function AdvancedTodoList(){
    const [todos, setTodos] = useState([
        { id: 1, task: "Learn React", details: "Hooks, State, Components" },
        { id: 2, task: "Build App", details: "Lists, Keys, Conditional Rendering" },
    ]);
    const [show, setShow]=useState(false)
    const [newTask, setNewTask]=useState("")


    function handleDelete(id){
        setTodos(todos.filter(todo=> todo.id!==id))
    }
    function addToDo(){
        if (newTask.trim()==="")return;
        const nextId=todos.length? todos[todos.length -1].id +1: 1;
        setTodos([...todos, { id: nextId, task: newTask, details: "Details here" }]);
        setNewTask("");
        
    }
    

    return (
        <div>
            <ul>
                {todos.map((todo)=>(
                    <li key={todo.id}>{todo.task}
                    <button onClick={()=>handleDelete(todo.id)}>Delete</button>
                    <button onClick={()=>setShow(!show)}>{show? "Hide Details": "Show Details"}</button>
                    <div>{todo.details}</div>
                    
                    </li>
                ))}
            </ul>
            <input 
            type="text"
            value={newTask}
            onChange={(e)=>setNewTask(e.target.value)}
            />
            <button onClick={addToDo}>Add Todo</button>

        </div>
    )
 }
 

 function UserPanel(){
    const [users, setUsers] = useState([
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
    ]);

    const [showUsers, setShowUsers] = useState(true);

    function handleDeleteUser(id){
        setUsers(users.filter(user=> user.id!==id))
    }

    function handleAddUser(){
        const nextId=users.length? users[users.length-1].id +1 : 1;
        setUsers([...users, {id: nextId, name: "New User"}])
    }

    return (
        <div>
            <button onClick={()=>setShowUsers(!showUsers)}>{showUsers? "Hide Users": "Show Users"}</button>
            {showUsers && (
                <ul>
                    {users.map(user=>(
                        <li key={user.id}>{user.name}
                        <button onClick={()=> handleDeleteUser(user.id)}>Remove</button>
                        
                        </li>
                    ))}
                </ul>
            )}
            <button onClick={handleAddUser}>Add User</button>
        </div>
    )
 }

 function LivePreview(){
    const [text, setText]=useState("")
    return (
        <div>
            <input 
            value={text}
            onChange={(e)=> setText(e.target.value)}
            />
            <p>{text}</p>
            

        </div>
    );
 }

 function NameList(){
    const [names, setName]=useState(["Alice", "Bob"])
    const [newName, setNewName] = useState("")

    function addName(){
        if (newName.trim()==="") return;
        setName([...names, newName]);
        setNewName("");
    }

    return (
    <div>
        <input 
        type="text"
        value={newName}
        onChange={(e)=>setNewName(e.target.value)}
        />
        <button onClick={addName}>Add Name</button>
        <ul>
            {names.map((name, index)=>(
                <li key={index}>{name}</li>
            ))}
        </ul>

    </div>
 )
 }

 function TodoApp(){
    const [todos, setTodos] = useState([
        { id: 1, task: "Learn React", details: "Hooks, State, Conditional Rendering" },
        { id: 2, task: "Build a small app", details: "Lists, Keys, Inputs" },
    ]);

    const [newTask, setNewTask] = useState("");
    const [showDetailsId, setShowDetailsId] = useState(null);

    function addTodo(){
        if (newTask.trim()==="") return;
        const newTaskId=todos.length? todos[todos.length-1].id + 1: 1;
        setTodos([...todos, {id: newTaskId, task: newTask, details: "Details here"}])
        setNewTask("")
    }
    function handleDeleteTask(id){
        setTodos(todos.filter(todo=>todo.id !==id))

    }
    


    return (
        <div>
            <input
            type="text"
            value={newTask}
            onChange={(e)=setNewTask(e.target.value)}
            />
            <button onClick={addTodo}>Add Todo Button</button>

            <ul>
                {todos.map(todo=>(
                    <li key={todo.id}>{todo.task}
                    <button onClick={()=> setShowDetailsId(showDetailsId===todo.id?null: todo.id)}>{showDetailsId===todo.id? "Hide Details": "Show Details"}</button>
                    <button onClick={()=> handleDeleteTask(todo.id)}>Delete</button>
                    
                    </li>
                ))}
            </ul>

        </div>
    );
 }

 function Time(){
    const [count, setCount]=useState(0)
    useEffect(()=>{
        const timer=setInterval(()=> setCount(count=>count +1), 1000)
        return ()=> clearInterval(timer)
        
    }, [])
    return (
        <div>
            <p>{count}</p>

        </div>
    );
 }


 /*
 Next step: We can combine everything you’ve learned into a full-featured app:

Controlled inputs

List rendering

Conditional rendering

Side effects (useEffect)

Local storage or API fetch

That’s when your apps become truly market-ready.

Do you want to go for that full-app challenge next?
  */

function TodoReactApp(){
    const [todos, setTodos] = useState([]);
    const [newTask, setNewTask] = useState("");
    const [showDetailsId, setShowDetailsId] = useState(null);

    useEffect(()=>{
        fetch("http://127.0.0.1:555/todos")
        .then(res=>res.json())
        .then(data=>setTodos(data))
    }, [])

    function addTodo(){
        if (newTask.trim()==="") return;
        const newTaskTodoId=todos.length? todos[todos.length-1].id + 1: 1;
        setTodos([...todos, {id: newTaskTodoId, task: newTask, details: "Details Here"}])
        setNewTask("")
    }

    function handleDelete(id){
        setTodos(todos.filter(todo=>todo.id!==id))
    }

    return (
        <div>
            <ul>
                {todos.map(todo=>(
                    <li key={todo.id}>{todo.task}
                    <button onClick={()=>setShowDetailsId(showDetailsId===todo.id?null : todo.id)}>{showDetailsId===todo.id? "Hide Details" : "Show Details"}</button>
                    <button onClick={()=>handleDelete(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <input 
            type="text"
            value={newTask}
            onChange={(e)=>setNewTask(e.target.value)}
            placeholder="Type new task here"
            />

            <button onClick={addTodo}>Add Todo</button>

        </div>
    );
    function TodoManager(){
        const [todos, setTodos]=useState([])
        const [newTask, setNewTask] = useState("")
        const [showDetailsId, setShowDetailsId] = useState(null)
        const [count, setCount] = useState(0)

        useEffect(()=>{
            const timer=setInterval(()=>setCount(count=>count+1), 1000);
            return ()=>clearInterval(timer);

        }, [])

        function handleAddTodo(){
            if (newTask.trim()==="") return;
            const newTaskId=todos.length? todos[todos.length-1].id +1: 1;
            setTodos([...todos, {id: newTaskId, task: newTask, details: "Details here"}])
            setNewTask("");

        }
        function handleDeleteTodo(id){
            setTodos(todos.filter(todo=>todo.id!==id));
        }
        return (
            <div>
                <div>Timer: {count}</div>
                <ul>
                    {todos.map((todo)=>(
                        <li key={todo.id}>{todo.task}
                        <button onClick={()=> handleDeleteTodo(todo.id)}>Delete Todo</button>
                        <button onClick={()=>setShowDetailsId(showDetailsId===todo.id? null: todo.id)}>{showDetailsId===todo.id? "Hide Details": "Show Details"}</button>
                        {showDetailsId ===todo.id &&(
                            <p>{todo.id}</p>
                        )}
                        </li>
                    ))}
                </ul>
                <input 
                type="text"
                value={newTask}
                onChange={(e)=>setNewTask(e.target.value)}
                />
                <button onClick={handleAddTodo}>Add Todo</button>

            </div>
        )
    }
}




Challenge

 function App(){
    return (
        <div>
            <BrowserRouter>
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/todos" element={<TodoManager />}/>
                <Route path="/profile" element={<Profile />}/>
            </Routes>

            </BrowserRouter>

        </div>
    )
 }

 function NavBar(){
    return (
        <div>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/todos">TodoManager</NavLink>
                <NavLink to="/profile">Profile</NavLink>
            </nav>

        </div>
    )
 }

 function Home(){
    return (
        <div>
            <h1>Home</h1>
        </div>
    )
 }

  function TodoManager(){
    const [todos, setTodos]=useState([])
    return (
        <div>
            <ul>
                {todos.map(todo=>(
                    <li key={todo.id}>{todo.task}
                    </li>
                   
                ))}
            </ul>
        </div>
    )
  }

  function Profile(){
    return (
        <div>
            <hi>Profile section</hi>

        </div>
    )
  }