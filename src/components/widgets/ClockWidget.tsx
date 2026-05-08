import { useEffect, useState } from "react";

export function ClockWidget() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const hours = time.getHours().toString().padStart(2, "0");
    const minutes = time.getMinutes().toString().padStart(2, "0");

    const fullDate = time.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
    }).replace(",", "");

    return (
        <div className="flex flex-col text-text-main text-center drop-shadow-lg transition-colors duration-700">
            { }
            <div
                className="text-6xl font-light tracking-[0.1em]"
                style={{ fontFamily: "'Space Mono', monospace" }}
            >
                {hours}:{minutes}
            </div>

            { }
            <div className="mt-1 pl-1 text-sm font-medium tracking-wide opacity-80">
                {fullDate}
            </div>
        </div>
    );
}