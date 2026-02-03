import { Card } from "../components/ui/Card";
import { ProfileImage } from "../components/ui/ProfileImage";
import { Title } from "../components/ui/Title";

export const Aboutpage = () => {
  return (
    <div className="space-y-4">
      <Title content="About Me" />
      <Card className="flex justify-center items-center">
        <ProfileImage className="profile-image-shadow h-40" />
      </Card>
      <div>
        <h4>Bio</h4>
        <Card className="text-lg">
          <p>My Bio</p>
        </Card>
      </div>
      <div>
        <h4>Education</h4>
        <Card className="text-lg">
          <p>My Education</p>
        </Card>
      </div>
      <div>
        <h4>Employment History</h4>
        <Card className="text-lg">
          <p>My Employment History</p>
        </Card>
      </div>
    </div>
  );
};
