import { calculateScore, getScoreLabel, createEmptyIdea, ValidationCriteria } from '../Idea';

describe('calculateScore', () => {
  it('returns 100 for all 5s', () => {
    const criteria: ValidationCriteria = {
      problemClarity: 5,
      targetAudience: 5,
      uniqueness: 5,
      feasibility: 5,
      marketPotential: 5,
      revenue: 5,
    };
    expect(calculateScore(criteria)).toBe(100);
  });

  it('returns 20 for all 1s', () => {
    const criteria: ValidationCriteria = {
      problemClarity: 1,
      targetAudience: 1,
      uniqueness: 1,
      feasibility: 1,
      marketPotential: 1,
      revenue: 1,
    };
    expect(calculateScore(criteria)).toBe(20);
  });

  it('returns 60 for all 3s', () => {
    const criteria: ValidationCriteria = {
      problemClarity: 3,
      targetAudience: 3,
      uniqueness: 3,
      feasibility: 3,
      marketPotential: 3,
      revenue: 3,
    };
    expect(calculateScore(criteria)).toBe(60);
  });
});

describe('getScoreLabel', () => {
  it('returns Strong for scores >= 80', () => {
    expect(getScoreLabel(80)).toBe('Strong');
    expect(getScoreLabel(100)).toBe('Strong');
  });

  it('returns Promising for scores >= 60', () => {
    expect(getScoreLabel(60)).toBe('Promising');
    expect(getScoreLabel(79)).toBe('Promising');
  });

  it('returns Needs Work for scores >= 40', () => {
    expect(getScoreLabel(40)).toBe('Needs Work');
    expect(getScoreLabel(59)).toBe('Needs Work');
  });

  it('returns Weak for scores < 40', () => {
    expect(getScoreLabel(39)).toBe('Weak');
    expect(getScoreLabel(0)).toBe('Weak');
  });
});

describe('createEmptyIdea', () => {
  it('creates an idea with the given id and draft status', () => {
    const idea = createEmptyIdea('test-id');
    expect(idea.id).toBe('test-id');
    expect(idea.status).toBe('draft');
    expect(idea.title).toBe('');
    expect(idea.validation).toBeNull();
    expect(idea.score).toBeNull();
  });
});
