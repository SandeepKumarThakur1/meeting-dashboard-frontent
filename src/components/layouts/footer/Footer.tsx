import Link from "next/link";
import React from "react";
import { FaHeart } from "react-icons/fa";

const Footer = () => {
    return (
        <>
            <footer className="py-4">
                <div className="w-full px-6 mx-auto">
                    <div className="flex flex-wrap items-center justify-center">
                        <div className="text-sm leading-normal text-center text-slate-500 lg:text-left">
                            <div className="flex justify-center items-center gap-1">
                                © 2025, made with{" "}
                                <FaHeart className="text-red-500" /> by
                            </div>
                            <Link
                                href="https://asvayuktech.com/"
                                className="font-semibold  text-slate-700"
                                target="_blank"
                            >
                                Asvayuk Technologies Team{" "}
                            </Link>
                            for a better web.
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
