//tasks
export type TasksState = {
    id: number;
    title:string;
    description?:string;
    status: boolean;
    currentSession:boolean;
    countSession:number;
}

//session
export type TimerStatus = "idle" | "running" | "paused" | "completed";
export type Phase = "focus" | "shortBreak" | "longBreak";

export type SessionState = {
  selectedTaskId: number | null;
  statusTimer: TimerStatus;
  remainingTime: number;
  currentPhase: Phase;
  completedSession: number;
};

//statistics
export type StatisticsState = {
    id: number;
    taskId:number;
    taskTitle:string;
    startTime:string;
    duration:number;
    date:string;
}

//settings
export type SettingsState = {
    durationSession:number;
    durationShortBreak:number;
    durationLongBreak:number;
    numberSessionLongBreak:number;
    autoStartBreak:boolean;
    autoStartSession:boolean;
}