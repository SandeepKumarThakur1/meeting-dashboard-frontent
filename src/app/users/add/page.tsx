"use client";

import Header from "@/components/layouts/header/Header";
import UserForm from "@/components/pages/users/UserForm";
import { toggleSidebar } from "@/redux/features/layoutSlice";
import { useRouter } from "next/navigation";
import { RiUserAddFill } from "react-icons/ri";
import { useDispatch } from "react-redux";

export default function AddUserPage() {
    const router = useRouter();
    const dispatch = useDispatch();

    return (
        <>
            <Header
                pageTitle="Add Users"
                breadcrumbs={[
                    { label: "Pages", href: "/" },
                    { label: "Add Users" },
                ]}
                action={{
                    label: "User List",
                    href: "/users",
                    icon: <RiUserAddFill className="text-lg" />,
                }}
                onMenuClick={() => dispatch(toggleSidebar())} // Redux toggle
            />
            <div className="px-5">
                <UserForm onSubmitSuccess={() => router.push("/users")} />
            </div>
        </>
    );
}
