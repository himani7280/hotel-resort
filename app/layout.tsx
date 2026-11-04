import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/Motion";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { fonts } from "@/data/data";
import { sharedContent as shared } from "@/data/data";

const googleFontsHref = `https://fonts.googleapis.com/css2?${fonts.googleFonts
  .map((font) => `family=${font.family.replace(/ /g, "+")}:wght@${font.weights.join(";")}`)
  .join("&")}&display=swap`;

const fontVars = {
  "--font-body": `"${fonts.body.family}", ${fonts.body.fallback}`,
  "--font-heading": `"${fonts.heading.family}", ${fonts.heading.fallback}`,
} as React.CSSProperties;


const bodyClass = [
  "flex min-h-full flex-col overflow-x-hidden bg-[#faf7f0] text-[15px] leading-[1.7] text-[#0a1c15]",
  "font-(family-name:--font-body) [text-rendering:optimizeLegibility] transition-colors duration-400",
  "selection:bg-[#c59b4b] selection:text-[#09251b]",
  "[&_:where(h1,h2,h3,h4,h5,h6)]:font-(family-name:--font-heading) [&_:where(h1,h2,h3,h4,h5,h6)]:tracking-[-0.015em]",
  "[&_:where(a,button,summary,[role=button])]:cursor-pointer",
  "[&_:focus-visible]:rounded-md [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-3 [&_:focus-visible]:outline-[#c59b4b]",
].join(" ");


export const metadata: Metadata = {
  title: { default: shared.site.titleDefault, template: shared.site.titleTemplate },
  description: shared.site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning style={fontVars} className="h-full scroll-smooth antialiased motion-reduce:scroll-auto">
      <head>
        <link rel="stylesheet" href={googleFontsHref} />
        <link rel="stylesheet" href={fonts.heading.cdnUrl} />
      </head>
      <body className={bodyClass}>
        <MotionProvider>
          <Preloader />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>

  );
}
