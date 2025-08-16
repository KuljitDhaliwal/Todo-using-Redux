import { useSelector, useDispatch } from "react-redux"
import { openModal } from "../Store/Slices/ModalSlice";
import { useState } from "react";
import { addnewlist } from "../Store/Slices/AddListSlice";

export const ListModal = () => {
    const modal = useSelector((state) => state.modal.value)
    const dispatch = useDispatch()
    const [data, setData] = useState({
        task: '',
        description: '',
        color: ''
    })

    return (
        <div className={`bg-black/50 ${modal ? 'fixed' : 'hidden'} z-10 w-full h-screen left-0 top-0`} onClick={() => dispatch(openModal())}>
            <div onClick={(e) => e.stopPropagation()} className="fixed z-20 shadow rounded w-[40%] top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-auto border-[1px] bg-white border-gray-200">
                <div className="">
                    <div>
                        <input type="text" name="" placeholder="Task name" value={data.task} onChange={(e) => setData({ ...data, task: e.target.value })} className="p-2 w-full focus:outline-none active:border-0 focus:border-0 focus:border-transparent border-0" />
                    </div>
                    <div>
                        <input type="text" name="" placeholder="Description" value={data.description} onChange={(e) => setData({ ...data, description: e.target.value })} className="p-2 w-full focus:outline-none active:border-0 focus:border-0 focus:border-transparent border-0" />
                    </div>
                    <div className="p-2">
                        <p className="text-gray-400">Select Task Color</p>
                        <div className="flex gap-2">
                            {["E5E0D8","FEEBF6","ECFAE5","F1F0E8"].map((colorCode)=>{
                                console.log(colorCode)
                                return <div key={colorCode} style={{backgroundColor: `#${colorCode}`}} className={`bg-[#${colorCode}] w-4 h-4 rounded-full ${data.color === colorCode ? 'colorRing' : ''}`} 
                                onClick={()=>setData((prev)=>({...prev, color: colorCode}))}></div>
                            })}
                        </div>
                    </div>
                </div>
                <hr className="text-gray-200" />
                <div className="flex gap-2 justify-center my-5">
                    <button className="py-2 px-8 bg-gray-200 rounded shadow cursor-pointer" onClick={() => {dispatch(openModal()); setData({ task: '', description: '', color: '' })}}>Cancel</button>
                    <button className="py-2 px-8 bg-red-600 rounded shadow cursor-pointer text-white" onClick={() => { dispatch(addnewlist(data)); setData({ task: '', description: '', color: '' }); dispatch(openModal()) }}>Submit</button>
                </div>
            </div>
        </div>
    )
}