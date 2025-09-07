import React, { useEffect, useState } from 'react';
import pollData from '../data/polls.json';
import '../styles/components/PollGame.css';

type Option = {
  id: number;
  label: string;
  votes: number;
};

type PollKeys = 'career_interest' | 'engineering_interest' | 'data_skills' | 'tech_job_day' | 'learning_resource';

interface CareerPollProps {
  pollKey: PollKeys;
  storageKey: string;
}

const CareerPoll: React.FC<CareerPollProps> = ({ pollKey, storageKey }) => {
  const [options, setOptions] = useState<Option[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [voted, setVoted] = useState(false);
  const [question, setQuestion] = useState<string>('');
  const [fadeIn, setFadeIn] = useState(false);
  const [resultsLoaded, setResultsLoaded] = useState(false);

  useEffect(() => {
    const vote = localStorage.getItem(storageKey);
    if (vote) setVoted(true);
    
    const poll = pollData[pollKey];
    if (poll) {
      setQuestion(poll.question);
      setOptions(poll.options);
    } else {
      console.error(`Poll with key "${pollKey}" not found.`);
    }
    
    // Add fade-in animation effect
    setTimeout(() => setFadeIn(true), 100);
  }, [pollKey, storageKey]);

  const handleVote = () => {
    if (selected === null || voted) return;
    
    // Animate out the voting interface
    setFadeIn(false);
    
    setTimeout(() => {
      const updated = options.map(opt =>
        opt.id === selected ? { ...opt, votes: opt.votes + 1 } : opt
      );
      
      setOptions(updated);
      setVoted(true);
      localStorage.setItem(storageKey, String(selected));
      
      // Trigger results animation
      setTimeout(() => {
        setResultsLoaded(true);
        setFadeIn(true);
      }, 300);
    }, 300);
  };

  const handleCloseResults = () => {
    setFadeIn(false);
    
    setTimeout(() => {
      setVoted(false);
      setSelected(null);
      setResultsLoaded(false);
      localStorage.removeItem(storageKey);
      
      setTimeout(() => setFadeIn(true), 300);
    }, 300);
  };

  const totalVotes = options.reduce((acc, opt) => acc + opt.votes, 0);

  return (
    <div className="poll-container" id="PollGame">
      <h2 className="poll-question">{question}</h2>
      
      {!voted ? (
        <div className="poll-voting-section">
          {options.map(opt => (
            <label key={opt.id} className={`poll-option ${selected === opt.id ? 'selected' : ''}`}>
              <input
                type="radio"
                name={storageKey}
                value={opt.id}
                checked={selected === opt.id}
                onChange={() => setSelected(opt.id)}
              />
              {opt.label}
            </label>
          ))}
          
          <button
            onClick={handleVote}
            disabled={selected === null}
            className="vote-button"
          >
            Submit Vote
          </button>
        </div>
      ) : (
        <div className={`poll-results-section ${resultsLoaded ? 'results-loaded' : ''}`}>
          {options.map((opt, index) => {
            const percent = ((opt.votes / (totalVotes || 1)) * 100).toFixed(1);
            const delay = index * 150; // Stagger animation
            
            return (
              <div key={opt.id} className="result-item" style={{ animationDelay: `${delay}ms` }}>
                <div>
                  <strong>{opt.label}</strong>
                  {selected === opt.id && <span className="your-vote-badge">Your Vote</span>}
                </div>
                <div className="result-bar-wrapper">
                  <div
                    className="result-bar-fill"
                    style={{ 
                      width: `${percent}%`,
                      transitionDelay: `${delay + 200}ms`
                    }}
                  />
                </div>
                <div className="result-percentage">{percent}% ({opt.votes} votes)</div>
              </div>
            );
          })}
          
          <p className="thank-you">Thanks for participating!</p>
          
          <div className="poll-stats">
            <span>Total votes: {totalVotes}</span>
          </div>
          
          <button onClick={handleCloseResults} className="close-button">
            Vote Again
          </button>
        </div>
      )}
    </div>
  );
};

export default CareerPoll;
