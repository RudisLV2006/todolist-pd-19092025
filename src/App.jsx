import { useState } from 'react'
// import './App.css'

let nextId = 0;

export default function App() {
  
  const [task, setTask] = useState();
  const [list, setList] = useState([]);

  function createTask(){
    // Tiek ņemts katrs uzdevums, kas ir masīvā atsevišķi un ierakstīts atpakaļ sarakstā, kopā ar jaunu
    setList([...list, {id: nextId++, task:task}])
    // list.map(task => console.log(task));
  }

  return (
    <>
      <h1>Todo List</h1>

      <input type="text" name="task" id="task" placeholder='What need to be done?'
      onChange={(e) => setTask(e.target.value)}/>
      <button onClick={createTask}>Add</button>


      <ul name="list">
        {!list.length>= 1 ? `No tasks yet - add one above!`: 
        // Iet cauri visiem elementiem masīvā
        list.map(task => (
            <li key={task.id}> {task.task}
            
            <button onClick={() => {
              setList(
                // Dzēš ārā uzdevumu, kurām ir vienādi id(filter => tiek izveidots jauns masīvs, kurām nav šis elements)
                list.filter(t => t.id !== task.id)
              )
            }}>X</button>
            
             </li>
            ))}
      </ul>
    </>
  )
}
// https://react.dev/learn/updating-arrays-in-state#updating-arrays-without-mutation