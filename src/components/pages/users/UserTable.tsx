"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { deleteUser } from "@/redux/features/usersSlice";
import Link from "next/link";
import CustomButton from "@/components/ui/button/CustomButton";
import { useState, useMemo } from "react";
import { FaEdit, FaEye, FaTrash } from "react-icons/fa";
import { User } from "@/types/UserType";

const UserTable = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const users = useSelector((state: RootState) => state.users.list);
    const dispatch = useDispatch();

    const totalPages = Math.ceil(users.length / pageSize);

    const currentUsers = useMemo(
        () => users.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        [users, currentPage]
    );

    const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
    const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

    const openModal = (user: User) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const actionButton = (
        icon: JSX.Element,
        label: string,
        onClick: () => void,
        color: string
    ) => (
        <CustomButton
            onClick={onClick}
            className={`relative group ${color} text-white p-2 rounded-full shadow-md transition transform hover:scale-105`}
        >
            {icon}
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                {label}
            </span>
        </CustomButton>
    );

    return (
        <>
            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden text-nowrap">
                    <thead className="bg-gray-100">
                        <tr>
                            {[
                                "Meeting ID",
                                "Name",
                                "Email",
                                "Phone No",
                                "Actions",
                            ].map((h) => (
                                <th
                                    key={h}
                                    className="text-left px-3 sm:px-5 py-3 text-gray-700 font-semibold text-sm sm:text-base"
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {currentUsers.length > 0 ? (
                            currentUsers.map((u, idx) => (
                                <tr
                                    key={u.id}
                                    className={
                                        idx % 2 === 0
                                            ? "bg-white"
                                            : "bg-gray-50"
                                    }
                                >
                                    <td className="px-3 sm:px-5 py-2 text-xs sm:text-sm text-gray-600">
                                        {u.id}
                                    </td>
                                    <td className="px-3 sm:px-5 py-2 text-xs sm:text-sm text-gray-600">
                                        {u.name}
                                    </td>
                                    <td className="px-3 sm:px-5 py-2 text-xs sm:text-sm text-gray-600">
                                        {u.email}
                                    </td>
                                    <td className="px-3 sm:px-5 py-2 text-xs sm:text-sm text-gray-600">
                                        {u.number}
                                    </td>
                                    <td className="px-3 sm:px-5 py-2 flex items-center gap-2">
                                        {actionButton(
                                            <FaEye className="w-4 h-4" />,
                                            "View Details",
                                            () => openModal(u),
                                            "bg-gray-500 hover:bg-gray-600"
                                        )}
                                        <Link href={`/users/${u.id}`}>
                                            {actionButton(
                                                <FaEdit className="w-4 h-4" />,
                                                "Edit User",
                                                () => {},
                                                "bg-blue-500 hover:bg-blue-600"
                                            )}
                                        </Link>
                                        {actionButton(
                                            <FaTrash className="w-4 h-4" />,
                                            "Delete User",
                                            () => dispatch(deleteUser(u.id)),
                                            "bg-red-500 hover:bg-red-600"
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="text-center py-4 text-gray-500"
                                >
                                    No users available
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex flex-wrap justify-center items-center gap-2 my-4 sm:my-6 px-2">
                    <CustomButton
                        onClick={handlePrev}
                        className="px-3 sm:px-4"
                        disabled={currentPage === 1}
                    >
                        ← Prev
                    </CustomButton>
                    <div className="flex flex-wrap items-center gap-1">
                        {Array.from(
                            { length: totalPages },
                            (_, i) => i + 1
                        ).map((page) => (
                            <CustomButton
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full transition shadow-sm border border-gray-200 ${
                                    currentPage === page
                                        ? "bg-gradient-to-r from-orange-500 to-red-500 text-white border-none"
                                        : "bg-white text-gray-700 hover:bg-gray-100"
                                }`}
                            >
                                {page}
                            </CustomButton>
                        ))}
                    </div>
                    <CustomButton
                        onClick={handleNext}
                        className="px-3 sm:px-4"
                        disabled={currentPage === totalPages}
                    >
                        Next →
                    </CustomButton>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 sm:px-6">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 relative border-t-4 border-gradient-to-r from-orange-500 to-red-500 transform transition-transform scale-95 animate-scale-in">
                        {/* Close Button */}
                        <CustomButton
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl sm:text-2xl"
                        >
                            ✕
                        </CustomButton>

                        {/* User Header */}
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-6 relative">
                            <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-lg">
                                {selectedUser.name[0].toUpperCase()}
                            </div>
                            <div className="text-center sm:text-left flex-1">
                                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
                                    {selectedUser.name}
                                    {/* Edit Icon */}
                                    <Link
                                        href={`/users/${selectedUser.id}`}
                                        onClick={() => setIsModalOpen(false)}
                                    >
                                        <FaEdit
                                            className="text-gray-500 hover:text-gray-800 cursor-pointer"
                                            title="Edit User"
                                        />
                                    </Link>
                                </h2>
                                <p className="text-gray-500 text-sm sm:text-base mt-1">
                                    User Profile
                                </p>
                            </div>
                        </div>

                        {/* User Details */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">
                            {[
                                { label: "ID", value: selectedUser.id },
                                { label: "Email", value: selectedUser.email },
                                { label: "Phone", value: selectedUser.number },
                            ].map((field) => (
                                <div
                                    key={field.label}
                                    className="flex flex-col sm:flex-row justify-between bg-gray-50 p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <span className="font-medium text-gray-600">
                                        {field.label}:
                                    </span>
                                    <span className="mt-1 sm:mt-0 text-gray-800">
                                        {field.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default UserTable;
