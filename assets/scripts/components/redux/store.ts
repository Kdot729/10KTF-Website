import { Provider, useSelector, useDispatch} from 'react-redux'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { configureStore } from '@reduxjs/toolkit'
import Class_Reducer from "./reducer"


export default configureStore({ reducer: Class_Reducer })