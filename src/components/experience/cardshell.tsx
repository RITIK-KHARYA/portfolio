import { ReactNode } from "react";

export function CardShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        relative h-[420px] w-[300px] rounded-[34px] overflow-hidden
        shadow-[0_45px_90px_rgba(0,0,0,0.6)]
        ${className}
      `}
    >
      {/* Inner depth */}
      <div className="absolute inset-0 rounded-[34px] shadow-[inset_0_0_50px_rgba(0,0,0,0.35)]" />
      {children}
    </div>
  );
}
