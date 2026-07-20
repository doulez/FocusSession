import React, { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  completeSession,
  resetSession,
  tick,
} from "../../features/session/sessionSlice";
import { increaseCount, resetCount } from "../../features/tasks/tasksSlice";
import { addSession } from "../../features/statistics/statisticsSlice";
import type { Phase } from "../../app/type";

type TimerProviderProps = {
  children: React.ReactNode;
};

export const TimerProvider: React.FC<TimerProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();

  const task = useAppSelector((state) =>
    state.tasks.tasks.find((task) => task.currentSession),
  );

  const session = useAppSelector((state) => state.session);
  const seconds = session.remainingTime;
  const statusTimer = session.statusTimer;
  const currentPhase = session.currentPhase;

  const settings = useAppSelector((state) => state.settings);

  const currentTimeRef = useRef<number | null | undefined>(null);
  const timerId = useRef<number | null>(null);

  const displayTimeCurrent = () => {
    if (statusTimer === "running" || statusTimer === "paused") {
      if (currentPhase === "focus") {
        return settings.durationSession;
      }
      if (currentPhase === "shortBreak") {
        return settings.durationShortBreak;
      }
      if (currentPhase === "longBreak") {
        return settings.durationLongBreak;
      }
    }
    return;
  };

  const getDurationByPhase = (phase: Phase) => {
    if (phase === "focus") return settings.durationSession;
    if (phase === "shortBreak") return settings.durationShortBreak;
    if (phase === "longBreak") return settings.durationLongBreak;
    return settings.durationSession;
  };

  const resetTimerChangedSettings = () => {
    const currentDuration = getDurationByPhase(currentPhase);

    const isTimerActive = statusTimer === "running" || statusTimer === "paused";
    const isDuration =
      currentTimeRef.current !== undefined &&
      currentDuration !== currentTimeRef.current;

    if (!isTimerActive || !isDuration) {
      return;
    }

    if (timerId.current) {
      clearInterval(timerId.current);
      timerId.current = 0;
    }

    dispatch(
      resetSession({
        durationSession: currentDuration,
        phase: currentPhase,
        completedSession: session.completedSession,
      }),
    );
  };

  useEffect(() => {
    if (statusTimer === "running") {
      timerId.current = setInterval(() => {
        dispatch(tick());
      }, 1000);
    } else {
      if (timerId.current) {
        clearInterval(timerId.current);
        timerId.current = null;
      }
    }

    return () => {
      if (timerId.current) {
        clearInterval(timerId.current);
        timerId.current = null;
      }
    };
  }, [statusTimer, dispatch]);

  useEffect(() => {
    if (seconds === 0 && statusTimer == "completed") {
      if (timerId.current) {
        clearInterval(timerId.current);
        timerId.current = null;
      }

      dispatch(
        completeSession({
          numberSessionLongBreak: settings.numberSessionLongBreak,
          autoStartBreak: settings.autoStartBreak,
          autoStartSession: settings.autoStartSession,
          durationSession: settings.durationSession,
          durationShortBreak: settings.durationShortBreak,
          durationLongBreak: settings.durationLongBreak,
        }),
      );

      if (task && currentPhase === "focus") {
        dispatch(increaseCount(task.id));

        const now = new Date();
        dispatch(
          addSession({
            taskId: task?.id,
            taskTitle: task?.title,
            startTime:
              String(now.getHours()).padStart(2, "0") +
              ":" +
              String(now.getMinutes()).padStart(2, "0"),
            duration: settings.durationSession,
            date: now.toISOString().split("T")[0],
          }),
        );
      }
      console.log(currentPhase);
      if (
        (currentPhase === "longBreak" ||
          task?.countSession === settings.numberSessionLongBreak) &&
        task
      ) {
        dispatch(resetCount(task?.id));
      }
    }
  }, [seconds, dispatch, statusTimer, currentPhase, task]);

  useEffect(() => {
    resetTimerChangedSettings();
    currentTimeRef.current = displayTimeCurrent();
  }, [settings, currentPhase, statusTimer, dispatch]);

  return <>{children}</>;
};
