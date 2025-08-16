import { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { IoIosClose } from "react-icons/io";
import { deleteList, completedList } from '../Store/Slices/AddListSlice'
import { useDispatch, useSelector } from "react-redux";

export const ListCard = ({list}) => {
    const [open, setOpen] = useState(false)
    const dispatch = useDispatch()
    console.log('ListColor', list.color)
    return (
        <>
            <div className={`w-[300px] h-[200px] shadow gap-3 rounded p-5 relative bg-[#${list.color}]`} style={{backgroundColor: `#${list.color}`}}>
                <div className={`${open ? 'absolute' : 'hidden'} right-5 top-12`}>
                    <ul className="bg-white py-4 rounded shadow">
                        <li className="cursor-pointer px-3 py-2 hover:bg-gray-300 flex gap-2 items-center"><MdEdit className="text-blue-600"/>Edit Task</li>
                        <li className="cursor-pointer px-3 py-2 hover:bg-gray-300 flex gap-2 items-center" onClick={()=>dispatch(deleteList(list.id))}><MdDelete className="text-red-600"/> Delete Task</li>
                    </ul>
                </div>
                <div>
                    <div className="flex justify-between w-full items-center">
                        <input type="checkbox" checked={list.checked || false} className={`${list.checked ? 'hidden' : 'flex'}`}  name="" id="" onClick={()=>dispatch(completedList(list))}/>
                        <h2 className="text-2xl">{list.task}</h2>
                        <BsThreeDots className={`${open ? 'hidden' : 'flex'} ${list.checked ? 'hidden' : 'flex'} cursor-pointer`} onClick={()=>setOpen(true)}/>
                        <IoIosClose className={`${open ? 'flex' : 'hidden'} cursor-pointer`} onClick={()=>setOpen(false)}/>
                    </div>
                    <p className="mt-3">{list.description}</p>
                </div>
            </div>
        </>
    )
}