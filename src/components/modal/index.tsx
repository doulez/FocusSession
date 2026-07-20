import React, { useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { assignTask } from "../../features/tasks/tasksSlice";
import type { TasksState } from "../../app/type";
import { Button } from "../button";

type ModalProps = {
  setActive: (value: boolean) => void;
  task: TasksState;
};

export const Modal: React.FC<ModalProps> = ({ setActive, task }) => {
  const [newTitle, setNewTitle] = useState<string>(task.title);
  const [newDescription, setNewDescription] = useState<string>(
    task.description ?? "",
  );

  const dispatch = useAppDispatch();

  const handleSave = (id: number) => {
    dispatch(assignTask({ id, title: newTitle, description: newDescription }));
    setActive(false);
  };
  return (
    <div className="fixed inset-0 bg-black/50" onClick={() => setActive(false)}>
      <div
        className="relative w-125 bg-white rounded-2xl border border-black/10 mx-auto mt-29.5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-6.25 px-6.25 pb-0">
          <h1 className="text-[18px] leading-4.5">Редактировать задачу</h1>
        </div>
        <div className="mt-4 px-6.25">
          <label className="text-sm leading-3.5 text-[#0A0A0A] font-semibold">
            Название
            <input
              id="title"
              type="text"
              className="w-full border-none rounded-lg bg-[#F3F3F5] py-2.5 pl-3 pr-0 outline-none text-[#0A0A0A] mt-2 mb-4 placeholder:text-sm placeholder:font-normal placeholder:text-[#717171]"
              placeholder="Моя задача"
              value={newTitle}
              onChange={(e) =>
                setNewTitle(e.target.value === "" ? newTitle : e.target.value)
              }
            />
          </label>
          <label className="text-sm leading-3.5 text-[#0A0A0A] font-semibold">
            Описание
            <input
              id="description"
              type="text"
              className="w-full border-none rounded-lg bg-[#F3F3F5] py-2 pl-3 pb-9 pr-0 outline-none text-[#0A0A0A] mt-2 mb-4 h-16 placeholder:text-sm placeholder:font-normal placeholder:text-[#717171]"
              placeholder="Добавьте описание задачи..."
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />
          </label>
        </div>
        <div className="mt-4 px-6.25 pb-6.25 flex justify-end items-center gap-2">
          <Button
            style="h-9 w-21.5 rounded-lg bg-white border border-black/10 text-[#0A0A0A] text-sm leading-5 outline-none hover:bg-gray-50 transition-colors"
            onClick={() => setActive(false)}
          >
            Отмена
          </Button>
          <Button
            style="h-9 w-21.5 rounded-lg bg-[#030213] border border-black/10 text-white text-sm leading-5 outline-none hover:bg-[#1a1a2e] transition-colors"
            onClick={() => handleSave(task.id)}
          >
            Сохранить
          </Button>
        </div>
        <Button
          style="absolute top-6.25 right-6.25 bg-transparent border-none outline-none hover:opacity-70 transition-opacity"
          onClick={() => setActive(false)}
        >
          ✕
        </Button>
      </div>
    </div>
  );
};
