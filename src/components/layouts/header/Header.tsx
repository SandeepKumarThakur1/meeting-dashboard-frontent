"use client";
import { toggleSidebar } from "@/redux/features/layoutSlice";
import Link from "next/link";
import { useDispatch } from "react-redux";

type HeaderProps = {
    pageTitle: string;
    breadcrumbs?: { label: string; href?: string }[];
    action?: { label: string; href: string; icon?: React.ReactNode };
    onMenuClick?: () => void;
};

const Header = ({ pageTitle, breadcrumbs = [], action }: HeaderProps) => {
    const dispatch = useDispatch();

    return (
        <nav className="relative flex items-center justify-between rounded-2xl px-4 pb-10 shadow-none transition-all duration-250 ease-in lg:flex-nowrap lg:justify-start">
            <div className="w-50">
                <ol className="flex flex-wrap pt-1 text-white/80">
                    {breadcrumbs.map((crumb, idx) => (
                        <li
                            key={idx}
                            className={`text-sm ${
                                idx > 0
                                    ? "pl-2 capitalize before:pr-2 before:content-['/']"
                                    : ""
                            }`}
                            aria-current={
                                idx === breadcrumbs.length - 1
                                    ? "page"
                                    : undefined
                            }
                        >
                            {crumb.href ? (
                                <Link
                                    className="md:text-[16px] text-[12px] text-nowrap"
                                    href={crumb.href}
                                >
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span className="md:text-[16px] text-[12px] text-nowrap">
                                    {crumb.label}
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
                <h6 className="mb-0 font-bold capitalize text-white md:text-[20px] text-[16px]">
                    {pageTitle}
                </h6>
            </div>

            <div className="flex items-center justify-end w-full">
                {action && (
                    <Link href={action.href}>
                        <button className="bg-gradient-to-r to-red-500 md:px-6 px-2 py-2.5 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 ring-2 ring-transparent from-orange-500 hover:to-pink-600 transition-all duration-300 flex justify-center items-center md:gap-2 gap-1.5 cursor-pointer">
                            <span className="text-[14px] md:text-[16px]">
                                {action.icon}
                            </span>
                            <span className="text-[14px] md:text-[16px]">
                                {action.label}
                            </span>
                        </button>
                    </Link>
                )}

                {/* Mobile Menu */}
                <ul className="mb-0 ml-4 flex items-center space-x-4 xl:hidden">
                    <li>
                        <button
                            className="text-white"
                            aria-label="Open menu"
                            onClick={() => dispatch(toggleSidebar())}
                        >
                            <div className="space-y-1">
                                <span className="block h-0.5 w-5 bg-white"></span>
                                <span className="block h-0.5 w-5 bg-white"></span>
                                <span className="block h-0.5 w-5 bg-white"></span>
                            </div>
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Header;
