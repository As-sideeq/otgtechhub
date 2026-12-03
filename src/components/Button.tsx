import { type ReactNode, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  tone?: "onLight" | "onDark";
  type?: "button" | "submit";
  magnetic?: boolean;
  icon?: boolean;
  className?: string;
  disabled?: boolean;
};

export function Button({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  tone = "onLight",
  type = "button",
  magnetic = false,
  icon = false,
  className = "",
  disabled,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const base =
    "relative inline-flex items-center gap-2 h-12 px-6 text-[13px] font-semibold tracking-wide font-sans rounded transition-all duration-300 ease-instrument select-none hover:scale-[1.035] active:scale-[0.97] hover:shadow-md";

  const styles = {
    primary:
      tone === "onDark"
        ? "bg-brass text-ink hover:bg-brass-light"
        : "bg-ink text-vellum hover:bg-ink-light",
    secondary:
      tone === "onDark"
        ? "border border-hairline-dark text-vellum hover:border-brass hover:text-brass"
        : "border border-ink/25 text-ink hover:border-brass hover:text-brass-dark",
    ghost:
      tone === "onDark" ? "text-vellum hover:text-brass-light" : "text-ink hover:text-brass-dark",
  };

  function handleMove(e: React.MouseEvent) {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.5;
    setOffset({ x, y });
  }
  function handleLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className="inline-block"
    >
      <span className={`${base} ${styles[variant]} ${className} ${disabled ? "opacity-50 pointer-events-none" : ""}`}>
        {children}
        {icon && <ArrowUpRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5" />}
      </span>
    </motion.div>
  );

  if (to) {
    return (
      <Link to={to} className="group inline-block" aria-disabled={disabled}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className="group inline-block" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className="group inline-block">
      {content}
    </button>
  );
}
