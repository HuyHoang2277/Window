export function ContactWindow({ onClose }: { onClose: () => void }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative w-[400px] overflow-hidden rounded-3xl bg-glass-bg p-8 shadow-2xl ring-1 ring-glass-border backdrop-blur-2xl transition-colors duration-700"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Nút đóng */}
                <button
                    onClick={onClose}
                    className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-glass-hover text-text-main transition-colors hover:bg-red-500/80 hover:text-white"
                >
                    ✕
                </button>

                <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold text-text-main text-center transition-colors duration-700">Contact Me</h2>

                    <div className="flex flex-col gap-4">
                        <a href="mailto:youremail@gmail.com" className="flex items-center gap-4 rounded-2xl bg-glass-hover p-4 transition-colors ring-1 ring-glass-border">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                                📧
                            </div>
                            <div className="flex flex-col transition-colors duration-700">
                                <span className="text-sm font-medium text-text-muted">Email</span>
                                <span className="text-text-main font-medium">HuyHoang</span>
                            </div>
                        </a>

                        <a href="tel:+84123456789" className="flex items-center gap-4 rounded-2xl bg-glass-hover p-4 transition-colors ring-1 ring-glass-border">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                                📱
                            </div>
                            <div className="flex flex-col transition-colors duration-700">
                                <span className="text-sm font-medium text-text-muted">Phone</span>
                                <span className="text-text-main font-medium">+84</span>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
