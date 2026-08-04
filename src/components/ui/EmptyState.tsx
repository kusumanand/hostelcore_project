import { type ReactNode } from "react";

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="card p-8 flex flex-col items-center text-center gap-3">
      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-400">
        {icon}
      </div>
      <div>
        <p className="text-[14px] font-semibold text-slate-700 dark:text-slate-100">{title}</p>
        <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">{description}</p>
      </div>
      {action}
    </div>
  );
}
