"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { meetingSchema, MeetingFormValues } from "@/schemas/meetingSchema";
import CustomInput from "@/components/ui/input/CustomInput";
import CustomSelect from "@/components/ui/select/CustomSelect";
import CustomButton from "@/components/ui/button/CustomButton";
import { FaSave, FaTimes } from "react-icons/fa";

const AddMeeting = () => {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<MeetingFormValues>({
        resolver: zodResolver(meetingSchema),
        defaultValues: {
            topic: "",
            category: "",
            numUsers: 1,
            date: "",
            time: "",
            amPm: "AM",
            timeZone: "IST",
            durationHours: 0,
            durationMinutes: 0,
        },
    });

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

    const categoryOptions = [
        { value: "Team Sync", label: "Team Sync" },
        { value: "Client Call", label: "Client Call" },
        { value: "Workshop", label: "Workshop" },
        { value: "Other", label: "Other" },
    ];

    const timeZoneOptions = [
        { value: "IST", label: "(GMT+5:30) India Standard Time" },
        { value: "UTC", label: "(GMT+0:00) UTC" },
        { value: "EST", label: "(GMT-5:00) Eastern Standard Time" },
        { value: "PST", label: "(GMT-8:00) Pacific Standard Time" },
    ];

    const onSubmit = (data: MeetingFormValues) => {
        console.log("Meeting Data:", data);
        reset();
    };

    return (
        <div className="bg-white shadow-md rounded-xl p-6 md:p-8 mx-4">
            <h2 className="text-2xl font-bold mb-6">Schedule a Meeting</h2>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6"
            >
                {/* Topic */}
                <label className="md:col-span-2 font-medium text-gray-700 flex items-center">
                    Topic
                </label>
                <div className="md:col-span-10">
                    <CustomInput
                        type="text"
                        placeholder="Enter your meeting topic"
                        {...register("topic")}
                    />
                    {errors.topic && (
                        <p className="text-red-500 text-sm">
                            {errors.topic.message}
                        </p>
                    )}
                </div>

                {/* Category */}
                <label className="md:col-span-2 font-medium text-gray-700 flex items-center">
                    Category
                </label>
                <div className="md:col-span-10">
                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <CustomSelect
                                options={categoryOptions}
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />
                    {errors.category && (
                        <p className="text-red-500 text-sm">
                            {errors.category.message}
                        </p>
                    )}
                </div>

                {/* Number of Users */}
                <label className="md:col-span-2 font-medium text-gray-700 flex items-center">
                    Number of Users
                </label>
                <div className="md:col-span-10">
                    <CustomInput
                        type="number"
                        {...register("numUsers", { valueAsNumber: true })}
                    />
                    {errors.numUsers && (
                        <p className="text-red-500 text-sm">
                            {errors.numUsers.message}
                        </p>
                    )}
                </div>

                {/* When */}
                <label className="md:col-span-2 font-medium text-gray-700 flex items-center">
                    When
                </label>
                <div className="md:col-span-10 flex flex-col sm:flex-row gap-2">
                    <CustomInput type="date" {...register("date")} />
                    <CustomInput type="time" {...register("time")} />
                    <Controller
                        name="amPm"
                        control={control}
                        render={({ field }) => (
                            <CustomSelect
                                options={roleOptions}
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />
                </div>

                {/* Time Zone */}
                <label className="md:col-span-2 font-medium text-gray-700 flex items-center">
                    Time Zone
                </label>
                <div className="md:col-span-10">
                    <Controller
                        name="timeZone"
                        control={control}
                        render={({ field }) => (
                            <CustomSelect
                                options={timeZoneOptions}
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />
                    {errors.timeZone && (
                        <p className="text-red-500 text-sm">
                            {errors.timeZone.message}
                        </p>
                    )}
                </div>

                {/* Duration */}
                <label className="md:col-span-2 font-medium text-gray-700 flex items-center">
                    Duration
                </label>
                <div className="md:col-span-10 flex flex-col sm:flex-row gap-2">
                    <div className="flex items-center gap-2 w-full">
                        <Controller
                            name="durationHours"
                            control={control}
                            render={({ field }) => (
                                <CustomSelect
                                    options={hourOptions}
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                        <span className="text-gray-600">hr</span>
                    </div>
                    <div className="flex items-center gap-2 w-full">
                        <Controller
                            name="durationMinutes"
                            control={control}
                            render={({ field }) => (
                                <CustomSelect
                                    options={minOptions}
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                        <span className="text-gray-600">min</span>
                    </div>
                </div>

                {/* Buttons */}
                <div className="md:col-span-12 flex flex-col sm:flex-row md:justify-start justify-center gap-2 mt-4">
                    <CustomButton
                        type="submit"
                        icon={<FaSave />}
                        className="justify-center px-7 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white shadow rounded-xl w-full sm:w-auto"
                    >
                        Save
                    </CustomButton>
                    <CustomButton
                        type="reset"
                        icon={<FaTimes />}
                        className="justify-center px-7 py-3 bg-gray-800 text-white shadow rounded-xl w-full sm:w-auto"
                        onClick={() => reset()}
                    >
                        Cancel
                    </CustomButton>
                </div>
            </form>
        </div>
    );
};

export default AddMeeting;
