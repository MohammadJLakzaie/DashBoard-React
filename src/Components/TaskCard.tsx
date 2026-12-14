import type { KeyboardEvent } from "react";
import { useDraggable } from "@dnd-kit/react";
import type { TaskCardProps } from "../Types/Types";

export default function TaskCard({ Monotask, func }: TaskCardProps) {
  const { ref } = useDraggable({ id: Monotask.id });

  const open = () => func(Monotask);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  };

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={handleKeyDown}
    >
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5">
        <p className="text-sm font-medium text-slate-700 flex justify-center wrap-break-word">
          {Monotask.title}
        </p>
      </div>
    </div>
  );
}
