import React, { useState } from 'react'

const TodoItem = ({todo,deleteTodo,updateTodo,markAsdone}) => {
    const[update,setUpdate] = useState(false)
   
    const[inputvalue,setInputvalue] =useState(todo.title)

  return (
  <div  style={{
            width:"95%",
            height:"40px",
            backgroundColor:todo.isCompleted?"lightgreen":"lightcoral",
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            padding:"0 10px"
        }}>
            {
                !update ?<span>{todo.title}</span>: <input value={inputvalue} onChange={(e)=>setInputvalue(e.target.value)} type="text" />
            }
          <div>
              {
                !todo.isCompleted?
                
                
                    !update ? <div>
                    <button onClick={()=>markAsdone(todo.id)} >done</button>
                    <button  onClick={()=>setUpdate(true)}  >update</button>
                </div>:
                     <button onClick={()=>{
                        updateTodo(todo.id,inputvalue)
                         setUpdate(false)
                     }}  >save</button>
                

            :<button onClick={()=>deleteTodo(todo.id)} style={{backgroundColor:"red"}} >delete</button>
              }
          </div>
        </div>
  )
}

export default TodoItem
