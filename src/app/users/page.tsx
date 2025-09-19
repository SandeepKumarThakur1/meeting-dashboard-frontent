"use client";
import Header from "@/components/layouts/header/Header";
import UsersPage from "@/components/pages/users/UserPage";
import { toggleSidebar } from "@/redux/features/layoutSlice";
import { FaPlus } from "react-icons/fa";
import { useDispatch } from "react-redux";

export default function Users() {
    const dispatch = useDispatch();

    return (
        <>
            <Header
                pageTitle="Users"
                breadcrumbs={[
                    { label: "Pages", href: "/" },
                    { label: "Users" },
                ]}
                action={{
                    label: "Add User",
                    href: "/users/add",
                    icon: <FaPlus className="text-lg" />,
                }}
                onMenuClick={() => dispatch(toggleSidebar())} // Redux toggle
            />
            <UsersPage />
        </>
    );
}
