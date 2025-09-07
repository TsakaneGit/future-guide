import { Career } from "../types/career";

/**
 * Filters careers based on multiple criteria
 */
export const filterCareers = (
  careers: Career[],
  filters: {
    searchTerm?: string;
    field?: string;
    minSalary?: number;
    skills?: string[];
  }
): Career[] => {
  return careers.filter((career) => {
    // Search term filter (checks title, field, description, and skills)
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesSearch =
        career.title.toLowerCase().includes(searchLower) ||
        career.field.toLowerCase().includes(searchLower) ||
        career.description.toLowerCase().includes(searchLower) ||
        career.skills.some((skill) =>
          skill.toLowerCase().includes(searchLower)
        );

      if (!matchesSearch) return false;
    }

    // Field filter
    if (filters.field && career.field !== filters.field) {
      return false;
    }

    // Minimum salary filter
    if (filters.minSalary) {
      const minSalary = extractNumericSalary(career.average_salary.split(' - ')[0]);
      if (minSalary < filters.minSalary) {
        return false;
      }
    }

    // Skills filter (all specified skills must be present)
    if (filters.skills && filters.skills.length > 0) {
      const hasAllSkills = filters.skills.every((skill) =>
        career.skills.some((cSkill) =>
          cSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );
      if (!hasAllSkills) return false;
    }

    return true;
  });
};

/**
 * Extracts numeric value from salary string (e.g., "R350,000" -> 350000)
 */
export const extractNumericSalary = (salaryStr: string): number => {
  const match = salaryStr.match(/\d+/g);
  if (!match) return 0;
  return parseInt(match.join(''));
};

/**
 * Sorts careers by different criteria
 */
export const sortCareers = (
  careers: Career[],
  sortBy: "salary-asc" | "salary-desc" | "title-asc" | "title-desc" | "field"
): Career[] => {
  const sorted = [...careers];

  switch (sortBy) {
    case "salary-asc":
      return sorted.sort((a, b) => {
        const aMin = extractNumericSalary(a.average_salary.split(' - ')[0]);
        const bMin = extractNumericSalary(b.average_salary.split(' - ')[0]);
        return aMin - bMin;
      });

    case "salary-desc":
      return sorted.sort((a, b) => {
        const aMax = extractNumericSalary(a.average_salary.split(' - ')[1] || a.average_salary.split(' - ')[0]);
        const bMax = extractNumericSalary(b.average_salary.split(' - ')[1] || b.average_salary.split(' - ')[0]);
        return bMax - aMax;
      });

    case "title-asc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));

    case "title-desc":
      return sorted.sort((a, b) => b.title.localeCompare(a.title));

    case "field":
      return sorted.sort((a, b) => a.field.localeCompare(b.field));

    default:
      return sorted;
  }
};

/**
 * Groups careers by their field
 */
export const groupCareersByField = (careers: Career[]): Record<string, Career[]> => {
  return careers.reduce((acc, career) => {
    if (!acc[career.field]) {
      acc[career.field] = [];
    }
    acc[career.field].push(career);
    return acc;
  }, {} as Record<string, Career[]>);
};