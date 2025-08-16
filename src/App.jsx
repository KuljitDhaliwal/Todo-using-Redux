import React from "react";
import Todo from "./Pages/Todo";
import { CurrentDate } from "./Components/CurrentDate";
import AddNewList from "./Components/AddNewList";
import { ActiveCompleted } from "./Components/ActiveCompleted";
import TodoList from "./Components/TodoList";
import { ListModal } from './Components/ListModal'
import { FetchedList } from "./Components/FetchedList";
import { CompletedList } from "./Components/CompletedList";
import { useSelector } from "react-redux";


function App(){
  const active = useSelector((state)=> state.toggle.value)
  return(
  <div className="p-5">
    <ListModal/>
    <Todo/>
    <div className="flex justify-between mt-8 items-center">
      <CurrentDate/>
      <div className="flex gap-2">
        <AddNewList/>
      </div>
    </div>
    <hr className="my-8 text-gray-300"/>
    <ActiveCompleted/>
    <TodoList/>
    <div className="mt-10">
      {!active && (<FetchedList/>)}
      {active && (<CompletedList/>)}
      
    </div>
  </div>
  )
}

export default App