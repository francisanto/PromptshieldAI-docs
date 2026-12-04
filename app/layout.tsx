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
                className={`
                    ${geist.variable}
                    ${geistMono.variable}
                    ${newsreader.variable}
                    antialiased
                `}
            >
                <Navbar />

                <div className="mx-auto flex max-w-[1600px]">

                    <Sidebar />

                    <main className="min-w-0 flex-1">
                        {children}
                    </main>

                </div>
            </body>
        </html>
    )
}