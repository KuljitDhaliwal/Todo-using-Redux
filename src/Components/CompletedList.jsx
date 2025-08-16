import { useDispatch, useSelector } from 'react-redux'
import { ListCard } from './ListCard';
import {clearCompletedList} from '../Store/Slices/AddListSlice'
export const CompletedList = () =>{
    const completedData = useSelector((state)=> state.addList.completed)
    console.log(completedData)
    const dispatch = useDispatch()
    return(
        <>
            <div className="flex items-center justify-between">
            <h2>Completed Task</h2>
            <button className='py-2 px-5 bg-red-500 text-white rounded shadow' onClick={()=>dispatch(clearCompletedList())}>Clear All</button>
            </div>
            <hr className='my-10 text-gray-300'/>
            <div className="flex flex-wrap w-full gap-3">
                {completedData.map((list)=>{
                    return  <ListCard list={list} />
                })}
            </div>
        </>
    )
}