import { ClockWidget } from "../widgets/ClockWidget";
import { CalendarWidget } from "../widgets/CalendarWidget";
import { ThemeModeWidget } from "../widgets/ThemeModeWidget";
import { GalleryWidget } from "../widgets/GalleryWidget";
import { MusicWidget } from "../widgets/MusicWidget";


export function MainPanel() {
    return (
        <div className="absolute top-20 bottom-28 left-0 right-0 mx-auto w-full max-w-[1100px] rounded-[2.5rem] bg-glass-panel p-10 shadow-2xl ring-1 ring-black/30 backdrop-blur-md transition-colors duration-700">

            { }
            <div className="relative h-full w-full">

                { }
                <img
                    src="/yukino.png"
                    alt="Character"
                    className="absolute -bottom-40 left-1/2 z-0 h-[140%] -translate-x-1/2 scale-110 object-contain drop-shadow-2xl pointer-events-none"
                />

                { }
                <div className="absolute left-0 top-0 z-10 flex w-56 flex-col items-center gap-6">
                    <ClockWidget />
                    <CalendarWidget />
                </div>

                { }
                <div className="absolute right-0 top-0 z-10 flex flex-col items-end gap-4">
                    <ThemeModeWidget />
                    <GalleryWidget />
                </div>

                { }
                <div className="absolute bottom-0 right-0">
                    <MusicWidget />
                </div>

            </div>
        </div>
    );
}
