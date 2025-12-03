import thumbtack from "../assets/thumbtack.png";

function IntroMemo() {
  return (
    <>
      <section className="intro-memo">
        <img className="thumbtack" src={thumbtack} alt="red thumbtack" />
        <h1>Waldon's Profile</h1>
        <p className="profile-pic">Profile picture</p>
        <p>This is some of the work I am most proud of. </p>
        <div>
          <a href="www.linkedin.com/in/waldon-julien-jr"> Linkedin </a>
          <a href="https://github.com/Waldonjulien"> GitHub </a>
        </div>
      </section>
    </>
  );
}

export default IntroMemo;
