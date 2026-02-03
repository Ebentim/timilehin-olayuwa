import { Button } from "../components/ui/Button";
import { ProjectCard } from "../components/ui/ProjectCard";
import { Title } from "../components/ui/Title";
import { portfolioProjects } from "../constants";

export const Portfolio = () => {
  const handleClickAction = (ref: string) => {
    window.open(ref, "_blank");
  };
  return (
    <div>
      <Title content="My Portfolio" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {portfolioProjects.map((item, i) => (
          <ProjectCard key={i} {...item}>
            <div className="flex justify-between">
              <div className="flex gap-3">
                <Button
                  text={item.github.text}
                  onClick={() => {
                    handleClickAction(item.github.href);
                  }}
                />
                <Button
                  text={item.engr.text}
                  onClick={() => {
                    handleClickAction(item.engr.href);
                  }}
                />
              </div>
              <Button text={item.spin.text} />
            </div>
          </ProjectCard>
        ))}
      </div>
    </div>
  );
};
