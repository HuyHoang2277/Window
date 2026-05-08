import { useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUp, RotateCw, LayoutGrid, List, MoreHorizontal, Search, FileImage, X, Maximize2, Minus } from "lucide-react";
import { galleryData, type GalleryImage } from "../../data/gallery";

export function GalleryWindow({ onClose }: { onClose: () => void }) {
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    // Full-screen viewer
    if (selectedImage) {
        return createPortal(
            <div 
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm transition-opacity"
                onClick={() => setSelectedImage(null)}
            >
                <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute right-6 top-6 z-[70] flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-red-500 hover:scale-110"
                >
                    <X size={24} />
                </button>
                <img 
                    src={selectedImage.src} 
                    alt={selectedImage.filename} 
                    className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl rounded-sm"
                    onClick={(e) => e.stopPropagation()}
                />
            </div>,
            document.body
        );
    }

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-all duration-500">
            <div 
                className="relative flex h-[600px] w-[900px] flex-col overflow-hidden rounded-xl border border-glass-border bg-white dark:bg-[#191919] shadow-2xl transition-all duration-500"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Title Bar */}
                <div className="flex h-10 items-center justify-between px-4 bg-gray-100 dark:bg-[#202020] border-b border-glass-border select-none">
                    <div className="flex items-center gap-3">
                        <FileImage size={16} className="text-blue-500" />
                        <span className="text-xs font-medium text-text-main">Downloads &gt; Photos</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-text-muted hover:text-text-main transition-colors"><Minus size={16} /></button>
                        <button className="text-text-muted hover:text-text-main transition-colors"><Maximize2 size={14} /></button>
                        <button className="text-text-muted hover:text-red-500 transition-colors" onClick={onClose}><X size={18} /></button>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-glass-border bg-gray-50 dark:bg-[#191919]">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-text-muted">
                            <ArrowLeft size={20} className="hover:text-text-main cursor-pointer" />
                            <ArrowRight size={20} className="opacity-50" />
                            <ArrowUp size={20} className="hover:text-text-main cursor-pointer" />
                            <RotateCw size={18} className="ml-2 hover:text-text-main cursor-pointer" />
                        </div>
                        <div className="h-4 w-px bg-glass-border"></div>
                        <button className="flex items-center gap-2 text-sm font-medium text-text-main hover:bg-glass-hover px-3 py-1.5 rounded-md transition-colors">
                            <LayoutGrid size={16} />
                            Sort
                        </button>
                        <button className="flex items-center gap-2 text-sm font-medium text-text-main hover:bg-glass-hover px-3 py-1.5 rounded-md transition-colors">
                            <List size={16} />
                            View
                        </button>
                        <button className="flex items-center text-text-main hover:bg-glass-hover p-1.5 rounded-md transition-colors">
                            <MoreHorizontal size={18} />
                        </button>
                    </div>
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input 
                            type="text" 
                            placeholder="Search Photos" 
                            className="h-8 w-48 rounded-md border border-glass-border bg-white dark:bg-[#202020] pl-9 pr-3 text-sm text-text-main outline-none focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* File Grid */}
                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-white dark:bg-[#191919]">
                    <div className="flex flex-wrap gap-6">
                        {galleryData.map((img) => (
                            <div 
                                key={img.id}
                                className="group flex w-24 cursor-pointer flex-col items-center gap-2 rounded-md p-2 hover:bg-blue-500/10 hover:ring-1 hover:ring-blue-500/30 transition-all"
                                onDoubleClick={() => setSelectedImage(img)}
                                onClick={() => {}} // Could handle selection state here
                            >
                                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-md bg-gray-100 dark:bg-[#252525] ring-1 ring-black/5 dark:ring-white/5 shadow-sm">
                                    <img 
                                        src={img.src} 
                                        alt={img.filename} 
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <span className="w-full truncate text-center text-xs font-medium text-text-main group-hover:text-blue-500 dark:group-hover:text-blue-400">
                                    {img.filename}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Status bar */}
                <div className="flex h-8 items-center px-4 border-t border-glass-border bg-gray-50 dark:bg-[#202020] text-xs text-text-muted">
                    {galleryData.length} items
                </div>
            </div>
        </div>,
        document.body
    );
}
