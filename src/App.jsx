import React, { useContext, useEffect, useState } from 'react'
import { Delete, Pen } from 'lucide-react';
import { AppContext } from './Context/context';

function App() {

  const {task,setTask,tasks,setTasks,light,setLight}=useContext(AppContext)



   const addTask = () => {
    if(task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  }


  return (
    <div className={` flex flex-col items-center ${light ? 'bg-background-color' : 'bg-black'} h-screen`}>
    
    <div className='w-200 flex flex-col items-center'>
    {/* Title part */}

    <div className={`flex flex-col items-center gap-4 justify-center mt-5 ${!light ? `text-white`:``}`}>
      <p className=' text-3xl font-medium'><span>*</span> To-Do List</p>
      <p>Stay organized and productive</p>

    </div>

{/* Search Part */}

<div className='flex  mt-5   justify-between w-full'>
  <input onChange={(e)=>setTask(e.target.value)} type="text" value={task}
className='bg-white py-3 px-2 rounded-2xl w-170'placeholder='Add a new task...'/>
  <button onClick={addTask} className='text-xl bg-custom-blue  text-white rounded-2xl px-4 mr-0'> + Add</button>
</div>
    

    {/* Boxes */}

    <div className='flex justify-between gap-6 mt-20 w-full  '>

      <div className='bg-white text-center px-10  py-5 w-1/3 rounded-3xl'>
        <p className='text-3xl col text-blue-400'>2</p>
        <p>Active</p>
      </div>
      <div className='bg-white text-center px-10 py-5 w-1/3 rounded-3xl'>
        <p className='text-3xl col text-green-400'>1</p>
        <p>Complete</p>
      </div>
      <div className='bg-white text-center px-10 py-5 w-1/3 rounded-3xl'>
        <p className='text-3xl col text-blue-400'>2</p>
        <p>Total</p>
      </div>
    </div>

    {/* task done */}

    <div className='flex flex-col w-full mt-7 gap-4'>
      {
        tasks?.map((items,index)=>(
          <div key={index}className='flex items-center w-full bg-white gap-4 p-3 rounded-lg group '>
        <input type="checkbox" className='h-6 w-6'/>
        <div className='flex justify-between'>
        <p className='text-gray-400 flex justify-between w-160'>{items} </p>

        <div className=' hidden gap-3 group-hover:flex gap-3 cursor-pointer'>
           <p><Pen size={22} color="blue" /> </p>
        <p><Delete size={24} color="red" /></p>
        </div>
        
        </div>
      </div>
        ))
      }



     
    </div>
    </div>

    <button onClick={() => setLight(!light)} className='bg-custom-blue text-white py-2 px-4 rounded-2xl mt-4'>Toggle Light</button>
    </div>
  )
}

export default App

 {/* <div className='flex items-center w-full bg-white gap-4 p-3 rounded-lg'>
        <input type="checkbox" className='h-6 w-6'/>
        <p className='text-gray-400'>Welcome to your to-do list!</p>
      </div>

      <div className='flex items-center  w-full bg-white gap-4 p-3 rounded-lg'>
        <input type="checkbox" className='h-6 w-6'/>
        <p className='text-gray-400'>Click the checkbox to mark as complete</p>
      </div>

      <div className='flex items-center  w-full bg-white gap-4 p-3 rounded-lg'>
        <input type="checkbox" className='h-6 w-6'/>
        <p className='text-gray-400'>Hover to delete items</p>
      </div>
    </div>

    </div> */}