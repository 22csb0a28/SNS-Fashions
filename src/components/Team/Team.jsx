import React from "react";
import "./Team.css";
import member1 from "../../assets/member 1.png";
import member2 from "../../assets/member 2.png";
import member3 from "../../assets/member 3.png";

const Team = () => {
  return (
    <div id="Team" className="team-section">
      <h2 className="team-title">Our Team</h2>
      <div className="team-container">
        {/* Member 1 */}
        <div className="team-card">
          <img src={member1} alt="Karampudi Swetha Sri" />
          <h3>Karampudi Swetha Sri</h3>
          <p>
            "I believe fashion is a language of self-expression. At SNS-FASHIONS,
            I aim to help people feel confident and stylish every day."
          </p>
          <a href="https://www.linkedin.com/in/swetha-karampudi/" className="btn-linkedin">
            Connect on LinkedIn
          </a>
        </div>

        {/* Member 2 */}
        <div className="team-card">
          <img src={member2} alt="Naveen Kumar" />
          <h3>Naveen Kumar</h3>
          <p>
            "Style should be for everyone. With SNS-FASHIONS, I want to create
            trendy, affordable, and unique clothing that connects with today's
            generation."
          </p>
          <a href="https://www.linkedin.com/in/naveen-kumar-seggam-3a98b6362/" className="btn-linkedin">
            Connect on LinkedIn
          </a>
        </div>

        {/* Member 3 */}
        <div className="team-card">
          <img src={member3} alt="Shivaram Rathod" />
          <h3>Shivaram Rathod</h3>
          <p>
            "Fashion isn’t just about trends, it’s about impact. Through
            SNS-FASHIONS, I want to deliver designs that are classy, customizable,
            and meaningful."
          </p>
          <a href="https://www.linkedin.com/in/shivaram-rathod-387a982a3/" className="btn-linkedin">
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default Team;
