import clsx from "clsx";
import { FC, MouseEventHandler } from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  href?: string;
  text: string;
}
export const Button: FC<ButtonProps> = ({ href, text, onClick }) => {
  return (
    <div
      className={clsx(
        "text-[var(--secondary)] hover:text-[var(--background-light)]",
        href
          ? "bg-transparent"
          : "relative bg-[var(--secondary)] hover:bg-[var(--background-light)] py-1.5 px-2.5 w-fit"
      )}
    >
      {href ? (
        <Link to={href}>{text}</Link>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className="absolute -top-0.5 -left-0.5 bg-[var(--background-light)] hover:bg-[var(--secondary)] font-medium text-base px-2 py-1 first-letter:uppercase"
        >
          {text}
        </button>
      )}
      <p className="invisible">{text}</p>
    </div>
  );
};
