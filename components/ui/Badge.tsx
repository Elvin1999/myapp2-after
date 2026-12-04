import type { ReactNode } from "react";

type Variant = "default" | "success" | "danger" | "warning";

interface BadgeProps {
    children: ReactNode;
    variant?: Variant;
}

const variants: Record<Variant, string> = {
    default: "bg-blue-500/15 text-blue-400",
    success: "bg-green-500/15 text-green-400",
    danger: "bg-red-500/15 text-red-400",
    warning: "bg-yellow-500/15 text-yellow-400",
};

export default function Badge({
    children,
    variant = "default",
}: BadgeProps) {
    return (
        <span
            className={`
                inline-block rounded-full px-3 py-1
                text-xs font-semibold
                ${variants[variant]}
            `}
        >
            {children}
        </span>
    );
}