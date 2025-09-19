// components/ui/CustomInput.tsx
"use client";

import React, { InputHTMLAttributes } from "react";

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
}

const CustomInput: React.FC<CustomInputProps> = ({
    className = "",
    ...inputProps
}) => {
    return (
        <>
            <input
                {...inputProps}
                className={`w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-orange-500 focus:outline-none ${className}`}
            />
        </>
    );
};

export default CustomInput;
