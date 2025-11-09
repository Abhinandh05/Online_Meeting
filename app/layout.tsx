import type { Metadata } from "next";
import {
    ClerkProvider,
    SignedIn,
    SignedOut,
    SignInButton,
    SignUpButton,
    UserButton,
} from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {Toaster} from "@/components/ui/sonner";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "StackUp Meeting",
    description: "Collaborate and code together in real time.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider
            appearance={{
                layout: {
                    logoImageUrl: '/icons/yoom-logo.svg',
                    socialButtonsVariant:"iconButton",

                },
                variables: {
                    colorText: "#fff",
                    colorPrimary: "#0E78F9",
                    colorBackground: "#1c1f2e",
                    colorInputBackground: '#252a41',
                    colorInputText: '#fff',
                },
                elements: {

                    card: "w-[420px] max-w-full",
                    headerTitle: "text-xl text-white",
                    logoBox: "flex justify-center mb-6",
                    logoImage: "w-24 h-24",
                },
            }}
        >

        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} bg-dark-2`}>
            <Toaster />
            {children}
            </body>
            </html>
        </ClerkProvider>
    );
}
