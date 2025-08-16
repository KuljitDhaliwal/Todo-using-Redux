import { useDispatch } from "react-redux"
import { openModal } from '../Store/Slices/ModalSlice'
const AddNewList = () =>{
    const dispatch = useDispatch()
    return(
        <button className="bg-blue-700 py-2 px-10 active:scale-95 transition-all duration-300 text-white rounded cursor-pointer" onClick={()=>dispatch(openModal())}>
            + Add New List
        </button>
    )
}

export default AddNewList