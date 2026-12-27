'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContactButton } from "@/components/contact";
import { cn } from "@/lib/utils";

const views = [
    { href: "/photos", label: "Photos" },
    { href: "/", label: "Both" },
    { href: "/career", label: "Career" },
];

export default function SiteHeader() {
    const path = usePathname();
    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-10 flex justify-between px-3.5 py-3">
            <nav aria-label="Main" className="pointer-events-auto flex rounded-full bg-night/85 p-[3px]">
                {views.map(({ href, label }) => (
                    <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
                        className={cn("flex min-h-11 items-center rounded-full px-[13px]",
                            path === href ? "bg-paper font-bold text-neutral-900" : "font-medium hover:bg-white/15")}>
                        {label}
                    </Link>
                ))}
            </nav>
            <ContactButton className="pointer-events-auto my-[3px]"
                subject={path === "/career" ? "About a role or project" : undefined}>
                Contact
            </ContactButton>
        </header>
    );
}
