import type { ReactNode } from 'react'
import "./globals.css"
import Sidebar from '../components/layout/sidebar'
import Navbar from '../components/layout/navbar'


export const metadata = {
    title: 'PromptShield AI Documentation',
    description: 'Official technical documentation for PromptShield AI',
}

export default function RootLayout({
    children,
}: {
    children: ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <div className="flex min-h-screen">

                    <Sidebar />

                    <div className="flex-1 min-w-0">
                        <Navbar />
                        <main>{children}</main>
                    </div>

                </div>
            </body>
        </html>
    )
}