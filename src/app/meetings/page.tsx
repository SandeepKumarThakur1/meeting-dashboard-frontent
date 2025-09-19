"use client";
import React from "react";
import { FaPlus } from "react-icons/fa";
import Header from "@/components/layouts/header/Header";
import MeetingPage from "@/components/pages/meetings/MeetingPage";
import { useDispatch } from "react-redux";
import { toggleSidebar } from "@/redux/features/layoutSlice";

const Meetings = () => {
    const dispatch = useDispatch();

    return (
        <>
            <Header
                pageTitle="Meeting"
                breadcrumbs={[
                    { label: "Pages", href: "/" },
                    { label: "Meeting" },
                ]}
                action={{
                    label: "Schedule Meeting",
                    href: "/add-meeting",
                    icon: <FaPlus className="text-lg" />,
                }}
                onMenuClick={() => dispatch(toggleSidebar())} // Redux toggle
            />
            <MeetingPage />
        </>
    );
};

export default Meetings;
