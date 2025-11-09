"use client";
import React from "react";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const MobileNav = () => {
    const pathname = usePathname();

    return (
        <section className="w-full max-w-[264px]">
            <Sheet>
                <SheetTrigger asChild>
                    <Image
                        src="/icons/hamburger.svg"
                        alt="hamburgerMenu"
                        width={36}
                        height={36}
                        className="cursor-pointer sm:hidden"
                    />
                </SheetTrigger>

                <SheetContent side="left" className="border-none bg-dark-1">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 mb-8">
                        <Image
                            src="/icons/logo.svg"
                            alt="logo"
                            width={32}
                            height={32}
                            className="max-sm:size-10"
                        />
                        <p className="text-[22px] font-extrabold text-white">
                            STACKUP MEETING
                        </p>
                    </Link>

                    <div className="flex h-[calc(100vh-72px)] flex-col justify-between overflow-y-auto">
                        <section className="flex h-full flex-col gap-4 pt-4 text-white">
                            {sidebarLinks.map((link) => {
                                const isActive =
                                    link.route === "/"
                                        ? pathname === "/"
                                        : pathname.startsWith(link.route);

                                return (
                                    <SheetClose asChild key={link.label}>
                                        <Link
                                            href={link.route}
                                            className={cn(
                                                "flex items-center gap-4 rounded-xl px-4 py-3 text-gray-300 transition-all duration-200",
                                                {
                                                    "bg-blue-1 text-white shadow-md": isActive,
                                                    "hover:bg-dark-3 hover:text-white": !isActive,
                                                }
                                            )}
                                        >
                                            <Image
                                                src={link.imgURL}
                                                alt={link.label}
                                                height={22}
                                                width={22}
                                                className={cn("transition-all", {
                                                    "brightness-0 invert": isActive,
                                                })}
                                            />
                                            <p className="text-base font-medium">{link.label}</p>
                                        </Link>
                                    </SheetClose>
                                );
                            })}
                        </section>
                    </div>
                </SheetContent>
            </Sheet>
        </section>
    );
};

export default MobileNav;
