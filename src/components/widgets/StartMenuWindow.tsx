import { Search, Power } from "lucide-react";

export function StartMenuWindow({ onClose }: { onClose: () => void }) {
    const pinnedApps = [
        { icon: "🌐", name: "Website" },
        { icon: "🎨", name: "Design" },
        { icon: "💻", name: "Github" },
        { icon: "📄", name: "Resume" },
        { icon: "📧", name: "Mail" },
        { icon: "⚙️", name: "Settings" }
    ];

    return (

        <div
            className="fixed inset-0 z-50 flex items-end justify-center pb-24"
            onClick={onClose}
        >
            { }
            <div
                className="relative flex h-[500px] w-[400px] flex-col rounded-2xl bg-glass-bg p-6 shadow-2xl ring-1 ring-glass-border backdrop-blur-3xl transition-colors duration-700"
                onClick={(e) => e.stopPropagation()}
            >
                { }
                <div className="mb-6 flex items-center gap-3 rounded-full bg-glass-hover px-4 py-2 ring-1 ring-glass-border transition-colors hover:bg-glass-hover/80">
                    <Search size={18} className="text-text-muted" />
                    <input
                        type="text"
                        placeholder="Search for apps, settings..."
                        className="w-full bg-transparent text-sm text-text-main placeholder-text-muted outline-none"
                    />
                </div>

                { }
                <div className="flex-1 transition-colors duration-700">
                    <div className="mb-4 flex items-center justify-between px-2">
                        <h3 className="text-sm font-semibold text-text-main">Pinned</h3>
                        <button className="rounded bg-glass-hover px-2 py-1 text-xs text-text-main transition-colors hover:bg-glass-border">
                            All {'>'}
                        </button>
                    </div>

                    { }
                    <div className="grid grid-cols-3 gap-y-6">
                        {pinnedApps.map((app, i) => (
                            <div
                                key={i}
                                className="flex cursor-pointer flex-col items-center gap-2 rounded-xl p-2 transition-colors hover:bg-glass-hover"
                            >
                                <div className="flex h-10 w-10 items-center justify-center text-3xl drop-shadow-md">
                                    {app.icon}
                                </div>
                                <span className="text-xs text-text-main/90">{app.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                { }
                <div className="mt-auto flex items-center justify-between border-t border-glass-border pt-4 transition-colors duration-700">
                    <div className="flex cursor-pointer items-center gap-3 rounded-xl p-2 transition-colors hover:bg-glass-hover">
                        { }
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 shadow-inner"></div>
                        <span className="text-sm font-medium text-text-main">Huy Hoàng</span>
                    </div>

                    <button
                        className="rounded-xl p-2 text-text-muted transition-colors hover:bg-glass-hover hover:text-text-main"
                        onClick={onClose}
                        title="Power / Close"
                    >
                        <Power size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
