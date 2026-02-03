import { FC } from "react";

interface Content {
  content: string;
}
export const Title: FC<Content> = ({ content }) => (
  <h3 className="text-2xl font-bold">{content}</h3>
);
