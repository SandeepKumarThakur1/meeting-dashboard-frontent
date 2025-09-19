import React from "react";

export type CustomButtonProps = {
    children?: React.ReactNode; // make optional
    href?: string;
    className?: string;
    icon?: React.ReactNode;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
    disabled?: boolean;
};
