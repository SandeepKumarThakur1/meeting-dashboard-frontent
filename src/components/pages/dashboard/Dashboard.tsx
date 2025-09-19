"use client";

import MeetingStatCard from "./MeetingStatCard";
import { HiArrowRight } from "react-icons/hi";
import CustomButton from "@/components/ui/button/CustomButton";
import {
    completedMeetingStats,
    meetingStats,
    upcomingMeetingStats,
} from "@/data/meetingStats";

const Dashboard = () => {
    return (
        <>
            <div className="mx-4">
                {/* Live Meetings */}
                <div className="dashboardWrapper pb-16">
                    <div className="dashboardTitle mb-6 flex justify-between gap-2 items-center">
                        <h1 className="md:text-[22px] text-[18px] font-bold text-white">
                            Live Meetings
                        </h1>
                        <CustomButton
                            href="/"
                            className="bg-white md:px-5 md:py-2 px-3 py-1.5 rounded-[8px] md:rounded-xl font-medium text-gray-800 
                         shadow-sm hover:bg-gray-800 hover:text-gray-50 
                         transition-all duration-200 text-center text-nowrap"
                            icon={
                                <HiArrowRight className="md:text-[16px] text-[14px]" />
                            }
                        >
                            <span className="md:text-[16px] text-[14px]">
                                View More
                            </span>
                        </CustomButton>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                        {meetingStats.map((stat) => (
                            <MeetingStatCard key={stat.title} {...stat} />
                        ))}
                    </div>
                </div>

                {/* Completed Meetings */}
                <div className="dashboardWrapper pb-8">
                    <div className="dashboardTitle mb-6 flex justify-between gap-2 items-center">
                        <h1 className="md:text-[22px] text-[18px] font-bold text-slate-700">
                            Completed Meetings
                        </h1>
                        <CustomButton
                            href="/"
                            className="bg-white md:px-5 md:py-2 px-3 py-1.5 rounded-[8px] font-medium text-gray-800 
                         shadow-sm hover:bg-gray-800 hover:text-gray-50 
                         transition-all duration-200 text-center text-nowrap"
                            icon={
                                <HiArrowRight className="md:text-[16px] text-[14px]" />
                            }
                        >
                            <span className="md:text-[16px] text-[14px]">
                                View More
                            </span>
                        </CustomButton>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                        {completedMeetingStats.map((stat) => (
                            <MeetingStatCard key={stat.title} {...stat} />
                        ))}
                    </div>
                </div>

                {/* Upcoming Meetings */}
                <div className="dashboardWrapper pb-8">
                    <div className="dashboardTitle mb-6 flex justify-between gap-2 items-center">
                        <h1 className="md:text-[22px] text-[18px] font-bold text-slate-700">
                            Upcoming Meetings
                        </h1>
                        <CustomButton
                            href="/"
                            className="bg-white md:px-5 md:py-2 px-3 py-1.5 rounded-[8px] font-medium text-gray-800 
                         shadow-sm hover:bg-gray-800 hover:text-gray-50 
                         transition-all duration-200 text-center text-nowrap"
                            icon={
                                <HiArrowRight className="md:text-[16px] text-[14px]" />
                            }
                        >
                            <span className="md:text-[16px] text-[14px]">
                                View More
                            </span>
                        </CustomButton>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                        {upcomingMeetingStats.map((stat) => (
                            <MeetingStatCard key={stat.title} {...stat} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;
