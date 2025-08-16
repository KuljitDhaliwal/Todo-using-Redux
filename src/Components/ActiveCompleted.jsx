import { toggle } from "../Store/Slices/ToggleSlice";
import { useDispatch, useSelector } from "react-redux";
export const ActiveCompleted = () =>{
    const active = useSelector((state)=> state.toggle.value)
    console.log('Active', active)
    const dispatch = useDispatch()
    return(
        <div className="border-[1px] border-gray-200 inline-block rounded">
            <button className={`py-2 px-4 ${active ? 'bg-gray-100' : 'bg-white'}`} onClick={()=>dispatch(toggle(false))}>Active Task</button>
            <button className={`py-2 px-4 ${active ? 'bg-white' : 'bg-gray-100'}`} onClick={()=>dispatch(toggle(true))}>Completed</button>
        </div>
    )
}
