import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Idea, ValidationCriteria, calculateScore } from '../models/Idea';

const STORAGE_KEY = 'idea-validator:ideas';

interface IdeasContextValue {
  ideas: Idea[];
  loading: boolean;
  addIdea: (idea: Idea) => void;
  updateIdea: (id: string, updates: Partial<Idea>) => void;
  deleteIdea: (id: string) => void;
  validateIdea: (id: string, criteria: ValidationCriteria) => void;
  getIdea: (id: string) => Idea | undefined;
}

const IdeasContext = createContext<IdeasContextValue | null>(null);

export function IdeasProvider({ children }: { children: React.ReactNode }) {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        setIdeas(JSON.parse(raw));
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
    }
  }, [ideas, loading]);

  const addIdea = useCallback((idea: Idea) => {
    setIdeas((prev) => [idea, ...prev]);
  }, []);

  const updateIdea = useCallback((id: string, updates: Partial<Idea>) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === id
          ? { ...idea, ...updates, updatedAt: new Date().toISOString() }
          : idea
      )
    );
  }, []);

  const deleteIdea = useCallback((id: string) => {
    setIdeas((prev) => prev.filter((idea) => idea.id !== id));
  }, []);

  const validateIdea = useCallback((id: string, criteria: ValidationCriteria) => {
    const score = calculateScore(criteria);
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === id
          ? {
              ...idea,
              validation: criteria,
              score,
              status: 'validated' as const,
              updatedAt: new Date().toISOString(),
            }
          : idea
      )
    );
  }, []);

  const getIdea = useCallback(
    (id: string) => ideas.find((idea) => idea.id === id),
    [ideas]
  );

  return (
    <IdeasContext.Provider
      value={{ ideas, loading, addIdea, updateIdea, deleteIdea, validateIdea, getIdea }}
    >
      {children}
    </IdeasContext.Provider>
  );
}

export function useIdeas() {
  const ctx = useContext(IdeasContext);
  if (!ctx) {
    throw new Error('useIdeas must be used within an IdeasProvider');
  }
  return ctx;
}
