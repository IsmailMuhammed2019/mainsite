"use client";

import { ServiceDrawing } from "@/components/services/service-drawing";
import { WhenSeen } from "@/components/ui";
import { SERVICES } from "@/constants/services";
import { useTabs } from "@/hooks/use-tabs";
import { cn } from "@/utils/cn";

/** Pick a service and watch what it does. */
export function ServiceExplorer() {
  const { active, getTabProps, getPanelProps } = useTabs(SERVICES.length);
  const service = SERVICES[active];

  return (
    <div className="grid items-center gap-x-22 gap-y-9 tablet:grid-cols-2">
      <div
        role="tablist"
        aria-label="Our services"
        aria-orientation="vertical"
        className="border-t border-lilac-divider"
      >
        {SERVICES.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.id}
              {...getTabProps(index)}
              className="group relative block w-full border-b border-lilac-divider py-5 text-left"
            >
              <span
                className={cn(
                  "block font-wide text-name font-bold transition-colors",
                  isActive ? "text-ink" : "text-violet-border group-hover:text-ink",
                )}
              >
                {item.title}
              </span>
              <span
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-400",
                  isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <span className="overflow-hidden">
                  <span className="block pt-2">{item.summary}</span>
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-violet transition-[scale] duration-600",
                  !isActive && "scale-x-0",
                )}
              />
            </button>
          );
        })}
      </div>
      {SERVICES.map((item, index) => (
        <div key={item.id} {...getPanelProps(index)} hidden={index !== active} className="tablet:col-start-2">
          {service?.id === item.id && (
            <WhenSeen className="on-dark flex min-h-100 flex-col items-center justify-center gap-4 rounded-panel bg-ink bg-[radial-gradient(circle_at_70%_20%,var(--color-violet),transparent_65%)] p-7 text-white shadow-[0_40px_80px_-32px_rgb(36_18_79/0.55)] tablet:p-10">
              <ServiceDrawing id={item.id} />
            </WhenSeen>
          )}
        </div>
      ))}
    </div>
  );
}
