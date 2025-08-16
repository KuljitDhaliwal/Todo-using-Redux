import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {addnewlist} from '../Store/Slices/AddListSlice'

function TodoList() {
  const state = useSelector((state)=> state.addList.list);
  return (
    <div>
      {state.map((item)=>{
        return item.title
      })}
    </div>
  )
}

export default TodoList