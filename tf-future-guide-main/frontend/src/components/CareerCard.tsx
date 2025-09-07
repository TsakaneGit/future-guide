import React from "react"
import { Career } from "../interfaces/Career"
import "../styles/components/CareerCard.css";

interface CareerProps {
  career: Career
}

const CareerCard: React.FC<CareerProps> = ({ career }) => {
  return (
    <div className="career-card">
      <h2 className="card-title">{career.title}</h2>
      <p className="card-description">{career.description}</p>
      <div className="card-details">
        <h2 className="skills-heading">Skills needed</h2>
        <ul className="skills-list">
          {career.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <span className="salary">Salary: {career.average_salary}</span>
        <span className="demand">Demand: {career.job_growth}</span>
      </div>
    </div>
  )
}

export default CareerCard