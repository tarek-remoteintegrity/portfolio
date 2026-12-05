import { cn } from "@/lib/utils";

/** Small mono label used above headings. */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h2" | "h3" | "span";
}) {
  return (
    <Tag
      className={cn(
        "font-mono text-[11px] font-medium tracking-[0.18em] text-subtle-foreground uppercase",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
