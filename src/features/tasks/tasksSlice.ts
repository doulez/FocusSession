import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TasksState } from "../../app/type";

type InitialState = {
    tasks: TasksState[]
}

const initialState: InitialState = {
    tasks:[]
}

export const tasksSlice = createSlice({
    name:'tasks',
    initialState,
    reducers:{
        addTask: (state, action:PayloadAction<TasksState>) => {
            state.tasks.push(action.payload)
        },
        toggleTask:(state, action:PayloadAction<number>) => {
            const task = state.tasks.find(t => t.id === action.payload)
            if(task){
                task.status = !task.status
            }
        },
        deleteTask:(state, action:PayloadAction<number>) => {
            state.tasks = state.tasks.filter(t => t.id !== action.payload)
        },
        assignTask: (state, action:PayloadAction<Pick<TasksState, 'id' | 'title' | 'description'>>) => {
            const task = state.tasks.find(t => t.id === action.payload.id)
            if (task) {
                task.title = action.payload.title
                task.description = action.payload.description || ''
            }
        },
        checkCurrent: (state, action:PayloadAction<number>) => {
            state.tasks.forEach(task => {
                task.currentSession = task.id === action.payload
            })
        },
        increaseCount: (state, action:PayloadAction<number>) => {
            const task = state.tasks.find(t => t.id === action.payload)
            if(task){
                task.countSession += 1
            }
        },
        resetCount: (state, action:PayloadAction<number>) => {
            const task = state.tasks.find(t => t.id === action.payload)
            if(task){
                task.countSession = 0
            }
        }
    }
})

export const {
    addTask,
    toggleTask,
    deleteTask,
    assignTask,
    checkCurrent,
    increaseCount,
    resetCount
} = tasksSlice.actions

export default tasksSlice.reducer