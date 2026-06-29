import "./card.css"
const Card = ({userName,profilePic,profileUrl}) => {
  return (
    <>
      <div className="card">
        <img
          src={profilePic}
          alt="userimage" className="profile-image"
        />
        <h2>{userName}</h2>
        <a href={profileUrl} className="profile-btn" target="_blank">Visit Profile</a>
      </div>
     
    </>
  );
};
export default Card;
