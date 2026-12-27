'use client';
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const ContactContext = createContext<(subject?: string) => void>(() => {});

const pill = "inline-flex min-h-11 items-center justify-center rounded-full px-[18px] font-bold leading-tight";

/** Holds the one contact dialog that every contact button on the site opens. */
export function ContactProvider({ children }: { children: ReactNode }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [subject, setSubject] = useState<string>();
    const [copyLabel, setCopyLabel] = useState("Copy address");

    const open = useCallback((next?: string) => {
        setSubject(next);
        setCopyLabel("Copy address");
        dialog.current?.showModal();
    }, []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopyLabel("Copied");
        } catch {
            setCopyLabel("Select the address above");
        }
    };

    const dark = cn(pill, "bg-neutral-900 text-paper hover:bg-neutral-700");

    return (
        <ContactContext.Provider value={open}>
            {children}
            <dialog
                ref={dialog}
                aria-labelledby="contact-title"
                onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
                className="m-auto w-[min(500px,calc(100vw-24px))] rounded-[20px] bg-paper p-0 text-neutral-900 backdrop:bg-black/65"
            >
                <div className="relative p-6">
                    <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}
                        className={cn(dark, "absolute right-4 top-4 w-11 px-0")}>✕</button>
                    <h2 id="contact-title" className="pr-14 text-[32px] font-extrabold leading-none tracking-tight">Get in touch</h2>
                    <p className="mt-2">
                        {subject ? `Your email starts with the subject "${subject}".` : "Email is the quickest way to reach me."}
                    </p>
                    <p className="mb-3.5 mt-4 select-text text-[clamp(17px,5vw,22px)] font-bold [overflow-wrap:anywhere]">{EMAIL}</p>
                    <div className="flex flex-wrap gap-2.5">
                        <a className={dark} href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject ?? "Hello from your website")}`}>
                            Write an email
                        </a>
                        <button type="button" className={dark} onClick={copy}>{copyLabel}</button>
                    </div>
                    <div className="mt-3 flex gap-5 underline underline-offset-4">
                        <a className="flex min-h-11 items-center" href={LINKEDIN}>LinkedIn</a>
                        <a className="flex min-h-11 items-center" href={GITHUB}>GitHub</a>
                    </div>
                </div>
            </dialog>
        </ContactContext.Provider>
    );
}

type ContactButtonProps = { subject?: string; plain?: boolean; className?: string; children: ReactNode };

export function ContactButton({ subject, plain, className, children }: ContactButtonProps) {
    const open = useContext(ContactContext);
    return (
        <button type="button" onClick={() => open(subject)}
            className={cn(plain
                ? "min-h-11 text-neutral-300 underline underline-offset-4 hover:text-white"
                : [pill, "bg-paper text-neutral-900 hover:bg-white"], className)}>
            {children}
        </button>
    );
}
