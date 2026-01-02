function Input({toDoList,setToDoList}){
    
    const [inputText,setInputText] = React.useState("")

    function addText(event){
        setInputText(event.target.value)
    }

    function addTask(){
        const newTasks = [...toDoList, inputText]
        setToDoList(newTasks)
    }
    
    return(
        <>
        <input value={inputText} onChange = {addText} placeholder="Enter your tasks" type="text"></input>
        <button onClick={addTask}>Add Task</button>
        </>
    )
}

function ToDoList({toDoList,setToDoList}){

    function removeText(indexToRemove){
        const newList = toDoList.filter((_,index)=> index!==indexToRemove)
        setToDoList(newList)
    }
    return(
        toDoList.map((task,index)=>{
            return(<div key={index}>
            <span>{task}</span>
            <button onClick={()=>{removeText(index)}}>Remove</button>
            </div>)
            
        })
    )
}


function App(){

    const [toDoList,setToDoList] = React.useState(["Kill a cat","Eat a dog"])


    return(
        <>
        <Input  toDoList={toDoList} 
                setToDoList={setToDoList}/>
        <ToDoList toDoList={toDoList} 
                setToDoList={setToDoList}/>
        </>
    )
}


const container = document.querySelector(".container")
ReactDOM.createRoot(container).render(<App/>)