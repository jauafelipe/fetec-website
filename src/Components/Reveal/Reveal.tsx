import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type ElementType,
    type MouseEvent,
    type ReactNode,
} from "react";

type RevealProps = {
    children: ReactNode;
    className?: string;
    /** Atraso da entrada em ms — usado para o stagger dos cards. */
    delay?: number;
    /** Brilho que segue o mouse dentro do elemento (spotlight). */
    spotlight?: boolean;
    as?: ElementType;
};

/**
 * Reveal on scroll reutilizável: fade + subida suave quando o elemento
 * entra na tela (IntersectionObserver, uma vez só). Depois que a entrada
 * termina, a classe `is-settled` remove o atraso para o hover responder
 * sem delay. Com prefers-reduced-motion, o CSS mostra tudo direto.
 */
export const Reveal = ({
    children,
    className = "",
    delay = 0,
    spotlight = false,
    as: Tag = "div",
}: RevealProps) => {
    const ref = useRef<HTMLElement | null>(null);
    const [visible, setVisible] = useState(false);
    const [settled, setSettled] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (
            typeof IntersectionObserver === "undefined" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            setVisible(true);
            setSettled(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!visible || settled) return;
        const timer = window.setTimeout(() => setSettled(true), delay + 900);
        return () => window.clearTimeout(timer);
    }, [visible, settled, delay]);

    const frame = useRef(0);
    const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
        if (!spotlight || frame.current) return;
        const el = event.currentTarget;
        const { clientX, clientY } = event;
        frame.current = requestAnimationFrame(() => {
            frame.current = 0;
            const rect = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${clientX - rect.left}px`);
            el.style.setProperty("--my", `${clientY - rect.top}px`);
        });
    };

    const classes = [
        "reveal",
        spotlight ? "spotlight" : "",
        visible ? "is-visible" : "",
        settled ? "is-settled" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <Tag
            ref={ref}
            className={classes}
            style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
            onMouseMove={spotlight ? handleMouseMove : undefined}
        >
            {children}
        </Tag>
    );
};
