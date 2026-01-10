import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aaditya Jain | Full Stack Developer & System Builder",
  description: "Personal portfolio of Aaditya Jain, a Full Stack Developer & System Builder focused on building scalable web systems and real-world products.",
  keywords: ["Aaditya Jain", "Full Stack Developer", "System Builder", "Next.js", "React", "TypeScript", "Portfolio"],
  authors: [{ name: "Aaditya Jain" }],
  openGraph: {
    title: "Aaditya Jain | Full Stack Developer",
    description: "Building scalable web systems and real-world products",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaditya Jain | Full Stack Developer",
    description: "Building scalable web systems and real-world products",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
