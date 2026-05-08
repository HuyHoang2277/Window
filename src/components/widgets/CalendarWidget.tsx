export function CalendarWidget() {
    const today = new Date();

    const month = today.getMonth();
    const year = today.getFullYear();

    const monthName = today.toLocaleDateString("en-US", { month: "long" });

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const firstDay = new Date(year, month, 1).getDay();

    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const paddingDays = Array.from({ length: firstDay }, () => null);

    const allBlocks = [...paddingDays, ...days];

    const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

    return (
        <div className="w-56 rounded-[2rem] bg-glass-bg p-5 text-text-main shadow-xl ring-1 ring-black/30 backdrop-blur-md transition-colors duration-700">

            <div className="mb-4 flex flex-col items-center border-b border-text-main/20 pb-2 transition-colors duration-700">
                <h3 className="text-lg font-semibold tracking-wider">{monthName}</h3>
            </div>
            <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-text-muted transition-colors duration-700">
                {daysOfWeek.map((day, index) => (
                    <div key={index}>{day}</div>
                ))}
            </div>

            { }
            <div className="grid grid-cols-7 gap-1 gap-y-2 text-center text-xs font-medium">
                {allBlocks.map((day, index) => {
                    if (day === null) return <div key={index}></div>;
                    const isToday = day === today.getDate();

                    return (
                        <div
                            key={index}
                            className={`flex h-6 w-6 items-center justify-center rounded-md transition-colors duration-700 ${isToday ? "bg-text-main text-glass-bg font-bold" : "text-text-main/80"
                                }`}
                        >
                            {day}
                        </div>
                    );
                })}
            </div>

            <div className="mt-5 flex justify-center">
                <div className="h-1 w-12 rounded-full bg-text-main/30 transition-colors duration-700"></div>
            </div>
        </div>
    );
}
