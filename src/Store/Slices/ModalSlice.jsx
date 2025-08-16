import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value : false
}
const ModalSlice = createSlice({
    name: 'Modal',
    initialState,
    reducers:{
        openModal: (state) => {state.value = !state.value}
    }
})

export const {openModal} = ModalSlice.actions

export default ModalSlice.reducer