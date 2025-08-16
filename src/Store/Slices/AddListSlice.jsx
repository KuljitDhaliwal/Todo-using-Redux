    import { createSlice } from "@reduxjs/toolkit";
    import { v4 as uuidv4 } from 'uuid';
    const initialState = {
        list: [],
        completed: []
    }

    const AddListSlice = createSlice({
        name: 'AddList',
        initialState,
        reducers: {
            addnewlist: (state, action) => {state.list.push({id: uuidv4(), task: action.payload.task, description: action.payload.description, color: action.payload.color})},
            deleteList: (state,action)=> {state.list = state.list.filter(item => item.id !== action.payload)},
            completedList: (state, action)=> {
                const item = state.list.find((item)=>item.id === action.payload.id)
                if(item){
                    state.completed.push({...item, checked: true}), 
                    state.list = state.list.filter((item)=>item.id !== action.payload.id)}
                },
            clearCompletedList: (state)=> {state.completed = []}
        }
    })

    export const {addnewlist, deleteList, completedList, clearCompletedList} = AddListSlice.actions
    export default AddListSlice.reducer