import { useTheme } from "../../context/ThemeContext";

export function Background() {
    const { resolvedTheme } = useTheme();

    return (
        <div className="fixed inset-0 -z-10 w-full h-full bg-black">
            { }
            <img
                src="/classroom_D_3840x2160.jpg"
                alt="Day"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${resolvedTheme === 'day' ? 'opacity-100' : 'opacity-0'
                    }`}
            />

            <img
                src="/classroom_E_3840x2160.jpg"
                alt="Evening"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${resolvedTheme === 'evening' ? 'opacity-100' : 'opacity-0'
                    }`}
            />

            <img
                src="/classroom_N_3840x2160.jpg"
                alt="Night"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${resolvedTheme === 'night' ? 'opacity-100' : 'opacity-0'
                    }`}
            />
        </div>
    );
}