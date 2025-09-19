import React from "react";

export interface SidebarItemProps {
    href: string;
    label: string;
    icon: React.ReactNode;
    active: boolean;
}