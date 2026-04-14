import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Card({ children, className }) {
  return (
    <div className={cn("glass rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl", className)}>
      {children}
    </div>
  );
}
