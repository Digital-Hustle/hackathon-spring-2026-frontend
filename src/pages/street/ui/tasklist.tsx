import { useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const TaskList = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Сделать лабораторную работу", completed: false },
    { id: 2, title: "Проверить код", completed: false },
    { id: 3, title: "Подготовиться к защите", completed: true },
    { id: 4, title: "Отправить проект преподавателю", completed: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div className="mx-auto mt-14 max-w-3xl">
      <h2 className="mb-6 text-center text-3xl font-bold text-slate-800">Список задач</h2>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-center justify-between rounded-xl border p-4 shadow-sm transition ${
              task.completed
                ? "border-emerald-300 bg-emerald-100"
                : "border-slate-300 bg-white"
            }`}
          >
            <span
              className={`text-lg ${
                task.completed ? "text-slate-500 line-through" : "text-slate-800"
              }`}
            >
              {task.title}
            </span>

            <button
              onClick={() => toggleTask(task.id)}
              className={`rounded-lg px-4 py-2 text-white transition ${
                task.completed
                  ? "bg-slate-500 hover:bg-slate-600"
                  : "bg-emerald-700 hover:bg-emerald-800"
              }`}
            >
              {task.completed ? "Отменить" : "Выполнено"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
