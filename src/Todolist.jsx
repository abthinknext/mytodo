import React, { useState } from 'react'
import TodoItem from './TodoItem'
import todos from './data'

const Todolist = () => {

    const[tododata,setTododata]  = useState(JSON.parse(localStorage.getItem("tododata"))||[])


    const[inputvalue,setInputvalue] = useState("")

  
  
    function addTodo(){
  
        let l = tododata.length;

        let obj  = {
            id:l?tododata[l-1].id+1 :0,
            title:inputvalue,
            iscompleted:false
        }

        let newTodoArray = [];

        for(let i=0;i<tododata.length;i++){
            newTodoArray.push(tododata[i])
        }

        newTodoArray.push(obj)

       setTododata(newTodoArray)

       localStorage.setItem("tododata",JSON.stringify(newTodoArray))



    }

    function deleteTodo(id){
        let newTodoArray  =[];

        for(let i=0;i<tododata.length;i++){
            if(tododata[i].id!==id){
                newTodoArray.push(tododata[i])
            }
        }

        setTododata(newTodoArray)
      localStorage.setItem("tododata",JSON.stringify(newTodoArray))
    }

    function updateTodo(id,data){
          let newTodoArray = [];

          for(let i=0;i<tododata.length;i++){
            if(tododata[i].id==id){
                 tododata[i].title= data;
                 newTodoArray.push(tododata[i])
            }else{
                newTodoArray.push(tododata[i])
            }
          }

          setTododata(newTodoArray)
           localStorage.setItem("tododata",JSON.stringify(newTodoArray))
    }



    function markAsdone(id){
          let newTodoArray = [];

          for(let i=0;i<tododata.length;i++){
            if(tododata[i].id==id){
                 tododata[i].isCompleted=true;
                 newTodoArray.push(tododata[i])
            }else{
                newTodoArray.push(tododata[i])
            }
          }

          setTododata(newTodoArray)
           localStorage.setItem("tododata",JSON.stringify(newTodoArray))
    }





  return (
    <div style={{
        width:"400px",
        height:"500px",
        backgroundColor:"lightskyblue",
        margin:"0 auto",
        padding:"15px 4px",
        display:"flex",
        flexDirection:"column",
        gap:"10px"
    }}>

        <div style={{display:"flex",justifyContent:"space-between"}}>
            <input value={inputvalue} onChange={(e)=>setInputvalue(e.target.value)} style={{width:"70%",height:"35px"}} type="text" />
            <button onClick={addTodo}>Add</button>
        </div>


{
    tododata.map((ele)=>{
        return <TodoItem key={ele.id} todo={ele} deleteTodo={deleteTodo} updateTodo={updateTodo} markAsdone={markAsdone}/>
    })
}
      
        

      
    </div>
  )
}

export default Todolist
