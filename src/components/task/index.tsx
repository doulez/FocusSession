import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  checkCurrent,
  deleteTask,
  toggleTask,
} from "../../features/tasks/tasksSlice";
import svgButton from "../../../public/svg/Button.svg";
import { Modal } from "../modal";
import { resetSession } from "../../features/session/sessionSlice";
import type { TasksState } from "../../app/type";
import { Button } from "../button";

type TaskProps = {
  task: TasksState;
};

export const Task: React.FC<TaskProps> = ({ task }) => {
  const settings = useAppSelector((state) => state.settings);
  const [modal, setModal] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  const handleTaskChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    dispatch(toggleTask(task.id));
  };

  const handleDeleteTask = () => {
    dispatch(deleteTask(task.id));
  };

  const handleAssignTask = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setModal(!modal);
  };

  const handleCurrent = (id: number) => {
    dispatch(checkCurrent(id));
    dispatch(
      resetSession({
        durationSession: settings.durationSession,
        phase: "focus",
        completedSession: task.countSession,
      }),
    );
  };

  return (
    <>
      <li
        key={task.id}
        className={`flex items-center w-full min-h-12.5 ${task?.currentSession ? "bg-[#EFF6FF]" : "bg-white"} rounded-xl px-4 py-3 hover:bg-[#EFF6FF] transition-colors gap-3`}
        onClick={() => handleCurrent(task.id)}
      >
        {task.status ? (
          <button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              dispatch(toggleTask(task.id));
            }}
            className="shrink-0"
          >
            <img src={svgButton} alt="" />
          </button>
        ) : (
          <input
            type="radio"
            className="w-4 h-4 accent-[#0A0A0A] cursor-pointer shrink-0"
            checked={task.status}
            onChange={handleTaskChange}
            onClick={(e) => e.stopPropagation()}
          />
        )}
        <div className="flex-1 min-w-0">
          <p
            className={`text-sm ${task.status ? "text-[#99A1AF]" : "text-[#0A0A0A]"}`}
          >
            {task.title}
          </p>
          {task.description && (
            <p className="text-sm text-[#6B7280] leading-tight">
              {task.description}
            </p>
          )}
          {task.currentSession && (
            <p className="text-sm text-[#6B7280] leading-tight">
              {task?.countSession} сессий
            </p>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <Button onClick={handleAssignTask}>
            <i className="fa-regular fa-file-lines text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"></i>
          </Button>
          <Button onClick={handleDeleteTask}>
            <i className="fa-solid fa-x text-gray-400 hover:text-red-500 cursor-pointer transition-colors"></i>
          </Button>
        </div>
      </li>
      {modal && <Modal setActive={setModal} task={task}></Modal>}
    </>
  );
};
