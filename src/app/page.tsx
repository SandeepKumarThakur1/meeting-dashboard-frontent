"use client";

import Header from "@/components/layouts/header/Header";
import Dashboard from "@/components/pages/dashboard/Dashboard";
import { toggleSidebar } from "@/redux/features/layoutSlice";
import { FaPlus } from "react-icons/fa";
import { useDispatch } from "react-redux";

export default function DashboardPage() {
    const dispatch = useDispatch();

    return (
        <>
            <Header
                pageTitle="Dashboard"
                breadcrumbs={[
                    { label: "Pages", href: "/" },
                    { label: "Dashboard" },
                ]}
                action={{
                    label: "Schedule Meeting",
                    href: "/add-meeting",
                    icon: <FaPlus className="text-lg" />,
                }}
                onMenuClick={() => dispatch(toggleSidebar())} // toggle sidebar
            />
            <Dashboard />
        </>
    );
}
