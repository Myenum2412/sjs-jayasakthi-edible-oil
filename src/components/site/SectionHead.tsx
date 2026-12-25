import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The repeated section scaffold: h2 first, optional lead and a right-hand action. */
export function SectionHead({
  title,
  lead,
  action,
  className,
  id,
}: {
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div>
        <h2 id={id} className="t-h2 max-w-[20ch]">
          {title}
        </h2>
        {lead ? <p className="t-lead mt-5">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
