import { FC, ReactNode } from "react";
import { Card } from "./Card";

interface Project {
  src: string;
  name: string;
  description: string;
  children: ReactNode;
}
export const ProjectCard: FC<Project> = ({
  src,
  name,
  description,
  children,
}) => {
  return (
    <Card className="flex flex-col gap-3 rounded-lg">
      <img src={src} alt={name} className="aspect-video rounded-lg" />
      <div>
        <h6 className="font-bold capitalize text base">{name}</h6>
        <p className="text-xs font-medium first-letter:uppercase">
          {description}
        </p>
      </div>
      {children}
    </Card>
  );
};
