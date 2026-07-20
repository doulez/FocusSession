import { useEffect, useRef, useState } from "react";
import { useAppSelector } from "../../app/hooks";
import { FilterButton } from "../../components/filterButton";
import { FormAddTask } from "../../components/formAddTask";
import { Task } from "../../components/task";
import { Toast } from "../../components/toast";
import { type TasksState } from "../../app/type";
import { useToast } from "../../hooks/useToast";

export const TaskList = () => {
  const tasks = useAppSelector(state => state.tasks.tasks)
  const prevTasksRef = useRef<TasksState[]>(tasks)

  const [filter, setFilter] = useState<string>('all')

  const {toast, showToast} = useToast()

  useEffect(() => {
    const prevTasks = prevTasksRef.current
        if (JSON.stringify(prevTasks) === JSON.stringify(tasks)) return;

        let message = '';

        if (tasks.length > prevTasks.length) {
            message = 'Задача создана!';
        } else if (tasks.length < prevTasks.length) {
            message = 'Задача удалена!';
        } else {
            const changedTask = tasks.find((t, i) => {
                const prev = prevTasks[i];
                return prev && (t.title !== prev.title || t.description !== prev.description || t.status !== prev.status);
            });

            if (changedTask) {
                const prevTask = prevTasks.find(t => t.id === changedTask.id);
                if (prevTask && (prevTask.title !== changedTask.title || prevTask.description !== changedTask.description)) {
                    message = `Задача обновлена`;
                }
            }
        }

        if (message) {
            showToast(message,1500 );
        }

        prevTasksRef.current = tasks;
    }, [tasks]);



  const filteredTask = () => {
    if(filter === 'all'){
      return tasks
    }else if(filter === 'active'){
      return tasks.filter(task => !task.status)
    }else if(filter === 'completed'){
      return tasks.filter(task => task.status)
    }
    return tasks
  }

    return (
        <div className='mt-10'>
          <h2 className='text-base text-[#0A0A0A] font-light'>Задачи</h2>
            <FormAddTask/>

          <div className='mt-6 flex gap-2'>
            <FilterButton active={filter === 'all'} handleClick={()=>setFilter('all')}>Все</FilterButton>
            <FilterButton active={filter === 'active'} handleClick={()=>setFilter('active')}>Активные</FilterButton>
            <FilterButton active={filter === 'completed'} handleClick={()=>setFilter('completed')}>Выполненные</FilterButton>
          </div>
          {
            filteredTask().length === 0
            ? <p className='pt-4 pb-10 text-center text-base text-[#6A7282]'>Нет задач</p>
            : <ul className='mt-6 px-4 pb-16 list-none space-y-2'>
            {filteredTask().map(task => (
              <Task task={task}/>
            ))}
          </ul>
          }
          
          {toast.status && <Toast message={toast.message}></Toast>}          
        </div>
  );
};