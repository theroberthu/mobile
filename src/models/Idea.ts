export interface ValidationCriteria {
  problemClarity: number;    // 1-5: How clearly defined is the problem?
  targetAudience: number;    // 1-5: How well-defined is the target audience?
  uniqueness: number;        // 1-5: How unique is the solution?
  feasibility: number;       // 1-5: How feasible is the implementation?
  marketPotential: number;   // 1-5: How large is the market opportunity?
  revenue: number;           // 1-5: How clear is the monetization path?
}

export type ValidationStatus = 'draft' | 'validated';

export interface Idea {
  id: string;
  title: string;
  problem: string;
  solution: string;
  targetAudience: string;
  status: ValidationStatus;
  validation: ValidationCriteria | null;
  score: number | null;
  createdAt: string;
  updatedAt: string;
}

export const CRITERIA_LABELS: Record<keyof ValidationCriteria, string> = {
  problemClarity: 'Problem Clarity',
  targetAudience: 'Target Audience',
  uniqueness: 'Uniqueness',
  feasibility: 'Feasibility',
  marketPotential: 'Market Potential',
  revenue: 'Revenue Model',
};

export function calculateScore(criteria: ValidationCriteria): number {
  const values = Object.values(criteria);
  const total = values.reduce((sum, v) => sum + v, 0);
  return Math.round((total / (values.length * 5)) * 100);
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Strong';
  if (score >= 60) return 'Promising';
  if (score >= 40) return 'Needs Work';
  return 'Weak';
}

export function createEmptyIdea(id: string): Idea {
  const now = new Date().toISOString();
  return {
    id,
    title: '',
    problem: '',
    solution: '',
    targetAudience: '',
    status: 'draft',
    validation: null,
    score: null,
    createdAt: now,
    updatedAt: now,
  };
}
