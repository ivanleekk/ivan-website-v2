'use client';
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ContactButton } from "@/components/contact";
import { projects, steps, type Step } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const LAST = steps.length - 1;
const SLIDE_MS = 750;
const clamp = (value: number) => Math.min(LAST, Math.max(0, value));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const KEYS: Record<string, number> = {
    ArrowDown: 1, ArrowRight: 1, PageDown: 1,
    ArrowUp: -1, ArrowLeft: -1, PageUp: -1,
};

const huge = "text-[clamp(58px,11vw,168px)] font-extrabold leading-[.9] tracking-[-.045em]";
const title = "text-[clamp(27px,4.6vw,68px)] font-extrabold leading-[1.04] tracking-[-.025em]";
const copy = "max-w-[32ch] text-[clamp(16px,1.6vw,21px)] leading-[1.4]";

function Panel({ step, onNext }: { step: Step; onNext: () => void }) {
    switch (step.kind) {
        case "intro":
            return (
                <>
                    <h1 className={huge}>Ivan Lee</h1>
                    <p className={copy}>Software engineer and photographer.</p>
                    <button type="button" onClick={onNext}
                        className="mt-1.5 min-h-11 self-start rounded-full bg-paper px-[18px] font-bold text-neutral-900 hover:bg-white">
                        Scroll
                    </button>
                </>
            );
        case "projects":
            return (
                <>
                    <h2 className={title}>Things I built</h2>
                    <ul>
                        {projects.slice(0, 3).map((project) => (
                            <li key={project.title}>
                                <a href={project.href} className="flex min-h-11 items-center text-[clamp(17px,1.7vw,22px)] font-bold leading-tight underline underline-offset-4">
                                    {project.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </>
            );
        case "career":
            return (
                <>
                    <div className={cn(huge, "mb-auto")}>{step.year}</div>
                    <h2 className={title}>{step.title}</h2>
                    <p className={copy}>{step.detail}</p>
                </>
            );
        case "contact":
            return (
                <>
                    <h2 className={title}>What should we make next?</h2>
                    <p className={copy}>A role, a project or a photo. I would like to hear about it.</p>
                    <ContactButton className="mt-1.5 self-start">Contact Ivan</ContactButton>
                </>
            );
    }
}

/** Photos on the left, career on the right. One scroll moves both, in opposite directions. */
export default function SplitView() {
    const root = useRef<HTMLDivElement>(null);
    const left = useRef<HTMLDivElement>(null);
    const right = useRef<HTMLDivElement>(null);
    // The step being shown or moved to. The ref mirrors it for event handlers.
    const [active, setActive] = useState(0);
    const target = useRef(0);
    // The position on screen, which is fractional during a slide.
    const position = useRef(0);
    const frame = useRef(0);

    const paint = useCallback((at: number) => {
        position.current = at;
        for (const [half, direction] of [[left.current, 1], [right.current, -1]] as const) {
            if (!half) continue;
            Array.from(half.children).forEach((child, i) => {
                const pane = child as HTMLElement;
                const offset = i - at;
                pane.style.visibility = Math.abs(offset) < 1 ? "visible" : "hidden";
                pane.style.transform = `translateY(${offset * direction * 100}%)`;
            });
        }
    }, []);

    const goTo = useCallback((step: number) => {
        const to = clamp(step);
        target.current = to;
        setActive(to);
        cancelAnimationFrame(frame.current);
        if (reducedMotion()) return paint(to);
        const from = position.current;
        const start = performance.now();
        const slide = (now: number) => {
            const t = Math.min(1, Math.max(0, (now - start) / SLIDE_MS));
            paint(from + (to - from) * (1 - Math.pow(1 - t, 4)));
            if (t < 1) frame.current = requestAnimationFrame(slide);
        };
        frame.current = requestAnimationFrame(slide);
    }, [paint]);

    useEffect(() => {
        const element = root.current;
        if (!element) return;

        // One step per wheel gesture: trackpads keep sending events long after the fingers lift.
        let lastEvent = -Infinity, lastStep = -Infinity, lastSize = 0;
        const onWheel = (e: WheelEvent) => {
            if (e.ctrlKey) return; // pinch zoom
            e.preventDefault();
            const delta = e.deltaY || e.deltaX;
            const size = Math.abs(delta);
            const now = performance.now();
            const newGesture = now - lastEvent > 160;
            const pushedAgain = now - lastStep > 900 && size > lastSize * 1.4 + 8;
            lastEvent = now;
            lastSize = size;
            if (!size || now - lastStep < 500 || !(newGesture || pushedAgain)) return;
            lastStep = now;
            goTo(target.current + Math.sign(delta));
        };

        // On touch, both halves follow the finger and then settle.
        let drag: { y: number; moving: boolean } | null = null;
        const onDown = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" && e.isPrimary) drag = { y: e.clientY, moving: false };
        };
        const onMove = (e: PointerEvent) => {
            if (!drag || !e.isPrimary) return;
            const distance = drag.y - e.clientY;
            if (!drag.moving && Math.abs(distance) > 8) {
                drag.moving = true;
                cancelAnimationFrame(frame.current);
                element.setPointerCapture(e.pointerId);
            }
            if (drag.moving && !reducedMotion()) {
                paint(clamp(target.current + Math.max(-1, Math.min(1, distance / element.clientHeight))));
            }
        };
        const onUp = (e: PointerEvent) => {
            if (!drag || !e.isPrimary) return;
            const distance = drag.y - e.clientY;
            if (drag.moving) goTo(target.current + (Math.abs(distance) > 40 ? Math.sign(distance) : 0));
            drag = null;
        };
        const onCancel = () => {
            if (drag?.moving) goTo(target.current);
            drag = null;
        };

        const onKey = (e: KeyboardEvent) => {
            const by = KEYS[e.key];
            if (!by || e.altKey || e.ctrlKey || e.metaKey || document.querySelector("dialog[open]")) return;
            e.preventDefault();
            goTo(target.current + by);
        };

        element.addEventListener("wheel", onWheel, { passive: false });
        element.addEventListener("pointerdown", onDown);
        element.addEventListener("pointermove", onMove);
        element.addEventListener("pointerup", onUp);
        element.addEventListener("pointercancel", onCancel);
        window.addEventListener("keydown", onKey);
        return () => {
            cancelAnimationFrame(frame.current);
            element.removeEventListener("wheel", onWheel);
            element.removeEventListener("pointerdown", onDown);
            element.removeEventListener("pointermove", onMove);
            element.removeEventListener("pointerup", onUp);
            element.removeEventListener("pointercancel", onCancel);
            window.removeEventListener("keydown", onKey);
        };
    }, [goTo, paint]);

    return (
        <div ref={root} className="fixed inset-0 grid touch-none select-none grid-cols-2 overflow-hidden">
            <div ref={left} className="relative overflow-hidden">
                {steps.map(({ photo }, i) => (
                    <figure key={i} className="absolute inset-0"
                        style={{ transform: `translateY(${i * 100}%)`, visibility: i ? "hidden" : "visible" }}>
                        <Image src={photo.src} alt={photo.caption} fill placeholder="blur" draggable={false}
                            // Cropped to the pane's height, so the drawn width depends on the photo's shape.
                            sizes={`max(50vw, ${Math.ceil((photo.src.width / photo.src.height) * 100)}vh)`}
                            loading={i <= active + 1 ? "eager" : "lazy"}
                            fetchPriority={i ? "auto" : "high"}
                            className="object-cover" style={{ objectPosition: photo.focus }} />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-black/70 px-[clamp(16px,4vw,56px)] pb-[26px] pt-[90px] text-[clamp(17px,1.7vw,24px)] font-bold leading-tight">
                            {photo.caption}
                        </figcaption>
                    </figure>
                ))}
            </div>
            <div ref={right} className="relative overflow-hidden">
                {steps.map((step, i) => (
                    <section key={i} inert={i !== active}
                        className="absolute inset-0 flex flex-col justify-end gap-2.5 px-[clamp(16px,4vw,56px)] pb-[26px] pt-20"
                        style={{
                            background: step.photo.colour, color: step.photo.ink,
                            transform: `translateY(${-i * 100}%)`, visibility: i ? "hidden" : "visible",
                        }}>
                        <Panel step={step} onNext={() => goTo(i + 1)} />
                    </section>
                ))}
            </div>
            <div aria-hidden className="pointer-events-none absolute right-1.5 top-1/2 grid -translate-y-1/2 gap-[7px]"
                style={{ color: steps[active].photo.ink }}>
                {steps.map((_, i) => (
                    <i key={i} className={cn("w-[5px] rounded-full bg-current transition-all duration-300", i === active ? "h-5" : "h-[5px] opacity-45")} />
                ))}
            </div>
        </div>
    );
}
