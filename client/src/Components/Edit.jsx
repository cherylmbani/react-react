import React, {useState, useEffect} from "react";

function Editing({todo}){
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData]=useState({
        task:todo.task,
        details:todo.details
    })
    useEffect(()=>{
        setFormData({
            task: todo.task,
            details:todo.details
        })
    }, [todo, isEditing])

    function handleEditClick(){
        setIsEditing(true);
    }

    function handleSave(){
        fetch(`http://127.0.0.1:7000/${todo.id}`,{
            method: "PATCH",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(formData)
        })
        .then(res=>res.json())
        .then(updatedData=>{
            setFormData(updatedData);
            setIsEditing(false)
        })
    }
    function handleSubmit(e){
        e.preventDefault()
        handleSave()
    }


    
    return (
        <div>
            {!isEditing? (
                <button onClick={handleEditClick}>Edit</button>
            ):(
                <form onSubmit={handleSubmit}>
                <input 
                type="text"
                value={formData.task}

                onChange={(e)=>setFormData(prev=>({...prev, task:e.target.value}))}
                />
                <input 
                type="text"
                value={formData.details}
                onChange={(e)=>setFormData(prev=>({...prev, details:e.target.value}))}
                
                />
                <button type="submit">Save</button>
            </form>

            )}
            
            

        </div>
    )
}
export default Editing;