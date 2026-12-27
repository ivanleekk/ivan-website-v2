import type { StaticImageData } from "next/image";
import cook from "../../public/mount-cook.webp";
import crab from "../../public/crab.jpeg";
import peacock from "../../public/peacock.jpeg";
import seals from "../../public/seals.webp";
import sky from "../../public/astro-bg.webp";
import sungei from "../../public/sungei-buloh.webp";
import yaowarat from "../../public/yaowarat.webp";

export const EMAIL = "ivanleekaikiat@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/ivanleekaikiat/";
export const GITHUB = "https://github.com/ivanleekk";

export type Photo = {
    src: StaticImageData;
    caption: string;
    /** Which part of the photo stays visible when it is cropped to half the screen. */
    focus: string;
    /** Flat colour taken from the photo, and a text colour that reads on it. */
    colour: string;
    ink: string;
};

export const photos = {
    seals: { src: seals, caption: "Seals, New Zealand", focus: "54% 60%", colour: "#46558f", ink: "#ffffff" },
    cook: { src: cook, caption: "Mount Cook, New Zealand", focus: "48% 50%", colour: "#2b2f33", ink: "#ffffff" },
    yaowarat: { src: yaowarat, caption: "Yaowarat, Bangkok", focus: "66% 50%", colour: "#f4bd1a", ink: "#1b1500" },
    crab: { src: crab, caption: "Hermit crab, Phuket", focus: "43% 50%", colour: "#a5481f", ink: "#ffffff" },
    peacock: { src: peacock, caption: "Peacock, Sentosa", focus: "52% 50%", colour: "#04594f", ink: "#ffffff" },
    sungei: { src: sungei, caption: "Sungei Buloh, Singapore", focus: "52% 50%", colour: "#f7c793", ink: "#2a1608" },
    sky: { src: sky, caption: "Southern Cross", focus: "40% 50%", colour: "#0b0f12", ink: "#ffffff" },
} satisfies Record<string, Photo>;

export type Entry = { title: string; detail?: string; when?: string; href?: string };

export const work: Entry[] = [
    { title: "DSTA", detail: "Software Engineering Intern", when: "Jul 2025 to Dec 2025" },
    { title: "KPMG", detail: "Forensic Data Analyst Intern", when: "May 2024 to Aug 2024" },
    { title: "Invigilo AI", detail: "Software Engineer Intern", when: "May 2023 to Aug 2023" },
    { title: "PSA Corporation", detail: "Engineering Intern", when: "Nov 2021 to May 2022" },
    { title: "Singapore Armed Forces", detail: "Platoon Sergeant", when: "Jan 2020 to Nov 2021" },
    { title: "SLA", detail: "Geospatial Intern", when: "Nov 2018 to Dec 2018" },
];

export const education: Entry[] = [
    {
        title: "National University of Singapore",
        detail: "Double degree: Computer Science (AI) and Business Administration (Finance)",
        when: "Aug 2022 to Jul 2026",
    },
];

export const projects: Entry[] = [
    { title: "Finance Tracker", detail: "Portfolio and bank account tracker", href: "https://finance.ivanleekaikiat.com" },
    { title: "Cashshare", detail: "Telegram bot for splitting bills with friends", href: `${GITHUB}/cashshare-telegram` },
    { title: "Pose Estimation", detail: "Spacecraft pose estimation", href: `${GITHUB}/spacecraft-pose-estimation-runtime` },
    { title: "Breakdown Analysis", detail: "Freeform text analysis", href: `${GITHUB}/Breakdown-Analysis-Clean` },
    { title: "BeatIt", detail: "NUS Orbital project", href: `${GITHUB}/BeatIt` },
    { title: "Seedlink", detail: "hacksingapore24 submission", href: `${GITHUB}/seedlink` },
];

export const activities: Entry[] = [
    { title: "NUS Dance Ensemble", detail: "Productions Head / Member", when: "Aug 2022 to Apr 2026" },
    { title: "Tembusu College Astronomy Club", detail: "Club Head", when: "Jan 2023 to Apr 2024" },
    { title: "Various Bands", detail: "Guitarist/Bassist", when: "Jan 2024 to Aug 2024" },
];

export const competitions: Entry[] = [
    { title: "NES GroundZero 2024", detail: "Start-up pitching competition", when: "Finalist (Top 3 in category)" },
    { title: "Deep Learning Week 2026", detail: "Open-ended competition, created a computer vision based crowd management system" },
    { title: "hacksingapore24", detail: "24-hour hackathon to create a solution for encouraging volunteering" },
    { title: "GIC #CodeToImpact 2024", detail: "24-hour hackathon to create a full stack trading and risk management application" },
    { title: "L'Oreal Brandstorm 2023", detail: "International innovation challenge to reinvent their products" },
];

/** Each step of the home page pairs one photo with one career panel. */
export type Step = { photo: Photo } & (
    | { kind: "intro" | "projects" | "contact" }
    | { kind: "career"; year: number; title: string; detail: string }
);

const job = ({ title, detail = "" }: Entry, year: number) => ({ kind: "career" as const, year, title, detail });

export const steps: Step[] = [
    { photo: photos.seals, kind: "intro" },
    { photo: photos.cook, kind: "projects" },
    { photo: photos.yaowarat, ...job(work[0], 2025) },
    { photo: photos.crab, ...job(work[1], 2024) },
    { photo: photos.peacock, ...job(work[2], 2023) },
    {
        photo: photos.sungei,
        kind: "career",
        year: 2022,
        title: "NUS",
        detail: "Double degree in Computer Science (AI) and Business (Finance)",
    },
    {
        photo: photos.sky,
        kind: "career",
        year: 2018,
        title: "Before university",
        detail: "PSA Corporation, Singapore Armed Forces and SLA",
    },
    { photo: photos.seals, kind: "contact" },
];
