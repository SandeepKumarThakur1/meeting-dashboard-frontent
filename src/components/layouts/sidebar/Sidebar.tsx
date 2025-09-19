"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiX, FiGrid, FiCalendar, FiCreditCard } from "react-icons/fi";

type SidebarItemProps = {
    href: string;
    label: string;
    icon: React.ReactNode;
    active?: boolean;
    onClick?: () => void;
};

const SidebarItem: React.FC<SidebarItemProps> = ({
    href,
    label,
    icon,
    active,
    onClick,
}) => (
    <li className="mt-0.5 w-full">
        <Link
            href={href}
            onClick={onClick}
            className={`flex items-center px-4 py-2.5 mx-2 text-sm font-medium rounded-lg transition-colors ${
                active
                    ? "bg-blue-500/10 text-slate-700 font-semibold"
                    : "text-slate-600 hover:bg-gray-100"
            }`}
        >
            <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg">
                {icon}
            </div>
            <span className="font-semibold">{label}</span>
        </Link>
    </li>
);

type SidebarProps = {
    open: boolean;
    onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
    const pathname = usePathname(); // dynamically get current path

    const navItems = [
        {
            href: "/",
            label: "Dashboard",
            icon: <FiGrid className="text-blue-500" size={18} />,
        },
        {
            href: "/meetings",
            label: "Meetings",
            icon: <FiCalendar className="text-orange-500" size={18} />,
        },
        {
            href: "/users",
            label: "All Users",
            icon: <FiCreditCard className="text-emerald-500" size={18} />,
        },
    ];

    return (
        <aside
            className={`fixed inset-y-0 block w-full max-w-64 p-0 overflow-y-auto transition-transform duration-200 ease-in-out bg-white shadow-xl z-[9] xl:ml-6 xl:left-0 ${
                open
                    ? "translate-x-0 my-0 rounded-0"
                    : "-translate-x-full xl:translate-x-0 my-4 rounded-2xl"
            }`}
        >
            <div className="relative h-19">
                <button
                    type="button"
                    className="absolute top-0 right-0 p-4 opacity-60 xl:hidden"
                    onClick={onClose}
                >
                    <FiX size={20} />
                    <span className="sr-only">Close</span>
                </button>

                <Link
                    href="/"
                    onClick={onClose}
                    className="block px-8 py-6 text-[18px] font-semibold text-slate-700"
                >
                    Meeting Dashboard
                </Link>
            </div>

            <hr className="mt-0 mb-4 border border-[#E8E8E8]" />

            <ul className="flex flex-col pl-0 mb-0">
                {navItems.map((item) => (
                    <SidebarItem
                        key={item.href}
                        {...item}
                        active={pathname === item.href} // active logic
                        onClick={onClose}
                    />
                ))}
            </ul>
        </aside>
    );
}
