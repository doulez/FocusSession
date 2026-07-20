import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Phase, SessionState, SettingsState } from "../../app/type";


const initialState: SessionState = {
  selectedTaskId: null,
  statusTimer: "idle",
  remainingTime: 1500,
  currentPhase: "focus",
  completedSession: 0,
};

export const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    startSession: (state, action:PayloadAction<{durationSession:number, taskId:number, phase:Phase}>) => {
      state.statusTimer = "running";
      state.remainingTime = action.payload.durationSession;
      state.selectedTaskId = action.payload.taskId;
      state.currentPhase = action.payload.phase;
    },

    pauseSession: (state) => {
      state.statusTimer = "paused";
    },

    resumeSession: (state) => {
      state.statusTimer = "running";
    },

    resetSession: (state, action:PayloadAction<{durationSession:number, phase:Phase, completedSession:number}>) => {
      state.statusTimer = "idle";
      state.remainingTime = action.payload.durationSession;
      state.currentPhase = action.payload.phase || "focus";
      state.completedSession = action.payload.completedSession ?? 0;
    },

    tick: (state) => {
      state.remainingTime -= 1;
      if (state.remainingTime === 0) {
        state.statusTimer = "completed";
      }
    },

    completeSession: (state, action:PayloadAction<SettingsState>) => {
      const {
        numberSessionLongBreak,
        autoStartBreak,
        autoStartSession,
        durationSession,
        durationShortBreak,
        durationLongBreak,
      } = action.payload;
      if (state.currentPhase === "focus") {
        state.completedSession += 1;

        if (state.completedSession >= numberSessionLongBreak) {
          state.currentPhase = "longBreak";
          state.completedSession = 0;
        } else {
          state.currentPhase = "shortBreak";
        }
      } else {
        state.currentPhase = "focus";
      }

      if (autoStartSession && state.currentPhase == "focus") {
        state.statusTimer = "running";
        state.remainingTime = durationSession;
      } else if (autoStartBreak && (state.currentPhase == "shortBreak" || state.currentPhase == 'longBreak')){
        state.statusTimer = "running";
        if (state.currentPhase == "shortBreak") {
          state.remainingTime = durationShortBreak;
        }
        if (state.currentPhase == "longBreak") {
          state.remainingTime = durationLongBreak;
        }
      } else {
        state.statusTimer = "idle";
      }
    },
  },
});

export const {
  startSession,
  pauseSession,
  resumeSession,
  resetSession,
  tick,
  completeSession,
} = sessionSlice.actions;

export default sessionSlice.reducer;
