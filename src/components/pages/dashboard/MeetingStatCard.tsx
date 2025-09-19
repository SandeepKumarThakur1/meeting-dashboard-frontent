"use client";

import { MeetingStatCardProps } from "@/types/MeetingType";
import React from "react";
import { FaCalendarAlt } from "react-icons/fa";

const MeetingStatCard: React.FC<MeetingStatCardProps> = ({
    title,
    value,
    change,
    changeColor = "text-emerald-500",
    description,
    Icon = FaCalendarAlt,
    gradient = "from-blue-500 to-indigo-500",
}) => {
    return (
        <>
            <div className="customCard bg-white rounded-2xl px-5 py-4 shadow-xl border-black/12.5">
                <div className="flex justify-between items-start gap-6">
                    <div className="dashboardTextData">
                        <p className="mb-0 text-sm leading-normal uppercase text-gray-700 font-medium">
                            {title}
                        </p>
                        <h2 className="mb-2 font-bold text-2xl">{value}</h2>
                        <p>
                            <span
                                className={`text-[12px] font-bold leading-normal ${changeColor}`}
                            >
                                {change}
                            </span>{" "}
                            {description}
                        </p>
                    </div>
                    <div className="dashboardIcon">
                        <div
                            className={`inline-flex h-12 w-12 items-center justify-center 
                                    rounded-full shadow-md bg-gradient-to-tl ${gradient} text-white`}
                        >
                            <Icon />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default MeetingStatCard;
