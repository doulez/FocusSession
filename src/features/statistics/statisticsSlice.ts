import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { StatisticsState } from "../../app/type";


type InitialState = {
    statistics: StatisticsState[]
}

const initialState: InitialState = {
    statistics:[]
}


export const statisticsSlice = createSlice({
    name:'statistics',
    initialState,
    reducers:{
        addSession: (state, action:PayloadAction<Omit<StatisticsState, 'id'>>) => {
            state.statistics.push({
                ...action.payload,
                id: Date.now(),
            });
        },
        clearSession: (state) => {
            state.statistics = [];
        },
    }
});

export const {
    addSession,
    clearSession
} = statisticsSlice.actions

export default statisticsSlice.reducer