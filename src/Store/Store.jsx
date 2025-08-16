import { configureStore } from "@reduxjs/toolkit";
import AddListReducer from './Slices/AddListSlice'
import ModalReducer from './Slices/ModalSlice'
import ToggleReducer from './Slices/ToggleSlice'
export const store = configureStore({
    reducer: {
       addList: AddListReducer,
       modal: ModalReducer,
       toggle: ToggleReducer
    },
})