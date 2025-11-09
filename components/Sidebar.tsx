"use client";
import React from "react";
import { sidebarLinks } from "@/constants";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <section className="sticky left-0 top-0 flex h-screen w-fit flex-col justify-between bg-dark-1 p-6 pt-28 text-white max-sm:hidden lg:w-[262px]">
            <div className="flex flex-1 flex-col gap-2">
                {sidebarLinks.map((link) => {
                    const isActive =
                        link.route === "/"
                            ? pathname === "/"
                            : pathname.startsWith(link.route);

                    return (
                        <Link
                            href={link.route}
                            key={link.label}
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
                            <p className="text-base font-medium max-lg:hidden">
                                {link.label}
                            </p>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
};

export default Sidebar;
