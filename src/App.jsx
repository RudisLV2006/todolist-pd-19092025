import { useState } from 'react'
import './App.css'

export default function App() {

  const [tasks, setTasks] = useState([]);

  function createTask(){
    console.log("I work")
  }

  return (
    <>
      <h1>Todo List</h1>

      <input type="text" name="task" id="task" placeholder='What need to be done?'/>
      <button onClick={createTask}>Add</button>
    </>
  )
}
