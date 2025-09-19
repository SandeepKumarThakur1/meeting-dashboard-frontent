"use client";
import Header from "@/components/layouts/header/Header";
import EditUserPage from "@/components/pages/users/EditUserPage";
import { toggleSidebar } from "@/redux/features/layoutSlice";
import React from "react";
import { BiHome } from "react-icons/bi";
import { useDispatch } from "react-redux";

const EditUser = () => {
    const dispatch = useDispatch();

    return (
        <>
            <Header
                pageTitle="Edit Users"
                breadcrumbs={[
                    { label: "Pages", href: "/" },
                    { label: "Edit Users" },
                ]}
                action={{
                    label: "Dashboard",
                    href: "/",
                    icon: <BiHome className="text-lg" />,
                }}
                onMenuClick={() => dispatch(toggleSidebar())} // Redux toggle
            />
            <EditUserPage />
        </>
    );
};

export default EditUser;
