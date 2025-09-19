"use client";

import React from "react";
import Sidebar from "../sidebar/Sidebar";
import Footer from "../footer/Footer";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { closeSidebar } from "@/redux/features/layoutSlice";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
    const sidebarOpen = useSelector(
        (state: RootState) => state.layout.sidebarOpen
    );
    const dispatch = useDispatch();

    const handleClose = () => {
        dispatch(closeSidebar());
    };

    return (
        <div className="main">
            <div className="absolute w-full min-h-85 bg-gradient-to-r to-blue-600 from-indigo-500"></div>

            <Sidebar open={sidebarOpen} onClose={handleClose} />

            <div className="relative h-full max-h-screen transition-all duration-200 ease-in-out xl:ml-68 rounded-xl">
                <div className="w-full px-0 md:px-6 py-6 mx-auto">
                    {children}
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default HomeLayout;
