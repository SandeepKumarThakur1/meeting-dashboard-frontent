// import Link from "next/link";
// import CustomButton from "@/components/ui/button/CustomButton";
import UserTable from "./UserTable";
// import { HiUserAdd } from "react-icons/hi";

export default function UsersPage() {
    return (
        <div className="relative flex flex-col min-w-0 mb-6 break-words bg-white shadow-xl rounded-2xl mx-5">
            <div className="p-4 sm:p-6 rounded-t-2xl flex items-center justify-between gap-2">
                <h6 className="text-lg sm:text-[22px] font-bold text-slate-700">
                    Users List
                </h6>
                {/* <Link href="/users/add">
                    <CustomButton className="inline-flex items-center gap-2 font-medium transition cursor-pointer px-7 py-3 bg-gray-800 text-white shadow rounded-xl">
                        <HiUserAdd /> Add User
                    </CustomButton>
                </Link> */}
            </div>

            <UserTable />
        </div>
    );
}
