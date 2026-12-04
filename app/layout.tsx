import type { ReactNode } from 'react'
import "./globals.css"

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
            <body>{children}</body>
        </html>
    )
}
