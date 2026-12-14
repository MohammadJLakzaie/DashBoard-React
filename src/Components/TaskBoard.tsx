import { useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import type { DragEndEvent } from "@dnd-kit/dom";
import TaskColumn from "../Components/TaskColumn";
import TaskDetailsModal from "./TaskDetailsModal";
import type { columnType, TaskStatus, taskType } from "../Types/Types";
import { useLocalStorage } from "../Hooks/useLocalStorage";
import { generateId } from "../Utils/id";

const columns: columnType[] = [
  { name: "بک لاگ", status: "backlog" },
  { name: "در حال انجام", status: "inProgress" },
  { name: "درانتظار", status: "pending" },
  { name: "انجام شده", status: "Done" },
];

const defaultTasks: taskType[] = [
  { title: "task1", status: "backlog", id: generateId(), description: "this is task 1" },
  { title: "task2", status: "inProgress", id: generateId(), description: "this is task 2" },
  { title: "task3", status: "Done", id: generateId(), description: "this is task 3" },
  { title: "task4", status: "pending", id: generateId(), description: "this is task 4" },
  { title: "task7", status: "Done", id: generateId(), description: "this is task 7" },
  { title: "task9", status: "Done", id: generateId(), description: "this is task 9" },
];

export default function TaskBoard() {
  const [tasks, setTask] = useLocalStorage<taskType[]>("dashboard_tasks", defaultTasks);

  const [close, setClose] = useState(false);
  const [taskTitle, setTitle] = useState("");
  const [taskId, setTaskId] = useState("");
  const [descriptionTask, setDescription] = useState("");

  // Open the details modal for a task.
  const handleOpen = (task: taskType): void => {
    setClose(true);
    setTitle(task.title);
    setTaskId(task.id);
    setDescription(task.description);
  };

  const modalCloser = () => {
    setClose(false);
  };

  // Save the previous tasks and add another one.
  const addTask = (title: string, status: TaskStatus) => {
    setTask((previous) => [
      ...previous,
      { title, status, id: generateId(), description: "" },
    ]);
  };

  // Delete a task.
  const deleteTask = (id: string) => {
    setTask((previous) => previous.filter((task) => task.id !== id));
    setClose(false);
  };

  // Edit a task's description.
  const handleUpdateTask = (id: string, newDescription: string) => {
    setTask((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, description: newDescription } : task,
      ),
    );
    setClose(false);
  };

  // Drag & drop between columns.
  const handleDragEnd = (event: DragEndEvent) => {
    const { source, target } = event.operation;

    // Dropped outside of any column.
    if (!source || !target) {
      return;
    }

    const sourceId = String(source.id);
    const targetId = String(target.id);
    const draggedTask = tasks.find((task) => task.id === sourceId);

    if (!draggedTask) {
      return;
    }

    // Dropped back into its own column.
    if (draggedTask.status === targetId) {
      return;
    }

    setTask((previousTasks) =>
      previousTasks.map((task) =>
        task.id === sourceId
          ? { ...task, status: targetId as TaskStatus }
          : task,
      ),
    );
  };

  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <div className="overflow-x-auto p-4 h-[calc(100vh-3.5rem)]">
        {close && (
          <div className="flex justify-center z-10">
            <TaskDetailsModal
              key={taskId}
              funcClose={modalCloser}
              title={taskTitle}
              taskId={taskId}
              onDeleteTask={deleteTask}
              description={descriptionTask}
              setDescription={setDescription}
              editCard={handleUpdateTask}
            />
          </div>
        )}

        <div className="flex gap-4 min-w-275 justify-center h-full">
          {columns.map((column) => (
            <TaskColumn
              key={column.status}
              name={column.name}
              column={column.status}
              filteredTasks={tasks.filter((task) => task.status === column.status)}
              onAddTask={addTask}
              funcOpen={handleOpen}
            />
          ))}
        </div>
      </div>
    </DragDropProvider>
  );
}
