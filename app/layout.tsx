import Translate from "./_components/translate";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NavBarPerso from "./navbar";
import Sidebar from "./_components/sidebar";
import CursorGlow from "./_components/cursor-glow";


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Facundo Furlan Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    
    <html lang="en" data-theme="dark" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.dataset.theme=t;document.documentElement.classList.toggle('dark',t==='dark');var l=localStorage.getItem('portfolio-language');document.documentElement.lang=l==='es'?'es':'en'}catch(e){}})();` }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased xl:flex`}
      >
        <a href="#main-content" className="skip-link"><Translate text={"Skip to content"} /></a>
        <CursorGlow />
        <NavBarPerso></NavBarPerso>
        <Sidebar />
        <main id="main-content" className="min-w-0 w-full xl:ml-[25%] xl:w-[75%]" tabIndex={-1}>{children}</main>
      </body>
    </html>
  );
}
