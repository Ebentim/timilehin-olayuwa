import { Banner } from "../components/ui/Banner";
import { Card } from "../components/ui/Card";
import { myServices } from "../constants";

export const Services = () => {
  return (
    <div id="services">
      <Banner src="/timilehin-2.jpg" alt="Timilehin Olayuwa">
        <p>From web app to all kinds of backend, I have got you covered</p>
      </Banner>
      <div className="mt-4 space-y-4">
        {myServices.map(({ service, summary, image }, i) => (
          <Card
            key={i}
            className="grid grid-cols-[100px_1fr] gap-3 max-h-40 border-2 border-[var(--secondary)] rounded-lg"
          >
            <img
              src={image || "/timilehin-1.jpg"}
              alt="web application development"
              className="w-full aspect-square rounded"
            />
            <div>
              <h3 className="font-bold text-xl">{service}</h3>
              <p>{summary}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
