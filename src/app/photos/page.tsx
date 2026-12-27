import type { Metadata } from "next";
import Image from "next/image";
import { ContactButton } from "@/components/contact";
import { photos } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
    title: "Photos | Ivan Lee",
    description: "Wildlife, mountains, streets and night skies, photographed by Ivan Lee.",
};

export default function PhotosPage() {
    return (
        <div className="mx-auto max-w-[1080px] px-4 pb-16 pt-24">
            <h1 className="mb-6 text-[clamp(38px,7vw,76px)] font-extrabold leading-none tracking-tight">Photos</h1>
            <div className="grid items-start gap-x-[18px] gap-y-8 sm:grid-cols-2">
                {Object.entries(photos).map(([key, { src, caption }], i) => {
                    const wide = key === "sungei" || key === "sky";
                    return (
                        <figure key={key} className={cn(wide && "sm:col-span-2")}>
                            <Image src={src} alt={caption} placeholder="blur" loading={i < 2 ? "eager" : "lazy"}
                                sizes={wide ? "(min-width: 1080px) 1048px, 100vw" : "(min-width: 1080px) 515px, (min-width: 640px) 50vw, 100vw"}
                                className="h-auto w-full" />
                            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 pt-1 font-bold">
                                {caption}
                                <ContactButton plain subject={`About your photo: ${caption}`} className="font-medium">Ask about this photo</ContactButton>
                            </figcaption>
                        </figure>
                    );
                })}
            </div>
        </div>
    );
}
