import { useEffect, useRef, useState } from "react";

type ComputedProp =
  | "backgroundColor"
  | "color"
  | "width"
  | "height"
  | "borderRadius"
  | "fontSize"
  | "fontFamily"
  | "fontWeight"
  | "boxShadow";

function useComputed<T extends HTMLElement>(prop: ComputedProp) {
  const ref = useRef<T>(null);
  const [value, setValue] = useState("");
  useEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current)[prop]);
  }, [prop]);
  return [ref, value] as const;
}

export function ColorSwatch({ name }: { name: string }) {
  const [ref, value] = useComputed<HTMLDivElement>("backgroundColor");
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <div
        ref={ref}
        className="h-16 w-full rounded-[var(--radius-4)] border border-border-secondary-01"
        style={{ background: `var(--${name})` }}
      />
      <code className="text-xs text-text-primary truncate" title={`--${name}`}>
        --{name}
      </code>
      <code className="text-xs text-text-tertiary-01 truncate" title={value}>
        {value || "—"}
      </code>
    </div>
  );
}

export function ShadowSwatch({ name }: { name: string }) {
  const [ref, value] = useComputed<HTMLDivElement>("boxShadow");
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <div
        ref={ref}
        className="h-20 w-full rounded-[var(--radius-8)] bg-elevation-level-1 border border-border-tertiary-01"
        style={{ boxShadow: `var(--${name})` }}
      />
      <code className="text-xs text-text-primary truncate">--{name}</code>
      <code className="text-xs text-text-tertiary-01 break-all" title={value}>
        {value || "—"}
      </code>
    </div>
  );
}

export function SpacingBar({ name }: { name: string }) {
  const [ref, value] = useComputed<HTMLDivElement>("width");
  return (
    <div className="flex items-center gap-3">
      <code
        className="text-xs text-text-primary w-20 shrink-0 truncate"
        title={`--${name}`}
      >
        --{name}
      </code>
      <code className="text-xs text-text-tertiary-01 w-14 shrink-0">
        {value || "—"}
      </code>
      <div
        ref={ref}
        className="h-4 bg-fill-primary rounded-[var(--radius-2)]"
        style={{ width: `var(--${name})` }}
      />
    </div>
  );
}

export function RadiusBox({ name }: { name: string }) {
  const [ref, value] = useComputed<HTMLDivElement>("borderRadius");
  return (
    <div className="flex flex-col items-center gap-2 min-w-0">
      <div
        ref={ref}
        className="h-20 w-20 bg-fill-secondary-01 border border-border-secondary-01"
        style={{ borderRadius: `var(--${name})` }}
      />
      <code className="text-xs text-text-primary">--{name}</code>
      <code className="text-xs text-text-tertiary-01">{value || "—"}</code>
    </div>
  );
}

export function IconSizeBox({ name }: { name: string }) {
  const [ref, value] = useComputed<HTMLDivElement>("width");
  return (
    <div className="flex flex-col items-center gap-2 min-w-0">
      <div className="flex h-16 w-16 items-center justify-center">
        <div
          ref={ref}
          className="bg-fill-primary rounded-[var(--radius-2)]"
          style={{ width: `var(--${name})`, height: `var(--${name})` }}
        />
      </div>
      <code className="text-xs text-text-primary truncate">--{name}</code>
      <code className="text-xs text-text-tertiary-01">{value || "—"}</code>
    </div>
  );
}

export function TypeSample({
  name,
  label,
  weight,
}: {
  name: string;
  label?: string;
  weight?: string;
}) {
  const [ref, fontSize] = useComputed<HTMLSpanElement>("fontSize");
  return (
    <div className="flex items-baseline gap-4 border-b border-border-secondary-01 py-3">
      <code
        className="text-xs text-text-tertiary-01 w-fit shrink-0"
        title={`--${name}`}
      >
        --{name}
      </code>
      <code className="text-xs text-text-tertiary-01 w-14 shrink-0">
        {fontSize || "—"}
      </code>
      <span
        ref={ref}
        className="text-text-primary"
        style={{
          fontSize: `var(--${name})`,
          fontWeight: weight ? `var(--${weight})` : undefined,
          fontFamily: "var(--font-family-pretendard)",
        }}
      >
        {label ?? "The quick brown fox jumps · 다람쥐 헌 쳇바퀴에 타고파"}
      </span>
    </div>
  );
}
