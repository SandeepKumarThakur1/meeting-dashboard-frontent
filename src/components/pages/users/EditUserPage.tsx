"use client";

import { RootState } from "@/redux/store";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import UserForm from "./UserForm";

const EditUserPage = () => {
    const params = useParams();
    const router = useRouter();

    const userId = Number(params.id);
    const user = useSelector((state: RootState) =>
        state.users.list.find((u) => u.id === userId)
    );

    if (!user) return <p className="p-8">User not found</p>;

    return (
        <div className="px-5">
            {/* <h1 className="text-2xl font-bold mb-6 text-white">Edit User</h1> */}
            <UserForm
                initialData={user}
                onSubmitSuccess={() => router.push("/users")}
            />
        </div>
    );
};

export default EditUserPage;
