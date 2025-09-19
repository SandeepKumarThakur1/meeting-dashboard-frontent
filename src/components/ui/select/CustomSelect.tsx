// components/ui/CustomSelect.tsx
"use client";

import { Option } from "@/types/InputsType";
import React, { SelectHTMLAttributes } from "react";

interface CustomSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    options: Option[];
    placeholder?: string; // <-- add placeholder manually
}

const CustomSelect: React.FC<CustomSelectProps> = ({
    options,
    className = "",
    placeholder = "Select an option",
    ...selectProps
}) => {
    return (
        <div className="flex flex-col w-full">
            <select
                {...selectProps}
                className={`border w-full border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-orange-500 focus:outline-none ${className}`}
            >
                <option value="">{placeholder}</option>
                {options.map((opt, index) => (
                    <option key={index} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CustomSelect;
