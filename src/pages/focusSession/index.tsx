import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { useEffect, useRef } from "react";
import {
  pauseSession,
  resetSession,
  resumeSession,
  startSession,
} from "../../features/session/sessionSlice";
import { Toast } from "../../components/toast";
import type { Phase } from "../../app/type";
import { Button } from "../../components/button";
import { useToast } from "../../hooks/useToast";

export const FocusSession = () => {
  const task = useAppSelector((state) =>
    state.tasks.tasks.find((task) => task.currentSession),
  );

  const session = useAppSelector((state) => state.session);
  const seconds = session.remainingTime;
  const statusTimer = session.statusTimer;
  const currentPhase = session.currentPhase;

  const settings = useAppSelector((state) => state.settings);

  const {toast, showToast} = useToast()

  const displayTime = () => {
    if (statusTimer === "idle" || statusTimer === "completed") {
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
    return seconds;
  };

  const currentPhaseTitle = () => {
    if (currentPhase === "focus") {
      return "Фокус-сессия";
    }
    if (currentPhase === "shortBreak") {
      return "Короткий перерыв";
    }
    if (currentPhase === "longBreak") {
      return "Длинный перерыв";
    }

    return "Фокус-сессия";
  };

  const getDurationByPhase = (phase:Phase) => {
    if (phase === "focus") return settings.durationSession;
    if (phase === "shortBreak") return settings.durationShortBreak;
    if (phase === "longBreak") return settings.durationLongBreak;
    return settings.durationSession;
  };

  const minuteString = String(Math.floor(displayTime() / 60)).padStart(2, "0");
  const secondString = String(Math.floor(displayTime() % 60)).padStart(2, "0");

  const timerId = useRef<number | null>(null);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!task && (statusTimer === "running" || statusTimer === "paused")) {
      if (timerId.current) {
        clearInterval(timerId.current);
        timerId.current = 0;
      }
      dispatch(resetSession({ durationSession: settings.durationSession, phase:currentPhase, completedSession:session.completedSession }));
    }
  }, [task, statusTimer, dispatch]);

  useEffect(() => {
    if (toast.status) {
      setTimeout(() => {
        navigate("/");
      }, 1500);
    }
  }, [toast.status]);

  const handleStartTimer = () => {
    if (!task) {
      showToast("Выберите задачу",1500)
    }

    if (statusTimer === "idle" && task) {
      const duration = getDurationByPhase(currentPhase);
      dispatch(
        startSession({
          durationSession: duration,
          taskId: task?.id,
          phase: currentPhase,
        }),
      );
    }

    if (statusTimer === "paused") {
      dispatch(resumeSession());
    }
  };

  const handlePauseTimer = () => {
    dispatch(pauseSession());
  };

  const handleResetTimer = () => {
    dispatch(
      resetSession({
        durationSession: settings.durationSession,
        phase:currentPhase,
        completedSession:session.completedSession
      }),
    );
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center mt-10">
        
        {!task ? (
          <>
            <h2 className="text-xl leading-7.5 text-[#0A0A0A">
              Фокус-сессии
            </h2>
            <Button 
                style={"mt-2 text-base leading-6 text-[#101828]"}
                onClick={() => navigate("/")}
                >
              Выберите задачу
            </Button>
          </>
        ) : (
          <>
            <h2 className="text-xl leading-7.5 text-[#0A0A0A]">
              {currentPhaseTitle()}
            </h2>
            <p className="mt-2 text-base leading-6 text-[#101828]">
              {task.title}
            </p>
            <p className="mt-2 text-base leading-6 text-[#6A7282]">
              {task.description}
            </p>
          </>
        )}

        <span className="mt-8 text-[96px] leading-24 text-[#0A0A0A] font-medium">
          {minuteString}:{secondString}
        </span>

        <div className="mt-8 flex gap-2">
          {statusTimer === "running" ? (
            <Button 
                style={"flex items-center gap-4 px-4 py-3 bg-[#030213] text-white rounded-lg text-sm leading-5 border-none outline-none hover:bg-[#1a1a2e] transition-colors"}
                onClick={handlePauseTimer}
                >
              <i className="fa-solid fa-pause w-2.5 h-3.25"></i> Пауза
            </Button>
          ) : (
            <Button 
                style={"flex items-center gap-4 px-4 py-3 bg-[#030213] text-white rounded-lg text-sm leading-5 border-none outline-none hover:bg-[#1a1a2e] transition-colors"}
                onClick={handleStartTimer}
                >
              <i className="fa-solid fa-play"></i> Старт
            </Button>
          )}
          <Button
                style={"rounded-lg px-4 py-2.75 bg-white border border-black/10 outline-none hover:bg-gray-50 transition-colors"}
                onClick={handleResetTimer}
                >
              <i className="fa-solid fa-arrow-rotate-left"></i>
          </Button>
        </div>

        <p className="my-8 text-base leading-6 text-[#6A7282]">
          Сессий завершено: {task?.countSession ?? 0}
        </p>

      </div>

      {toast.status && <Toast message={toast.message}></Toast>}
    </>
  );
};