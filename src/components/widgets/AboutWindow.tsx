import { FaReact, FaNodeJs, FaJava, FaGitAlt, FaGithub, FaPython } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiSpringboot, SiPostgresql, SiMysql } from 'react-icons/si';

export function AboutWindow({ onClose }: { onClose: () => void }) {
    const techStack = [
        { icon: <FaReact className="text-[#61DAFB] text-2xl drop-shadow-md" />, name: "React" },
        { icon: <SiTypescript className="text-[#3178C6] text-2xl drop-shadow-md" />, name: "TypeScript" },
        { icon: <SiTailwindcss className="text-[#38B2AC] text-2xl drop-shadow-md" />, name: "Tailwind" },
        { icon: <FaNodeJs className="text-[#339933] text-2xl drop-shadow-md" />, name: "Node.js" },
        { icon: <FaJava className="text-[#007396] text-2xl drop-shadow-md" />, name: "Java" },
        { icon: <FaPython className="text-[#F05032] text-2xl drop-shadow-md" />, name: "Python" },
        { icon: <SiSpringboot className="text-[#6DB33F] text-2xl drop-shadow-md" />, name: "Spring" },
        { icon: <SiMysql className="text-[#336791] text-2xl drop-shadow-md" />, name: "MySQL" },
        { icon: <FaGithub className="text-[#F05032] text-2xl drop-shadow-md" />, name: "GitHub" },

    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md transition-all duration-500"
            onClick={onClose}
        >
            <div
                className="relative flex w-[480px] flex-col items-center justify-center rounded-3xl bg-glass-bg p-8 shadow-2xl ring-1 ring-glass-border backdrop-blur-2xl transition-colors duration-700 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                { }
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 pointer-events-none" />

                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-glass-hover text-text-main transition-all hover:bg-red-500 hover:text-white hover:scale-110"
                >
                    ✕
                </button>

                { }
                <div className="relative h-32 w-32 overflow-hidden rounded-full ring-4 ring-glass-border shadow-[0_0_20px_rgba(0,0,0,0.2)]">
                    <img
                        src="yukino.png"
                        alt="Avatar"
                        className="h-full w-full object-cover object-top"
                    />
                </div>

                { }
                <div className="z-10 mt-5 text-center transition-colors duration-700">
                    <h2 className="tracking-tight text-2xl font-black text-text-main">
                        Nguyễn Huy Hoàng
                    </h2>

                    <p className="mt-2 text-sm font-semibold text-text-main">
                        Kĩ thuật phần mềm - K18
                    </p>

                    <p className="mt-1 text-sm font-semibold text-text-main">
                        Đại học Công nghiệp Hà Nội
                    </p>
                </div>


                <div className="z-10 mt-8 flex w-full flex-col items-center">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-text-muted opacity-80">
                        Tech Stack
                    </p>

                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 max-w-[320px]">
                        {techStack.map((tech, idx) => (
                            <div
                                key={idx}
                                className="group relative flex cursor-pointer flex-col items-center hover:z-10"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glass-hover ring-1 ring-glass-border shadow-md transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:ring-white/60 hover:shadow-xl">
                                    {tech.icon}
                                </div>

                                <span className="absolute -bottom-6 text-[11px] font-bold text-text-main opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    {tech.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                { }
                <div className="mt-10 w-full flex items-center justify-center rounded-2xl bg-glass-hover/80 px-6 py-5 text-center text-sm font-medium leading-relaxed text-text-main ring-1 ring-glass-border shadow-inner transition-colors duration-700 z-10">
                    <p>Xin chào! Mình là Hoàng - một người thích lập trình (hoặc là không).</p>
                </div>
            </div>
        </div>
    );
}
