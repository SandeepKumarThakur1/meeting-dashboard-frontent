"use client";

import { CustomButtonProps } from "@/types/ButtonType";
import Link from "next/link";

export default function CustomButton({
    children,
    href,
    className = "",
    icon,
    type = "button",
    onClick,
}: CustomButtonProps) {
    const baseStyle =
        "inline-flex items-center gap-2 font-medium transition cursor-pointer";

    if (href) {
        return (
            <Link href={href} className={`${baseStyle} ${className}`}>
                {children}
                {icon && <span>{icon}</span>}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyle} ${className}`}
        >
            {icon && <span>{icon}</span>}
            {children}
        </button>
    );
}
