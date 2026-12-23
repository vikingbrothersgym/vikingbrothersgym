import { useEffect, useRef } from "react";
import gymBackground from "@assets/Gym/Gym_2.webp";

const ashParticles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 11) % 100}%`,
    duration: `${9 + (i % 7) * 2}s`,
    delay: `${-(i * 1.7) % 18}s`,
    size: `${2 + (i % 4)}px`,
    drift: `${(i % 2 === 0 ? 1 : -1) * (15 + (i % 5) * 12)}px`,
    opacity: 0.25 + (i % 5) * 0.12,
    ember: i % 3 === 0,
}));

const Hero = () => {
    const backgroundRef = useRef(null);

    // Parallax ligero al hacer scroll
    useEffect(() => {
        const background = backgroundRef.current;

        if (!background) return;

        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (mediaQuery.matches) return;

        let animationFrame;

        const handleScroll = () => {
            cancelAnimationFrame(animationFrame);

            animationFrame = requestAnimationFrame(() => {
                const offset = Math.min(window.scrollY * 0.12, 90);

                background.style.setProperty(
                    "--parallax-y",
                    `${offset}px`
                );
            });
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            cancelAnimationFrame(animationFrame);
        };
    }, []);

    return (
        <section className="
            relative isolate flex min-h-[90vh] min-h-[90svh]
            items-center overflow-hidden bg-[#101010]
            px-[7%] py-15
        ">

            {/* =========================
                FONDO
            ========================= */}

            <div
                ref={backgroundRef}
                className="
                    absolute -inset-y-[10%] inset-x-0
                    -z-30 overflow-hidden
                    [transform:translate3d(0,var(--parallax-y,0px),0)]
                    motion-reduce:!transform-none
                "
            >
                <img
                    src={gymBackground}
                    alt=""
                    fetchPriority="high"
                    decoding="async"
                    className="
                        h-full w-full object-cover object-center
                        animate-[heroZoom_14s_ease-out_forwards]
                        motion-reduce:!animate-none
                    "
                />
            </div>

            {/* =========================
                OVERLAY CINEMATOGRÁFICO
            ========================= */}

            <div className="
                absolute inset-0 -z-20
                bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.78)_35%,rgba(0,0,0,0.28)_75%,rgba(0,0,0,0.4)_100%)]
                after:absolute after:inset-0
                after:bg-[linear-gradient(0deg,rgba(0,0,0,0.65),transparent_55%)]
            " />

            {/* Iluminación ambiental naranja */}

            <div className="
                pointer-events-none absolute -left-64 top-[10%]
                -z-10 h-[650px] w-[650px] rounded-full
                bg-[radial-gradient(circle,rgba(255,153,0,0.16),rgba(255,153,0,0.04)_45%,transparent_70%)]
                blur-2xl
            " />

            {/* =========================
                CENIZAS Y BRASAS
            ========================= */}

            <div
                className="
                    pointer-events-none absolute inset-0 z-0
                    overflow-hidden
                "
                aria-hidden="true"
            >
                {ashParticles.map((particle) => (
                    <span
                        key={particle.id}
                        className={`
                            ash-particle absolute bottom-[-10px]
                            rounded-full
                            ${particle.ember
                                ? "bg-orange-400 shadow-[0_0_8px_2px_rgba(255,145,0,0.7)]"
                                : "bg-white/70 blur-[1px]"
                            }
                        `}
                        style={{
                            left: particle.left,
                            width: particle.size,
                            height: particle.size,
                            opacity: particle.opacity,
                            animationDuration: particle.duration,
                            animationDelay: particle.delay,
                            "--drift": particle.drift,
                        }}
                    />
                ))}
            </div>

            {/* =========================
                CONTENIDO
            ========================= */}

            <div className="
                relative z-10 w-full max-w-[850px]
                text-white
            ">

                {/* Etiqueta superior */}

                <span className="
                    hero-reveal block
                    mb-7 text-xs font-extrabold
                    tracking-[0.3em] text-[var(--color-third)]
                    sm:text-sm
                ">
                    FUERZA · DISCIPLINA · HERMANDAD
                </span>

                {/* Título principal */}

                <h1 className="
                    hero-reveal hero-delay-200
                    flex flex-col
                    text-[clamp(3.5rem,9vw,8rem)]
                    font-black leading-[0.88]
                    tracking-[-0.04em]
                ">
                    <span className="text-white">
                        VIKING
                    </span>

                    <span className="
                        mt-3 text-[var(--color-third)]
                    ">
                        BROTHERS
                    </span>

                    <span className="
                        mt-2 text-[clamp(2rem,5vw,4.5rem)]
                        text-white
                    ">
                        GYM
                    </span>
                </h1>

                {/* Separador */}

                <div className="
                    hero-reveal hero-delay-300
                    my-8 h-1 w-20 rounded-full
                    bg-[var(--color-third)]
                    shadow-[0_0_15px_rgba(255,153,0,0.5)]
                " />

                {/* Descripción */}

                <p className="
                    hero-reveal hero-delay-400
                    mb-9 max-w-[460px]
                    text-lg font-medium leading-relaxed
                    text-gray-300 sm:text-xl
                ">
                    Forja tu mejor versión.
                    Supera tus límites y forma parte de una hermandad
                    donde la disciplina lo es todo.
                </p>

                {/* Botón */}

                <a
                    href="#servicios"
                    className="
                        hero-reveal hero-delay-500
                        group inline-flex items-center gap-6
                        rounded-md
                        bg-[var(--color-third)]
                        px-7 py-4
                        text-sm font-extrabold tracking-wider
                        text-black
                        transition-all duration-300
                        hover:-translate-y-1
                        hover:shadow-[0_8px_30px_rgba(255,153,0,0.35)]
                    "
                >
                    EMPIEZA HOY

                    <span className="
                        text-xl transition-transform duration-300
                        group-hover:translate-x-2
                    ">
                        →
                    </span>
                </a>

            </div>

            {/* =========================
                INDICADOR DE SCROLL
            ========================= */}

            <a
                href="#servicios"
                aria-label="Descubre más"
                className="
                    absolute bottom-7 left-1/2 z-10
                    flex -translate-x-1/2 flex-col
                    items-center gap-3
                    text-white/70 transition-colors
                    hover:text-[var(--color-third)]
                "
            >
                <span className="
                    relative h-9 w-[22px] rounded-full
                    border-2 border-current
                ">
                    <span className="
                        absolute left-1/2 top-1.5
                        h-1.5 w-[3px] -translate-x-1/2
                        animate-[scrollDot_1.5s_infinite]
                        rounded-full bg-[var(--color-third)]
                    " />
                </span>

                <small className="
                    text-[10px] font-bold tracking-[0.2em]
                ">
                    DESCUBRE MÁS
                </small>
            </a>

            {/* =========================
                ANIMACIONES
            ========================= */}

            <style>{`
                @keyframes heroZoom {
                    from {
                        transform: scale(1.16);
                    }
                    to {
                        transform: scale(1.06);
                    }
                }

                @keyframes heroFadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(35px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .hero-reveal {
                    opacity: 0;
                    animation: heroFadeUp 0.9s ease forwards;
                }

                .hero-delay-200 {
                    animation-delay: 200ms;
                }

                .hero-delay-300 {
                    animation-delay: 300ms;
                }

                .hero-delay-400 {
                    animation-delay: 400ms;
                }

                .hero-delay-500 {
                    animation-delay: 500ms;
                }

                /* Cenizas ascendentes */

                @keyframes ashRise {
                    0% {
                        transform: translate3d(0, 0, 0) scale(0.5);
                        opacity: 0;
                    }

                    10% {
                        opacity: var(--ash-opacity, 0.7);
                    }

                    50% {
                        transform: translate3d(
                            calc(var(--drift, 20px) * -0.5),
                            -50vh,
                            0
                        ) scale(1);
                    }

                    85% {
                        opacity: 0.5;
                    }

                    100% {
                        transform: translate3d(
                            var(--drift, 20px),
                            -100vh,
                            0
                        ) scale(0.3);
                        opacity: 0;
                    }
                }

                .ash-particle {
                    --ash-opacity: 0.7;
                    animation: ashRise linear infinite;
                    will-change: transform, opacity;
                }

                @keyframes scrollDot {
                    0% {
                        opacity: 0;
                        transform: translate(-50%, 0);
                    }
                    40% {
                        opacity: 1;
                    }
                    100% {
                        opacity: 0;
                        transform: translate(-50%, 12px);
                    }
                }

                @media (max-width: 768px) {
                    .ash-particle:nth-child(n+13) {
                        display: none;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-reveal {
                        opacity: 1;
                        animation: none;
                    }

                    .ash-particle {
                        display: none;
                    }
                }
            `}</style>

        </section>
    );
};

export default Hero;