import clsx from "clsx";
import { FC, ReactNode } from "react";

type BannerTypes = {
  type?: "a" | "b" | "c";
};
interface BannerProps extends BannerTypes {
  children: ReactNode;
  className?: string;
  src?: string;
  alt?: string;
}
export const Banner: FC<BannerProps> = ({
  alt,
  src,
  type = "a",
  className,
  children,
}) => {
  return (
    <div
      className={clsx(
        "bg-[var(--secondary)]/20 border-[var(--secondary)] px-6 py-3 flex justify-between items-center gap-4 h-40 rounded",
        className
      )}
    >
      {type !== "b" && (
        <img
          src={src}
          alt={alt}
          className="h-28 aspect-square rounded-full profile-image-shadow"
        />
      )}
      {type !== "c" && <div className="h-28">{children}</div>}
    </div>
  );
};
