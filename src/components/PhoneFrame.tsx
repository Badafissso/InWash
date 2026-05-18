import { ReactNode } from "react";

/** Mobile-first container. On larger screens, frames the app like a phone. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="h-[100dvh] w-full bg-[oklch(0.16_0.05_260)] flex items-stretch md:items-center justify-center md:p-6 overflow-hidden">
      <div className="relative mx-auto w-full max-w-[440px] h-full md:h-[min(900px,calc(100dvh-3rem))] md:rounded-[44px] md:border-[10px] md:border-[oklch(0.10_0.04_260)] md:shadow-float overflow-hidden bg-background flex flex-col">
        <div className="flex-1 overflow-y-auto no-scrollbar overscroll-contain">
          {children}
        </div>
      </div>
    </div>
  );
}
