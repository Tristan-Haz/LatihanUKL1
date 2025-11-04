"use client"
import ".././globals.css";
import Navbar from "@/components/navbar"

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <Navbar title={"Riwayat Kehadiran"}>
                    {children}
                </Navbar>
            </body>
        </html>
    );
}
