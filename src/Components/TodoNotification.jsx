import React from 'react'
import { IoIosNotifications } from "react-icons/io";

function TodoNotification() {
  return (
    <div className='flex justify-between items-center text-2xl'>
        <h2>Todo</h2>
        <IoIosNotifications/>
    </div>
  )
}

export default TodoNotification