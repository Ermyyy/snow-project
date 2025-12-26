import { twMerge } from "tailwind-merge";
import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary'
}

export function Button({className, variant="primary", ...props}: Props) {
    return (
        <button className={twMerge(clsx("inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition",
          "shadow-soft focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent",
          variant === "primary" &&
            "bg-santa-600 text-white hover:bg-santa-500 focus:ring-santa-400",
          variant === "secondary" &&
            "bg-white/70 text-slate-800 hover:bg-white/90 focus:ring-slate-300", "backdrop-blur-md"),className)} {...props}/>
    )
}
