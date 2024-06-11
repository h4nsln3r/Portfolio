import LinkedInIcon from "../LinkedIn";
import GitHubIcon from "../Github";
import "./socialmediagroup.scss"; // Ensure the CSS file is in the same directory
import GmailIcon from "../Gmail";

const SocialMediaGroup = () => {
  return (
    <div className="socialmediagroup__container">
      <LinkedInIcon />
      <GitHubIcon />
      <GmailIcon />
    </div>
  );
};

export default SocialMediaGroup;
