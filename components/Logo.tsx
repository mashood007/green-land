import React from 'react';

export default function Logo({ className = "h-8 w-auto", light = false }: { className?: string; light?: boolean }) {
    const primaryColor = light ? "#FFFFFF" : "#0D8106";
    const iconColor = light ? "#0D8106" : "white";

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <svg
                viewBox="0 0 100 100"
                className="h-full w-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M50 5L15 20V50C15 70 35 90 50 95C65 90 85 70 85 50V20L50 5Z"
                    fill={primaryColor}
                />
                <path
                    d="M40 35V65H60V35H40Z"
                    stroke={iconColor}
                    strokeWidth="6"
                    strokeLinejoin="round"
                />
                <path
                    d="M45 35C45 30 55 30 55 35"
                    stroke={iconColor}
                    strokeWidth="6"
                    strokeLinecap="round"
                />
            </svg>
            <div className="flex flex-col leading-none">
                <span className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-[#0D8106]"}`}>GREENLAND</span>
                <span className={`text-[10px] font-medium tracking-[0.2em] uppercase ${light ? "text-emerald-100/60" : "text-zinc-500"}`}>Non Woven Carry Bags</span>
            </div>
        </div>
    );
}
