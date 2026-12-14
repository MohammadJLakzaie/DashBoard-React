import { useState } from "react";
import { useDroppable } from "@dnd-kit/react";
import TaskCard from "./TaskCard";
import Buttons from "./buttons.tsx";
import type { taskColumnProps, taskType } from "../Types/Types";

export default function TaskColumn({
  name,
  column,
  filteredTasks,
  onAddTask,
  funcOpen,
}: taskColumnProps) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");

  const toggleOpen = () => {
    setOpen((previous) => !previous);
  };

  const write = (): void => {
    if (note.trim() === "") return; // Prevent empty tasks.
    onAddTask(note, column);
    setNote("");
    setOpen(false);
  };

  const { ref, isDropTarget } = useDroppable({ id: column });

  return (
    <section
      ref={ref}
      className="flex flex-col w-65 bg-slate-100 rounded-xl border border-slate-200 h-full max-h-[80vh] overflow-y-auto"
      style={{
        backgroundColor: isDropTarget ? "#e0f0ff" : undefined,
        border: isDropTarget ? "2px dashed #4a90d9" : undefined,
        transition: "all 0.2s ease",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-center p-4 border-b border-slate-200">
        <span className="font-semibold text-slate-800">{name}</span>
      </div>

      {/* Cards Container */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {filteredTasks.map((task: taskType) => (
          <TaskCard key={task.id} Monotask={task} func={funcOpen} />
        ))}
      </div>

      {/* Footer */}
      {!open && (
        <div className="p-3 border-t border-slate-200">
          <Buttons
            name="+ افزودن کارت"
            onClick={toggleOpen}
            width="w-full"
            color="rounded-lg border border-dashed border-slate-300 py-2 text-sm text-slate-600 hover:bg-slate-200 transition"
          />
        </div>
      )}
      {open && (
        <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm space-y-3">
          <input
            type="text"
            placeholder="Enter a title or paste a link"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />

          <div className="flex flex-row gap-2">
            <Buttons
              name="تایید"
              width="w-full"
              color="bg-indigo-600 text-white hover:bg-indigo-700"
              onClick={write}
            />
            <Buttons
              name="لغو"
              width="w-full"
              color="bg-orange-600 text-white hover:bg-orange-700"
              onClick={toggleOpen}
            />
          </div>
        </div>
      )}
    </section>
  );
}
