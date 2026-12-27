import type { Metadata } from "next";
import Image from "next/image";
import portrait from "../../../public/intro-profile.webp";
import { ContactButton } from "@/components/contact";
import { activities, competitions, education, projects, work, type Entry } from "@/lib/portfolio";

export const metadata: Metadata = {
    title: "Career | Ivan Lee",
    description: "Work experience, education, projects and activities of Ivan Lee, software engineer.",
};

function Section({ title, entries }: { title: string; entries: Entry[] }) {
    return (
        <section className="mt-10">
            <h2 className="mb-1 text-[22px] font-extrabold">{title}</h2>
            <ul>
                {entries.map(({ title, detail, when, href }) => (
                    <li key={title} className="grid gap-x-5 border-t border-white/20 py-3.5 sm:grid-cols-[minmax(0,1fr)_auto]">
                        <h3 className="text-[clamp(20px,2.6vw,28px)] font-bold leading-tight">
                            {href ? <a href={href} className="underline underline-offset-4">{title}</a> : title}
                        </h3>
                        {when && <span className="text-neutral-300">{when}</span>}
                        {detail && <p className="text-neutral-300 sm:col-span-full">{detail}</p>}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function CareerPage() {
    return (
        <div className="mx-auto max-w-[1080px] px-4 pb-16 pt-24">
            <h1 className="mb-6 text-[clamp(38px,7vw,76px)] font-extrabold leading-none tracking-tight">Career</h1>
            <div className="flex items-center gap-5">
                <Image src={portrait} alt="Ivan Lee" placeholder="blur" sizes="144px"
                    className="aspect-[4/5] w-28 shrink-0 object-cover object-[50%_70%] sm:w-36" />
                <p className="max-w-[46ch] text-[clamp(17px,2vw,21px)] leading-normal">
                    I’m a photographer, dancer and guitarist. Building new tools and applications is my passion, and I love to learn new things.
                </p>
            </div>
            <Section title="Work" entries={work} />
            <Section title="Education" entries={education} />
            <Section title="Projects" entries={projects} />
            <Section title="Activities" entries={activities} />
            <Section title="Competitions" entries={competitions} />
            <ContactButton subject="About a role or project" className="mt-9">Contact Ivan</ContactButton>
        </div>
    );
}
