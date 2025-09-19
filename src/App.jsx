import { useState } from 'react'
import './App.css'

let nextId = 0;

export default function App() {
  
  const [task, setTask] = useState();
  const [list, setList] = useState([]);

  function createTask(){
    setList([...list, {id: nextId++, task:task}])
    list.map(task => console.log(task));
  }

  return (
    <>
      <h1>Todo List</h1>

      <input type="text" name="task" id="task" placeholder='What need to be done?'
      onChange={(e) => setTask(e.target.value)}/>
      <button onClick={createTask}>Add</button>


      <ul name="list">
        
      </ul>
    </>
  )
}
