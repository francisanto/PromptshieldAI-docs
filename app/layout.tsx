import type { Metadata } from "next"
import type { ReactNode } from "react"

import {
    Geist,
    Geist_Mono,
    Newsreader,
} from "next/font/google"

import Sidebar from "../components/layout/sidebar"
import Navbar from "../components/layout/navbar"

import "./globals.css"

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist",
})

const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-geist-mono",
})

const newsreader = Newsreader({
    subsets: ["latin"],
    variable: "--font-newsreader",
})

export const metadata: Metadata = {
    title: "PromptShield AI — Documentation",
    description:
        "Engineering documentation, research and evaluation of PromptShield AI.",
}

export default function RootLayout({
    children,
}: {
    children: ReactNode
}) {
    return (
        <html lang="en">
            <body
                className={`${geist.variable} ${geistMono.variable} ${newsreader.variable} min-h-screen antialiased`}
            >
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
                >
                    Skip to main content
                </a>

                <Navbar />

                <div className="mx-auto flex max-w-[1440px] flex-col md:flex-row">
                    <Sidebar />

                    <main
                        id="main-content"
                        className="min-w-0 flex-1 px-6 py-10 sm:px-10 lg:px-14"
                    >
                        {children}
                    </main>
                </div>
            </body>
        </html>
    )
}
