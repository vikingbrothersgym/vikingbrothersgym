import { useEffect, useState } from "react";
import Button from "../common/button/Button";
import { TiChevronLeft, TiChevronRight } from "react-icons/ti";
import { IoClose } from "react-icons/io5";

const Carrusel = ({ images = [] }) => {
    const [current, setCurrent] = useState(0);
    const [expanded, setExpanded] = useState(false);

    if (!images.length) return null;

    const getImage = (image) =>
        typeof image === "string"
            ? image
            : image.original || image.src || image.thumbnail;

    const getThumbnail = (image) =>
        typeof image === "string"
            ? image
            : image.thumbnail || image.original || image.src;

    const getDescription = (image) =>
        typeof image === "string"
            ? "Instalaciones Viking Brothers Gym"
            : image.description || "Instalaciones Viking Brothers Gym";

    const previous = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
    };

    const next = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const goTo = (index) => setCurrent(index);

    // Navegación con teclado en pantalla completa
    useEffect(() => {
        if (!expanded) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") setExpanded(false);
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") previous();
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [expanded]);

    const currentImage = images[current];

    return (
        <section className="relative overflow-hidden bg-[#111] py-10 sm:py-15">

            {/* Luz ambiental */}
            <div className="
                pointer-events-none absolute -left-40 top-20
                h-[450px] w-[450px] rounded-full
                bg-orange-500/[0.07] blur-[120px]
            " />

            <div className="relative mx-auto max-w-7xl px-5">

                {/* CABECERA */}

                <div className="mb-8 flex flex-col items-center text-center">

                    <span className="
                        mb-4 text-xs font-bold tracking-[0.35em]
                        text-[var(--color-third)]
                    ">
                        NUESTRAS INSTALACIONES
                    </span>

                    <h2 className="
                        my-2
                        text-4xl font-black uppercase text-white
                        sm:text-5xl md:text-6xl
                    ">
                        Más que un gimnasio
                    </h2>

                    <p className="
                        mt-5 max-w-xl text-sm leading-relaxed
                        text-gray-400 sm:text-base
                    ">
                        Donde la fuerza, la disciplina
                        y la hermandad se construyen cada día.
                    </p>

                    <div className="
                        mt-2 h-1 w-16 rounded-full
                        bg-[var(--color-third)]
                    " />

                </div>

                {/* GALERÍA PRINCIPAL */}

                <div className="
                    relative mx-auto grid max-w-6xl
                    grid-cols-1
                    sm:grid-cols-[0.7fr_5fr_0.7fr]
                    items-center gap-2 sm:gap-5
                ">
                    {/* IMAGEN ANTERIOR */}

                    <button
                        onClick={previous}
                        aria-label="Fotografía anterior"
                        className="
                            group relative hidden aspect-[3/4]
                            overflow-hidden rounded-lg opacity-40
                            transition-all duration-500
                            hover:opacity-70 sm:block
                        "
                    >
                        <img
                            src={getThumbnail(images[(current - 1 + images.length) % images.length])}
                            alt=""
                            className="
                                h-full w-full object-cover
                                grayscale transition-all duration-500
                                group-hover:scale-110 group-hover:grayscale-0
                            "
                        />
                    </button>

                    {/* IMAGEN ACTUAL */}

                    <div className="
                        group relative aspect-[16/10] min-w-0
                        overflow-hidden rounded-xl
                        border border-white/10
                        bg-[#1a1a1a]
                        shadow-[0_20px_70px_rgba(0,0,0,0.5)]
                    ">

                        <img
                            key={current}
                            src={getImage(currentImage)}
                            alt={getDescription(currentImage)}
                            onClick={() => setExpanded(true)}
                            className="
                                h-full w-full cursor-zoom-in
                                object-cover
                                animate-[galleryIn_.5s_ease]
                                transition-transform duration-700
                                group-hover:scale-[1.025]
                            "
                        />

                        {/* Degradado inferior */}

                        <div className="
                            pointer-events-none absolute inset-0
                            bg-gradient-to-t from-black/70
                            via-transparent to-black/10
                        " />

                        {/* Información de imagen */}

                        <div className="
                            absolute bottom-0 left-0 right-0
                            flex items-end justify-between
                            p-4 sm:p-7
                        ">
                            <div>
                                <span className="
                                    text-[10px] font-bold
                                    tracking-[0.25em]
                                    text-[var(--color-third)]
                                ">
                                    VIKING BROTHERS GYM
                                </span>

                                <p className="
                                    mt-1 text-sm font-semibold
                                    text-white sm:text-lg
                                ">
                                    {getDescription(currentImage)}
                                </p>
                            </div>

                            <Button
                                onClick={() => setExpanded(true)}
                                aria-label="Ampliar fotografía"
                                className="
                                    hidden h-11 w-11 items-center
                                    justify-center rounded-full
                                    backdrop-blur-md
                                    transition-all
                                    sm:flex
                                "
                            >
                                ↗
                            </Button>
                        </div>

                        {/* Controles móviles */}

                        <Button
                            onClick={previous}
                            aria-label="Fotografía anterior"
                            className="
                                !p-0
                                absolute left-3 top-1/2
                                flex h-9 w-9 -translate-y-1/2
                                items-center justify-center
                                rounded-full
                                text-xl backdrop-blur-md
                                sm:hidden
                            "
                        >
                            <TiChevronLeft size={15} />
                        </Button>

                        <Button
                            onClick={next}
                            aria-label="Fotografía siguiente"
                            className="
                                absolute right-3 top-1/2
                                flex h-9 w-9 -translate-y-1/2
                                items-center justify-center
                                rounded-full
                                text-xl backdrop-blur-md
                                sm:hidden
                            "
                        >
                            <TiChevronRight size={15} />
                        </Button>

                    </div>

                    {/* IMAGEN SIGUIENTE */}

                    <button
                        onClick={next}
                        aria-label="Fotografía siguiente"
                        className="
                            group relative hidden aspect-[3/4]
                            overflow-hidden rounded-lg opacity-40
                            transition-all duration-500
                            hover:opacity-70 sm:block
                        "
                    >
                        <img
                            src={getThumbnail(images[(current + 1) % images.length])}
                            alt=""
                            className="
                                h-full w-full object-cover
                                grayscale transition-all duration-500
                                group-hover:scale-110 group-hover:grayscale-0
                            "
                        />
                    </button>

                </div>

                {/* CONTROLES Y CONTADOR */}

                <div className="
                    mx-auto mt-8 flex max-w-6xl
                    items-center justify-between
                ">

                    <div className="
                        flex items-center gap-4
                        text-sm font-bold text-white
                    ">
                        <span className="text-2xl text-[var(--color-third)]">
                            {String(current + 1).padStart(2, "0")}
                        </span>

                        <span className="text-gray-600">
                            / {String(images.length).padStart(2, "0")}
                        </span>
                    </div>

                    <div className="flex items-center gap-3">

                        <Button
                            onClick={previous}
                            aria-label="Anterior"
                            className="
                                flex h-11 w-11 items-center
                                justify-center rounded-full
                                transition-all
                            "
                        >
                            ←
                        </Button>

                        <Button
                            onClick={next}
                            aria-label="Siguiente"
                            className="
                                flex h-11 w-11 items-center
                                justify-center rounded-full
                                transition-all
                            "
                        >
                            →
                        </Button>

                    </div>

                </div>

                {/* MINIATURAS */}

                <div className="
                    mx-auto mt-8 flex max-w-6xl
                    gap-3 overflow-x-auto pb-3
                    scrollbar-thin scrollbar-thumb-orange-500/50
                ">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => goTo(index)}
                            aria-label={`Ver fotografía ${index + 1}`}
                            aria-current={current === index ? "true" : undefined}
                            className={`
                                relative h-16 w-24 flex-shrink-0
                                overflow-hidden rounded-md
                                border-2 transition-all duration-300
                                sm:h-20 sm:w-32
                                ${current === index
                                    ? "border-[var(--color-third)] opacity-100"
                                    : "border-transparent opacity-40 hover:opacity-100"
                                }
                            `}
                        >
                            <img
                                src={getThumbnail(image)}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />
                        </button>
                    ))}
                </div>

            </div>

            {/* =========================
                MODO PANTALLA COMPLETA
            ========================= */}

            {expanded && (
                <div
                    onClick={() => setExpanded(false)}
                    className="
                        fixed inset-0 z-[100]
                        flex items-center justify-center
                        bg-black/95 p-4 backdrop-blur-xl
                        animate-[galleryIn_.3s_ease]
                    "
                >
                    {/* Imagen y controles */}
                    <div className="
                        relative flex flex-col items-center
                        w-full max-w-[85vw] sm:w-auto sm:max-w-none
                    ">

                        {/* Imagen y botón cerrar */}
                        <div className="relative inline-flex max-w-full">

                            <img
                                key={current}
                                src={getImage(currentImage)}
                                alt={getDescription(currentImage)}
                                onClick={(e) => e.stopPropagation()}
                                className="
                                    max-h-[75vh] sm:max-h-[85vh]
                                    max-w-full sm:max-w-[85vw]
                                    rounded-lg object-contain
                                    animate-[galleryIn_.3s_ease]
                                "
                            />

                            {/* Cerrar */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setExpanded(false);
                                }}
                                aria-label="Cerrar"
                                className="
                                    absolute right-1 top-1 z-20
                                    flex h-10 w-10 items-center justify-center
                                    rounded-full border border-white/30
                                    bg-black/70 text-2xl text-white
                                    backdrop-blur-md
                                    transition-all duration-300
                                    hover:bg-[var(--color-third)]
                                    hover:text-black
                                    cursor-pointer
                                "
                            >
                                <IoClose />
                            </button>

                            {/* Flecha izquierda: solo escritorio */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    previous();
                                }}
                                aria-label="Anterior"
                                className="
                                    absolute left-[-4rem] top-1/2 -translate-y-1/2
                                    hidden sm:flex
                                    h-12 w-12 items-center justify-center
                                    rounded-full border border-white/20
                                    bg-white/20 text-white
                                    backdrop-blur-md
                                    transition-all duration-300
                                    hover:bg-[var(--color-third)]
                                    hover:text-black
                                    cursor-pointer
                                "
                            >
                                <TiChevronLeft size={20} />
                            </button>

                            {/* Flecha derecha: solo escritorio */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    next();
                                }}
                                aria-label="Siguiente"
                                className="
                                    absolute right-[-4rem] top-1/2 -translate-y-1/2
                                    hidden sm:flex
                                    h-12 w-12 items-center justify-center
                                    rounded-full border border-white/20
                                    bg-white/20 text-white
                                    backdrop-blur-md
                                    transition-all duration-300
                                    hover:bg-[var(--color-third)]
                                    hover:text-black
                                    cursor-pointer
                                "
                            >
                                <TiChevronRight size={20} />
                            </button>

                        </div>

                        {/* Flechas: solo móvil */}
                        <div className="mt-5 flex items-center justify-center gap-8 sm:hidden">

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    previous();
                                }}
                                aria-label="Anterior"
                                className="
                                    flex h-12 w-12 items-center justify-center
                                    rounded-full border border-white/20
                                    bg-white/20 text-2xl text-white
                                    backdrop-blur-md
                                    active:scale-90
                                    cursor-pointer
                                "
                            >
                                <TiChevronLeft size={20} />
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    next();
                                }}
                                aria-label="Siguiente"
                                className="
                                    flex h-12 w-12 items-center justify-center
                                    rounded-full border border-white/20
                                    bg-white/20 text-2xl text-white
                                    backdrop-blur-md
                                    active:scale-90
                                    cursor-pointer
                                "
                            >
                                <TiChevronRight size={20} />
                            </button>

                        </div>

                    </div>
                </div>
            )}

            <style>{`
                @keyframes galleryIn {
                    from {
                        opacity: 0;
                        transform: scale(0.98);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
            `}</style>

        </section>
    );
};

export default Carrusel;