"use client";

import { useEffect, useState } from "react";

export default function CSRPage() {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setTime(new Date().toISOString());
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            <h1>Client-Side Rendering</h1>

            <p>
                Browser Time: {time ?? "Loading..."}
            </p>
        </div>
    );
}