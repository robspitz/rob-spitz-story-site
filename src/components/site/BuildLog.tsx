type Step = { step: string; title: string; copy: string };

/** Horizontal step timeline with monospace step numbers. */
export function BuildLog({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
      {steps.map((s, i) => (
        <li key={s.step}>
          <div aria-hidden="true" className="flex h-4 items-center gap-2">
            <span className="size-2 shrink-0 rotate-45 bg-primary" />
            <span className="h-px flex-1 bg-border" />
            {i < steps.length - 1 && <span className="chain-label text-muted-foreground">→</span>}
          </div>
          <p className="chain-label mt-4 text-primary">{s.step}</p>
          <h4 className="headline mt-1 text-xl text-foreground">{s.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
        </li>
      ))}
    </ol>
  );
}
