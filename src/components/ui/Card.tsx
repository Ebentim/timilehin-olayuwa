import clsx from "clsx";
import { FC, ReactNode } from "react";

interface CardProp {
  children: ReactNode;
  className: string;
}
export const Card: FC<CardProp> = ({ children, className }) => (
  <div
    className={clsx(
      "p-3 bg-[var(--secondary)]/20 border-[var(--secondary)]",
      className
    )}
  >
    {children}
  </div>
);
