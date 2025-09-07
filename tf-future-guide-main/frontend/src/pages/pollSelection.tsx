import CareerPoll from './Pollgame';
import '../styles/components/pollSelection.css';

const CareerPollSection = () => {
  return (
    <div className="poll-section-container">
      <div className="poll-content-wrapper">
        <h2 className="poll-section-title">Career Insights</h2>
        <p className="poll-section-description">Share your preferences and compare with community results</p>
        
        <div className="poll-grid-container">
          <div className="poll-grid">
            <div className="poll-card">
              <CareerPoll
                pollKey="career_interest"
                storageKey="careerPollVote"
              />
            </div>
            <div className="poll-card">
              <CareerPoll
                pollKey="engineering_interest"
                storageKey="pollEngineering"
              />
            </div>
            <div className="poll-card">
              <CareerPoll
                pollKey="data_skills"
                storageKey="pollDataSkills"
              />
            </div>
            <div className="poll-card">
              <CareerPoll
                pollKey="tech_job_day"
                storageKey="pollTryJob"
              />
            </div>
            <div className="poll-card">
              <CareerPoll
                pollKey="learning_resource"
                storageKey="pollLearning"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerPollSection;