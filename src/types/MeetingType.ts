import React from "react";

export interface MeetingStatCardProps {
    title: string;
    value: string | number;
    change: string;
    changeColor?: string;
    description: string;
    Icon?: React.ComponentType;
    gradient?: string;
}