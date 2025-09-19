import { useState } from 'react'
import './App.css'

export default function App() {
  const [task, setTask] = useState();
  const [tasks, setTasks] = useState([]);

  function createTask(){
    console.log(task)
  }

  return (
    <>
      <h1>Todo List</h1>

      <input type="text" name="task" id="task" placeholder='What need to be done?'
      onChange={(e) => setTask(e.target.value)}/>
      <button onClick={createTask}>Add</button>
    </>
  )
}
