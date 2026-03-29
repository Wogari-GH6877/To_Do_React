import React, { createContext ,useState} from 'react'



export const AppContext=createContext();
function AppContextprovider(props) {

    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState(["Welcome to your to-do list!","Click the checkbox to mark as complete","Hover to delete items"]);
    const [light,setLight]=useState(true);

    const value={
        task,setTask,tasks,setTasks,light,setLight
    }
    
  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  )
}

export default AppContextprovider;