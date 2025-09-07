//import React from "react";
import "../styles/components/secondaryAboutNavbar.css";
import SecondaryNavbar from "../components/secondaryHomeNavbar";
import { Lightbulb, Target, Star } from "lucide-react";
import team from "../data/teamMember.json";

const About = () => {
  return (
    <div>
      <SecondaryNavbar />

      <section className="about py-5" id="home">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 className="display-4 fw-bold  mb-3">
              About 
            </h1>
            <p className="lead mb-4">
              
              We are dedicated to empowering the youth of South Africa with the knowledge and resources they need 
              to make informed career decisions. Our platform aims to bridge the gap between aspiration and opportunity,
              guiding students and career changers towards fulfilling and impactful paths in STEM fields. We believe 
              in a future where every young person has the chance to discover their potential and contribute to the growth 
              of our nation.
            </p>
            
          </div>

       
          <div className="col-lg-6">
            <div className="position-relative">
              
                <img src="https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Software Development Team"  
                className="img-fluid rounded shadow"
                />
              <div className="position-absolute top-0 end-0 bg-primary text-white p-3 rounded-circle shadow-lg mt-3 me-3">

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

      <div className="section-flex" id="purpose">
        <div className="section-box">
          <Target size={40} color="#00c698" />
          <h2>Purpose</h2>
          <p>
              Our platform is designed to support high school learners, tertiary students, and adults considering a 
              career change. We aim to simplify career decisions by offering accurate, inspiring, and easy-to-understand 
              career information.
          </p>
        </div>
        <div className="section-box" id="vision">
          <Star size={40} color="#00c698" />
          <h2>Vision</h2>
          <p>
          To become South Africa's leading online STEM career guidance platform that 
          empowers underserved youth with knowledge to build successful futures.
          </p>
        </div>
        <div className="section-box" id="mission">
          <Lightbulb size={40} color="#00c698" />
          <h2>Mission</h2>
          <p>
            Our mission is to close the information gap in career decision-making by providing a user-friendly platform that introduces
            users to high-demand careers in Science, Technology, Engineering, 
            and Mathematics (STEM), and supports them with resources, guidance, and mentorship
          </p>
        </div>
      </div>

     
        
      <h2 className="team-title" id="meetOurTeam">Meet Our Team</h2>

          <div id="team" className="team-grid">
              {team.map((member) => (
            <div key={member.name} className="team-card">
          <img src={member.image} alt={member.name} />
          <h3>{member.name}</h3>  
      
    </div>
  ))}
</div>
</div>
  );
};

export default About;







 
