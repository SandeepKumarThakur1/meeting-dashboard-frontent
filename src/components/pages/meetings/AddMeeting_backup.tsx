"use client";

import CustomButton from "@/components/ui/button/CustomButton";
import CustomInput from "@/components/ui/input/CustomInput";
import CustomSelect from "@/components/ui/select/CustomSelect";
import React from "react";
import { FaSave, FaTimes } from "react-icons/fa";

const AddMeeting = () => {
    const roleOptions = [
        { value: "AM", label: "AM" },
        { value: "PM", label: "PM" },
    ];

    const hourOptions = Array.from({ length: 13 }, (_, i) => ({
        value: i,
        label: i.toString(),
    }));

    const minOptions = [0, 15, 30, 45, 60].map((i) => ({
        value: i,
        label: i.toString(),
    }));

    const timeZoneOptions = [
        { value: "IST", label: "(GMT+5:30) India Standard Time" },
        { value: "UTC", label: "(GMT+0:00) UTC" },
        { value: "EST", label: "(GMT-5:00) Eastern Standard Time" },
        { value: "PST", label: "(GMT-8:00) Pacific Standard Time" },
    ];

    return (
        <div className="bg-white shadow-md rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">Schedule a Meeting</h2>

            <div className="max-w-3xl">
                <form className="flex flex-col gap-6">
                    {/* Topic */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Topic
                        </span>
                        <CustomInput
                            type="text"
                            placeholder="Enter your meeting topic"
                        />
                    </div>

                    {/* When */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            When
                        </span>
                        <div className="flex justify-between gap-2 w-full">
                            <CustomInput type="date" />
                            <CustomInput type="time" />
                            <CustomSelect
                                options={roleOptions}
                                placeholder="AM/PM"
                            />
                        </div>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Duration
                        </span>
                        <div className="flex justify-between gap-2 w-full">
                            <div className="flex items-center gap-2 w-full">
                                <CustomSelect
                                    options={hourOptions}
                                    placeholder="0 hr"
                                />
                                <span className="text-gray-600">hr</span>
                            </div>
                            <div className="flex items-center gap-2 w-full">
                                <CustomSelect
                                    options={minOptions}
                                    placeholder="0 min"
                                />
                                <span className="text-gray-600">min</span>
                            </div>
                        </div>
                    </div>

                    {/* Time Zone */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Time Zone
                        </span>
                        <CustomSelect
                            options={timeZoneOptions}
                            placeholder="Select Time Zone"
                        />
                    </div>

                    {/* Invitees */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Invitees
                        </span>
                        <CustomInput placeholder="Enter names or email addresses" />
                    </div>

                    {/* Meeting ID */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Meeting ID
                        </span>
                        <div className="flex gap-6">
                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="meetingId"
                                    defaultChecked
                                />
                                Generate Automatically
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="meetingId" />
                                Personal Meeting ID 120
                            </label>
                        </div>
                    </div>

                    {/* Docs */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Docs
                        </span>
                        <button
                            type="button"
                            className="px-4 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition cursor-pointer text-sm"
                        >
                            Add Docs
                        </button>
                    </div>

                    {/* Encryption */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Encryption
                        </span>
                        <div className="flex gap-6">
                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="encryption"
                                    defaultChecked
                                />
                                Enhanced Encryption
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="encryption" />
                                End-to-End Encryption
                            </label>
                        </div>
                    </div>

                    {/* Video */}
                    <div className="flex items-center gap-2">
                        <span className="min-w-[20%] block text-[16px] font-medium text-gray-700 mb-1">
                            Video
                        </span>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center gap-2">
                                <span className="font-medium">Host</span>
                                <div className="flex gap-3 mt-1">
                                    <label>
                                        <input
                                            type="radio"
                                            name="hostVideo"
                                            defaultChecked
                                        />{" "}
                                        On
                                    </label>
                                    <label>
                                        <input type="radio" name="hostVideo" />{" "}
                                        Off
                                    </label>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-medium">Participant</span>
                                <div className="flex gap-3 mt-1">
                                    <label>
                                        <input
                                            type="radio"
                                            name="participantVideo"
                                            defaultChecked
                                        />{" "}
                                        On
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            name="participantVideo"
                                        />{" "}
                                        Off
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-start gap-2 mt-6">
                        <CustomButton
                            type="submit"
                            icon={<FaSave className="text-lg" />}
                            className="px-7 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white shadow hover:from-orange-600 hover:to-pink-600 rounded-xl"
                        >
                            Save
                        </CustomButton>

                        <CustomButton
                            type="reset"
                            icon={<FaTimes className="text-lg" />}
                            className="px-7 py-3 bg-gray-800 text-white shadow-sm hover:bg-gray-600 rounded-xl"
                        >
                            Cancel
                        </CustomButton>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddMeeting;
