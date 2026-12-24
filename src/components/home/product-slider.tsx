"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { LiveRosette } from "@/components/patterns";
import { ButtonLink, ProductDot } from "@/components/ui";
import { PRODUCTS } from "@/constants/products";
import { useInView } from "@/hooks/use-in-view";
import { useTabs } from "@/hooks/use-tabs";
import { useAppStore } from "@/store";
import { cn } from "@/utils/cn";
import { PRODUCT_BANDS } from "@/utils/patterns";
import { ProductIcon } from "./product-icon";

const PATTERNS = PRODUCTS.map(({ id }) => PRODUCT_BANDS[id]);
/** With one product there is nothing to slide, so it is shown without controls. */
const IS_SLIDER = PRODUCTS.length > 1;
const SWIPE_DISTANCE = 48;
const CONTROL =
  "flex size-12 items-center justify-center rounded-full border-[1.5px] border-lilac-strong text-white transition-[scale,background-color,color] hover:bg-white hover:text-ink active:scale-95";

/**
 * Our products, one at a time. It moves on by itself until someone takes over,
 * and rests while the pointer is on it or it is off screen.
 */
export function ProductSlider() {
  const { active, move, getTabProps, getPanelProps } = useTabs(PRODUCTS.length);
  const [isPlaying, setIsPlaying] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number>(null);
  const isInView = useInView(root);
  const isMotionPaused = useAppStore((state) => state.isMotionPaused);
  const isRunning = isPlaying && isInView && !isMotionPaused;

  function step(direction: number) {
    setIsPlaying(false);
    move(direction);
  }

  function handlePointerUp(event: PointerEvent) {
    const distance = event.clientX - (swipeStart.current ?? event.clientX);
    swipeStart.current = null;
    if (IS_SLIDER && Math.abs(distance) > SWIPE_DISTANCE) step(distance < 0 ? 1 : -1);
  }

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription={IS_SLIDER ? "carousel" : undefined}
      aria-label="Our products"
      className="on-dark group/slider relative overflow-hidden rounded-panel bg-ink text-white shadow-[0_40px_80px_-32px_rgb(36_18_79/0.55)]"
    >
      {PRODUCTS.map((product, index) => (
        <div
          key={product.id}
          aria-hidden="true"
          className={cn("absolute inset-0 transition-opacity duration-1000", index !== active && "opacity-0")}
          style={{
            background: `radial-gradient(circle at 78% 40%, color-mix(in srgb, ${product.colorOnInk} 26%, transparent), transparent 58%)`,
          }}
        />
      ))}

      <div
        className="relative grid grid-cols-1 touch-pan-y tablet:min-h-130 tablet:grid-cols-2"
        onPointerDown={(event) => {
          swipeStart.current = event.clientX;
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <div className="relative h-75 tablet:order-last tablet:h-auto" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 size-74 -translate-1/2 tablet:left-[56%] tablet:size-[min(42vw,calc(var(--spacing)*128))]">
            <div className="size-full transition-colors duration-700" style={{ color: PRODUCTS[active]?.colorOnInk }}>
              <LiveRosette patterns={PATTERNS} active={active} lineWidth={1} className="size-full" />
            </div>
            <svg viewBox="-168 -168 336 336" className="absolute inset-0 size-full">
              {PRODUCTS.map((product, index) => (
                <g
                  key={product.id}
                  className={cn(
                    "transition-[opacity,scale] duration-500",
                    index === active ? "delay-200" : "scale-60 opacity-0",
                  )}
                >
                  <ProductIcon id={product.id} />
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 items-center px-6 pb-8 tablet:py-14 tablet:pr-0 tablet:pl-14">
          {PRODUCTS.map((product, index) => {
            const isActive = index === active;
            return (
              <div
                key={product.id}
                {...(IS_SLIDER ? getPanelProps(index) : undefined)}
                inert={!isActive}
                className={cn(
                  "col-start-1 row-start-1 flex flex-col items-start gap-5 transition-[opacity,translate] duration-600",
                  isActive ? "delay-150" : index < active ? "-translate-x-10 opacity-0" : "translate-x-10 opacity-0",
                )}
              >
                <p className="flex items-center gap-2.5 text-label font-semibold">
                  <ProductDot color={product.colorOnInk} />
                  {product.status}
                </p>
                <h3 className="font-wide text-closing font-bold">{product.name}</h3>
                <p className="max-w-[26em] text-body-large text-lilac-pale">{product.description}</p>
                {product.link && (
                  <ButtonLink variant="light" href={product.link.href} className="mt-2">
                    {product.link.label}
                  </ButtonLink>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {IS_SLIDER && (
        <div
          className="relative flex flex-wrap items-center gap-x-8 gap-y-5 px-6 pb-7 tablet:px-14 tablet:pb-10"
          onFocusCapture={(event) => {
            // Keyboard users take over as soon as they arrive; the play button is the exception.
            if (event.target.matches(":focus-visible") && !event.target.closest("[data-play]")) setIsPlaying(false);
          }}
        >
          <div
            role="tablist"
            aria-label="Choose a product"
            className="flex min-w-0 flex-[1_1_100%] gap-3 tablet:flex-1 tablet:gap-5"
          >
            {PRODUCTS.map((product, index) => {
              const isActive = index === active;
              const tab = getTabProps(index);
              return (
                <button
                  key={product.id}
                  {...tab}
                  onClick={() => {
                    setIsPlaying(false);
                    tab.onClick();
                  }}
                  className={cn(
                    "flex min-h-12 min-w-0 flex-1 flex-col justify-end gap-2.5 text-left text-label font-semibold transition-colors hover:text-white",
                    isActive ? "text-white" : "text-lilac-pale",
                  )}
                >
                  {product.name}
                  <span className="block h-0.75 w-full overflow-hidden rounded-full bg-violet-soft">
                    {isActive && (
                      <span
                        key={isPlaying ? "timed" : "still"}
                        className={cn(
                          "block size-full origin-left bg-white",
                          isPlaying && "animate-progress group-hover/slider:[animation-play-state:paused]!",
                        )}
                        style={isPlaying && !isRunning ? { animationPlayState: "paused" } : undefined}
                        onAnimationEnd={() => move(1)}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex gap-2.5">
            <button
              type="button"
              data-play
              aria-label={isPlaying ? "Stop the slides" : "Play the slides"}
              onClick={() => setIsPlaying(!isPlaying)}
              className={cn(CONTROL, "motion-reduce:hidden")}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor">
                <path d={isPlaying ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5l11 7-11 7z"} />
              </svg>
            </button>
            {[-1, 1].map((direction) => (
              <button
                key={direction}
                type="button"
                aria-label={direction < 0 ? "Previous product" : "Next product"}
                onClick={() => step(direction)}
                className={CONTROL}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className={cn("size-5", direction < 0 && "-scale-x-100")}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
