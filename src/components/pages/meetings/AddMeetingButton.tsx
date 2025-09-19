"use client";

import { useState } from "react";
import CustomInput from "@/components/ui/input/CustomInput";
import CustomSelect from "@/components/ui/select/CustomSelect";
import CustomButton from "@/components/ui/button/CustomButton";

export default function AddMeetingButton() {
    const [isOpen, setIsOpen] = useState(true);

    const categoryOptions = [
        { value: "team-sync", label: "Team Sync" },
        { value: "client-call", label: "Client Call" },
        { value: "workshop", label: "Workshop" },
        { value: "other", label: "Other" },
    ];

    return (
        <div className="addMeetingButton">
            {/* <button
                onClick={() => setIsOpen(true)}
                className="bg-gradient-to-r from-orange-500 to-red-500 
                   px-6 py-2.5 rounded-xl font-semibold text-white 
                   shadow-lg hover:shadow-xl 
                   hover:scale-105 active:scale-95 
                   ring-2 ring-transparent
                   hover:from-orange-600 hover:to-pink-600 
                   transition-all duration-300 
                   flex justify-center items-center gap-2 cursor-pointer"
            >
                <FaPlus className="text-lg" />
                <span>Add Meeting</span>
            </button> */}
            {/* Modal */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative">
                        {/* Close */}
                        <CustomButton
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 p-2"
                            icon={<span>✕</span>}
                        />

                        <h2 className="text-xl font-bold mb-4">
                            Meeting Details
                        </h2>

                        <form className="flex flex-col gap-4">
                            {/* Meeting Link */}
                            <CustomInput placeholder="Enter meeting link" />

                            {/* Category */}
                            <CustomSelect
                                options={categoryOptions}
                                placeholder="Select category"
                            />

                            {/* Total Members */}
                            <CustomInput
                                type="number"
                                placeholder="Number of participants"
                            />

                            {/* Start & End Time */}
                            <div className="grid grid-cols-2 gap-4">
                                <CustomInput type="date" />
                                <CustomInput type="time" />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-end gap-3 mt-4">
                                <CustomButton
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="inline-flex items-center gap-2 font-medium transition cursor-pointer px-7 py-3 bg-gray-800 text-white shadow-sm hover:bg-gray-600 rounded-xl"
                                >
                                    Cancel
                                </CustomButton>
                                <CustomButton
                                    type="submit"
                                    className="inline-flex items-center gap-2 font-medium transition cursor-pointer px-7 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white shadow hover:from-orange-600 hover:to-pink-600 rounded-xl"
                                >
                                    Create Meeting
                                </CustomButton>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
