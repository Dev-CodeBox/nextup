"use client";

import { useState } from "react";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
} from "lucide-react";

const icons = {
    user: User,
    mail: Mail,
    lock: Lock,
};

export default function Input({
    name,
    type,
    placeholder,
    icon,
}) {
    const Icon = icons[icon];

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
        <div className="flex items-center border-b border-gray-400 py-3 gap-3">
            {/* Left Icon */}
            <Icon
                size={22}
                className="text-[#0d3b82] flex-shrink-0"
            />

            {/* Input */}
            <input
                name={name}
                type={
                    isPassword
                        ? showPassword
                            ? "text"
                            : "password"
                        : type
                }
                placeholder={placeholder}
                required
                className="
          flex-1
          bg-transparent
          outline-none
          text-gray-700
          placeholder:text-gray-500
        "
            />

            {/* Eye Button */}
            {isPassword && (
                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-500 hover:text-[#0d3b82] transition"
                >
                    {showPassword ? (
                        <EyeOff size={20} />
                    ) : (
                        <Eye size={20} />
                    )}
                </button>
            )}
        </div>
    );
}