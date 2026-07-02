import { useState } from "react";
import headshot from "../assets/headshot.jpg";

function About() {
  const [showMore, setShowMore] = useState(false);

  function handleToggle() {
    setShowMore(!showMore);
  }

  return (
  <section id="about" className="about-section">
    <div className="about-container">

      <img
        src={headshot}
        alt="Professional headshot of Shannon Rifkin"
        className="headshot"
      />

      <div className="about-content">

        <h2>About Me</h2>

        <p>
          I'm currently pursuing an Associate Degree in Web Development at Wake Technical Community College, where I'm building a strong foundation in frontend and full-stack development. I enjoy creating responsive, user-friendly websites and continue expanding my skills HTML, CSS, Javascript, React, UX Design and more.
        </p>

        <button onClick={handleToggle}>
          {showMore ? "Show Less" : "Show More"}
        </button>

        {showMore && (
          <p>
            I enjoy building projects that help me grow as a developer and
            continue expanding my knowledge of frontend and full-stack
            development. I am currently strengthening my React skills while
            building responsive, accessible web applications.
          </p>
        )}

      </div>

    </div>
  </section>
);
}

export default About;