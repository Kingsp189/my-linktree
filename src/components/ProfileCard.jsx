import profilePhoto from "../assets/profile.jpg";

// Show Shaurya's portrait, name, and short profile description.
function ProfileCard() {
  return (
    <header className="profile-card">
      <img
        className="profile-card__image"
        src={profilePhoto}
        alt="Portrait photo of Shaurya"
        width="144"
        height="144"
      />
      <h1 className="profile-card__name">Shaurya</h1>
      <p className="profile-card__description">
        Full-stack developer in training, building clean and responsive
        websites while learning modern web technologies.
      </p>
    </header>
  );
}

export default ProfileCard;
