export interface Career {
    id: number;
    title: string;
    field: string;
    description: string;
    skills: string[];
    average_salary: string;
    education?: string[];
    job_growth?: string;
    companies?: string[];
  }
  
  export interface CareerFilterOptions {
    searchTerm?: string;
    field?: string;
    minSalary?: number;
    skills?: string[];
  }