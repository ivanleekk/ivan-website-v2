import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import Script from 'next/script';
import { ContactProvider } from "@/components/contact";
import SiteHeader from "@/components/site-header";

const font = Schibsted_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Ivan Lee | Software engineer and photographer",
    description: "Photos and career of Ivan Lee, side by side.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${font.className}`}>
                <ContactProvider>
                    <SiteHeader />
                    <main>{children}</main>
                </ContactProvider>
                <Script id="clarity-script" strategy="afterInteractive">
                    {`(function(c,l,a,r,i,t,y){
                        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) };
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                    })(window, document, "clarity", "script", "wd0t3oiw2c");`}
                </Script>
            </body>
        </html>
    );
}
