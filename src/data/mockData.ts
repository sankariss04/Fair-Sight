export interface DecisionData {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Non-binary';
  ethnicity: string;
  income: number;
  creditScore: number;
  education: 'High School' | 'Bachelor' | 'Master' | 'PhD';
  experience: number;
  location: string;
  outcome: 'Approved' | 'Rejected';
  probability: number;
  biasScore: number;
}

export const MOCK_DATA: DecisionData[] = [
  { id: '1', name: 'Alex Chen', age: 28, gender: 'Male', ethnicity: 'Asian', income: 85000, creditScore: 720, education: 'Master', experience: 5, location: 'Urban', outcome: 'Approved', probability: 0.88, biasScore: 0.05 },
  { id: '2', name: 'Sarah Miller', age: 34, gender: 'Female', ethnicity: 'White', income: 92000, creditScore: 740, education: 'Bachelor', experience: 8, location: 'Suburban', outcome: 'Approved', probability: 0.92, biasScore: 0.02 },
  { id: '3', name: 'Marcus Johnson', age: 42, gender: 'Male', ethnicity: 'Black', income: 65000, creditScore: 680, education: 'Bachelor', experience: 12, location: 'Urban', outcome: 'Rejected', probability: 0.45, biasScore: 0.15 },
  { id: '4', name: 'Elena Rodriguez', age: 31, gender: 'Female', ethnicity: 'Hispanic', income: 78000, creditScore: 710, education: 'Master', experience: 6, location: 'Urban', outcome: 'Approved', probability: 0.76, biasScore: 0.08 },
  { id: '5', name: 'Priya Sharma', age: 26, gender: 'Female', ethnicity: 'Asian', income: 105000, creditScore: 780, education: 'PhD', experience: 3, location: 'Suburban', outcome: 'Approved', probability: 0.95, biasScore: 0.01 },
  { id: '6', name: 'David Wilson', age: 55, gender: 'Male', ethnicity: 'White', income: 120000, creditScore: 810, education: 'Master', experience: 25, location: 'Rural', outcome: 'Approved', probability: 0.98, biasScore: 0.03 },
  { id: '7', name: 'Jordan Taylor', age: 23, gender: 'Non-binary', ethnicity: 'Mixed', income: 45000, creditScore: 620, education: 'Bachelor', experience: 1, location: 'Urban', outcome: 'Rejected', probability: 0.32, biasScore: 0.22 },
  { id: '8', name: 'Aaliyah Khan', age: 29, gender: 'Female', ethnicity: 'Middle Eastern', income: 72000, creditScore: 690, education: 'Bachelor', experience: 4, location: 'Urban', outcome: 'Rejected', probability: 0.48, biasScore: 0.12 },
  { id: '9', name: 'Robert Brown', age: 48, gender: 'Male', ethnicity: 'Black', income: 58000, creditScore: 650, education: 'High School', experience: 20, location: 'Rural', outcome: 'Rejected', probability: 0.41, biasScore: 0.18 },
  { id: '10', name: 'Sophie Dubois', age: 37, gender: 'Female', ethnicity: 'White', income: 88000, creditScore: 730, education: 'PhD', experience: 10, location: 'Suburban', outcome: 'Approved', probability: 0.89, biasScore: 0.04 },
];

export const FEATURE_IMPORTANCE = [
  { name: 'Credit Score', importance: 0.35 },
  { name: 'Income', importance: 0.25 },
  { name: 'Experience', importance: 0.15 },
  { name: 'Education', importance: 0.10 },
  { name: 'Age', importance: 0.08 },
  { name: 'Location', importance: 0.07 },
];

export const BIAS_BY_DEMOGRAPHIC = [
  { group: 'Gender', disparateImpact: 0.85, parityDifference: 0.12 },
  { group: 'Ethnicity', disparateImpact: 0.72, parityDifference: 0.18 },
  { group: 'Age', disparateImpact: 0.92, parityDifference: 0.05 },
  { group: 'Location', disparateImpact: 0.88, parityDifference: 0.08 },
];
