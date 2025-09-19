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

export interface Meeting {
  id: number;
  topic: string;
  category: string;
  users: number;
  When: string;
  timeZone: string;
  duration: string;
}