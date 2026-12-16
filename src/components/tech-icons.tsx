import {
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const icons = [
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "var(--foreground)" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "PHP", Icon: SiPhp, color: "#777BB4" },
];

export function TechIcons({ label }: { label: string }) {
  return (
    <div className="mt-8">
      <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <ul className="mt-4 flex flex-wrap gap-3">
        {icons.map(({ name, Icon, color }) => {
          const id = `tech-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
          <li key={name} className="group relative">
            <span
              tabIndex={0}
              aria-describedby={id}
              className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors duration-200 group-hover:border-transparent group-focus-within:border-transparent"
              style={{ ["--tech" as string]: color }}
            >
              <Icon
                className="size-5 transition-colors duration-200 group-hover:text-(--tech) group-focus-within:text-(--tech)"
                aria-hidden="true"
              />
              <span className="sr-only">{name}</span>
            </span>
            <span
              id={id}
              role="tooltip"
              className="pointer-events-none absolute top-[calc(100%+0.45rem)] left-1/2 z-20 -translate-x-1/2 rounded-md border border-border bg-elevated px-2 py-1 font-mono text-[11px] whitespace-nowrap text-foreground opacity-0 shadow-[0_10px_30px_-16px_rgba(0,0,0,0.7)] transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
            >
              {name}
            </span>
          </li>
          );
        })}
      </ul>
    </div>
  );
}
