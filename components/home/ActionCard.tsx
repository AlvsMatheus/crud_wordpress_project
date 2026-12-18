import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

interface ActionCardProps {
  title: string;
  description: string;
  action: string;
  href: string;
  icon: LucideIcon;
}

export default function ActionCard({
  title,
  description,
  action,
  href,
  icon: Icon,
}: ActionCardProps) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 flex-col items-start rounded-xl border border-workspace-border bg-workspace-surface p-5 transition-colors hover:border-workspace-primary/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-workspace-primary motion-reduce:transition-none sm:p-6 lg:p-7"
    >
      <span className="grid size-10 place-items-center rounded-lg bg-workspace-primary-subtle text-workspace-primary">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h2 className="mt-4 text-lg leading-snug font-semibold">{title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-workspace-muted">{description}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-workspace-primary">
        {action}
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
