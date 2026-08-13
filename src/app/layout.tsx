import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TodoProvider } from "@/context/TodoContext";
import TabNav from "@/components/TabNav";
import PwaRegister from "@/components/PwaRegister";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CaTo",
  description: "To-Do-Liste mit Kalender-Integration",
  manifest: "/ca-to/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "CaTo",
  },
  icons: {
    icon: "/ca-to/icons/icon-512.png",
    apple: "/ca-to/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#4338ca",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <TodoProvider>
          <PwaRegister />
          <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col pb-20">{children}</main>
          <TabNav />
        </TodoProvider>
      </body>
    </html>
  );
}
