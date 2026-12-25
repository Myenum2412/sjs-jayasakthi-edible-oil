import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { label: string; href?: string };

/** The opening block of every inner page: breadcrumb, h1, lead, actions. */
export function PageHeader({
  crumbs,
  title,
  lead,
  children,
  aside,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="pb-14 pt-[calc(var(--nav-h)+48px)] md:pb-20 md:pt-[calc(var(--nav-h)+72px)]">
      <div
        className={
          aside ? "wrap grid items-end gap-10 lg:grid-cols-12" : "wrap"
        }
      >
        <div className={aside ? "lg:col-span-7" : undefined} data-enter>
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="t-display mt-6 max-w-[16ch]">{title}</h1>
          {lead ? <p className="t-lead mt-6">{lead}</p> : null}
          {children ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {children}
            </div>
          ) : null}
        </div>
        {aside ? <div className="lg:col-span-5">{aside}</div> : null}
      </div>
    </section>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1">
            {c.href ? (
              <Link href={c.href} className="link !font-medium">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.label}
              </span>
            )}
            {i < crumbs.length - 1 ? (
              <ChevronRight className="size-3.5" aria-hidden />
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
