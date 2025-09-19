"use client";
import Header from "@/components/layouts/header/Header";
import AddMeeting from "@/components/pages/meetings/AddMeeting";
import { toggleSidebar } from "@/redux/features/layoutSlice";
import React from "react";
import { FaPlus } from "react-icons/fa";
import { useDispatch } from "react-redux";

const AddMeetingPage = () => {
    const dispatch = useDispatch();

    return (
        <>
            <Header
                pageTitle="Add Meetings"
                breadcrumbs={[
                    { label: "Pages", href: "/" },
                    { label: "Add Meetings" },
                ]}
                action={{
                    label: "Meeting list",
                    href: "/meetings",
                    icon: <FaPlus className="text-lg" />,
                }}
                onMenuClick={() => dispatch(toggleSidebar())} // Redux toggle
            />
            <AddMeeting />
        </>
    );
};

export default AddMeetingPage;
