import { lazy, Suspense } from "react";
import { DefaultImage } from "../components/ui/ProfileImage";

const ProfilePicture = lazy(() =>
  import("../components/ui/ProfileImage").then((module) => ({
    default: module.ProfileImage,
  }))
);
export const Homepage = () => {
  return (
    <div className="flex-center-col min-h-screen gap-12">
      <div className="flex-center-col">
        <div className="relative h-60 w-60 flex-center">
          <Suspense fallback={<DefaultImage className="h-40 z-20" />}>
            <ProfilePicture className="h-40 p-1 z-20" />
          </Suspense>
        </div>

        <div className="text-center font-mono">
          <h2 className="text-3xl">Timilehin Olayuwa</h2>
          <small>Software Engineer</small>
        </div>
      </div>
      <p className="text-2xl px-3 font-mono">
        I&apos;m a Software Engineer with expertise in backend and frontend
        development, specializing in scalable, high performance apps using{" "}
        <span className="text-transparent bg-gradient-to-r from-[var(--primary)] via-[var{--background-light)] to-[var(--secondary)] bg-clip-text">
          JavaScript Go, and more.
        </span>
        I&apos;m passionate about AI, fintech, and edtech, creating innovative
        solutions with clean, efficient code
      </p>
    </div>
  );
};
