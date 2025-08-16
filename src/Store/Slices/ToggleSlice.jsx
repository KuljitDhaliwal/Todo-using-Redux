import { createSlice } from "@reduxjs/toolkit"

const ToggleSlice = createSlice({
    name: 'Toggle',
    initialState: {
        value: false
    },
    reducers:{
        toggle: (state, action) => {state.value = action.payload}
    }

})

export const {toggle} = ToggleSlice.actions
export default ToggleSlice.reducer