import { cn } from "@/lib/utils";

/** Dark stand-in for an image or video that has not been uploaded yet. */
export function MediaPlaceholder({
  title,
  note,
  className,
}: {
  title: string;
  note: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex size-full flex-col items-center justify-center gap-3 overflow-hidden bg-background p-4 text-center",
        className,
      )}
    >
      <div aria-hidden="true" className="site-grid absolute inset-0 opacity-70" />
      <p className="headline relative text-[clamp(1.25rem,3.5vw,2.5rem)] text-foreground/75">
        {title}
      </p>
      <p className="chain-label relative text-muted-foreground normal-case">{note}</p>
    </div>
  );
}
