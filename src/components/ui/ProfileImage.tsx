import clsx from "clsx";
import { FC } from "react";

interface ImageProp {
  className: string;
}

export const DefaultImage: FC<ImageProp> = ({ className }) => (
  <img
    src="/default"
    className={clsx(
      "border-4 border-[var(--secondary)] rounded-full aspect-squareg",
      className
    )}
  />
);

export const ProfileImage: FC<ImageProp> = ({ className }) => {
  return (
    <div
      className={clsx(
        "relative bg-[var(--primary)] rounded-full aspect-square profile-image-shadow",
        className
      )}
    >
      <img
        src="/timilehin-3.png"
        alt="timilehin Olayuwa"
        className="rounded-full h-full w-full contrast-[1.5] brightness-[0.9] saturate-[1.1]"
      />
      <div className="absolute inset-0 rounded-full bg-[var(--primary)]/30" />
    </div>
  );
};
