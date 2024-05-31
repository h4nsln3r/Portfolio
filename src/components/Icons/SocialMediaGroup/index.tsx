import LinkedInIcon from "../LinkedIn";
import GitHubIcon from "../Github";
import "./socialmediagroup.scss"; // Ensure the CSS file is in the same directory

const SocialMediaGroup = () => {
  return (
    <div className="socialmediagroup__container">
      <LinkedInIcon />
      <GitHubIcon />
    </div>
  );
};

export default SocialMediaGroup;
