import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SettingsState } from "../../app/type";

const initialState: SettingsState = {
    durationSession:1500,
    durationShortBreak:300,
    durationLongBreak:900,
    numberSessionLongBreak:4,
    autoStartBreak:false,
    autoStartSession:false,
}

export const settingsSlice = createSlice({
    name:'settings',
    initialState,
    reducers:{
        setDurationSession: (state, action:PayloadAction<number>) => {
            state.durationSession = action.payload
        },
        setDurationShortBreak: (state, action:PayloadAction<number>) => {
            state.durationShortBreak = action.payload;
        },
        setDurationLongBreak: (state, action:PayloadAction<number>) => {
            state.durationLongBreak = action.payload;
        },
        setNumberSessionLongBreak: (state, action:PayloadAction<number>) => {
            state.numberSessionLongBreak = action.payload;
        },
        toggleAutoStartBreak: (state) => {
            state.autoStartBreak = !state.autoStartBreak;
        },
        toggleAutoStartSession: (state) => {
            state.autoStartSession = !state.autoStartSession;
        }
    }
})


export const {
    setDurationSession,
    setDurationShortBreak,
    setDurationLongBreak,
    setNumberSessionLongBreak,
    toggleAutoStartBreak,
    toggleAutoStartSession,
} = settingsSlice.actions;

export default settingsSlice.reducer;