import { useForm } from "react-hook-form";
import { useAppDispatch } from "../../app/hooks";
import { addTask } from "../../features/tasks/tasksSlice";
import type { TasksState } from "../../app/type";

type FormValue = {
  title: string;
  description: string;
};

export const FormAddTask = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm<FormValue>({
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const dispatch = useAppDispatch();

  const onSubmit = (data: FormValue) => {
    const newTask: TasksState = {
      id: Date.now(),
      title: data.title,
      description: data.description,
      status: false,
      currentSession: false,
      countSession: 0,
    };
    dispatch(addTask(newTask));
    reset();
  };
  return (
    <>
      <form
        className="flex justify-between items-center gap-2 w-full mt-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <input
          type="text"
          placeholder="Добавить новую задачу..."
          className="flex-1 bg-[#F3F3F5] rounded-lg p-3 border-none outline-none placeholder:text-[16px] placeholder:text-gray-400"
          {...register("title", {
            required: "Необходимо заполнить поле для добавления задачи",
            minLength: {
              value: 3,
              message: "Введите более 3 символов",
            },
          })}
        />
        <button
          type="submit"
          className="w-10 h-9 rounded-lg bg-[#030213] text-white border-none flex items-center justify-center hover:bg-[#1a1a2e] transition-colors text-xl font-medium"
        >
          +
        </button>
      </form>
      {errors.title?.message && <p>{errors.title.message}</p>}
    </>
  );
};
