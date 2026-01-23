/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useContext } from "react";

import { useQuery } from "@tanstack/react-query";
import { getPracticeAllTopicsApi, getCompletedTopicsApi, toggleTopicCompletionApi } from "@/apis/practice";
import { useAuth } from "@/context/auth";

interface PracticeProviderProps {
  children?: React.ReactNode;
}

interface CompletedTopic {
  subject: string;
  book: string;
  topic: string;
  score: number;
  completedAt: Date;
  attempts?: number;
}

interface IPracticeContext {
  getSubjects: () => string[];
  getBooks: (subject: string) => string[];
  getTopics: (subject: string, book: string) => any[];
  isLoading: boolean;
  subjects: string[];
  error: Error | null;
  isInitialLoading: boolean;
  completedTopics: CompletedTopic[];
  isTopicCompleted: (subject: string, book: string, topic: string) => boolean;
  getTopicScore: (subject: string, book: string, topic: string) => number | null;
  refetchCompletedTopics: () => void;
  toggleTopicCompletion: (subject: string, book: string, topic: string, isCompleted: boolean) => Promise<void>;
}

const PracticeContext = React.createContext<IPracticeContext | null>(null);

export const PracticeProvider: React.FC<PracticeProviderProps> = ({
  children,
}) => {
  const { token } = useAuth();
  
  const { data, isLoading, error, isInitialLoading } = useQuery({
    queryKey: ['practice-topics'],
    queryFn: getPracticeAllTopicsApi,
    enabled: !!token, // Only enable query when token is available
    refetchOnWindowFocus: false,
    retry: 3,
    retryDelay: 1000,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const { data: completedTopicsData, refetch: refetchCompletedTopics } = useQuery({
    queryKey: ['completed-topics'],
    queryFn: getCompletedTopicsApi,
    enabled: !!token,
    refetchOnWindowFocus: false,
  });

  // Debug logging

  const subjects = data?.subjects || [];
  const completedTopics = completedTopicsData?.data || completedTopicsData || [];


  const getSubjects = () => {
    return subjects;
  };

  const getBooks = (subject: string) => {
    if (!data) return [];
    return data[`books_${subject}`] || [];
  };

  const getTopics = (subject: string, book: string) => {
    if (!data) return [];
    // Try exact match first
    const exactKey = `topics_${subject}_${book}`;
    if (data[exactKey]) return data[exactKey];
    
    // Try with question mark added (in case URL stripped it)
    const withQuestionMark = `topics_${subject}_${book}?`;
    if (data[withQuestionMark]) return data[withQuestionMark];
    
    // Try to find matching key with normalized book name
    const normalizeBook = (bookName: string) => bookName.toLowerCase().replace(/\s+/g, ' ').trim().replace(/[?.,;:!]+$/, '');
    const normalizedBook = normalizeBook(book);
    
    // Search through all keys to find a match
    for (const key in data) {
      if (key.startsWith(`topics_${subject}_`)) {
        const keyBook = key.replace(`topics_${subject}_`, '');
        if (normalizeBook(keyBook) === normalizedBook) {
          return data[key] || [];
        }
      }
    }
    
    return [];
  };

  const isTopicCompleted = (subject: string, book: string, topic: string) => {
    return completedTopics.some(
      (ct: CompletedTopic) => 
        ct.subject === subject && 
        ct.book === book && 
        ct.topic === topic
    );
  };

  const getTopicScore = (subject: string, book: string, topic: string) => {
    const completedTopic = completedTopics.find(
      (ct: CompletedTopic) => 
        ct.subject === subject && 
        ct.book === book && 
        ct.topic === topic
    );
    return completedTopic ? completedTopic.score : null;
  };

  const toggleTopicCompletion = async (subject: string, book: string, topic: string, isCompleted: boolean) => {
    try {
      await toggleTopicCompletionApi({
        subject,
        book,
        topic,
        isCompleted,
      });
      // Refresh the completed topics list
      refetchCompletedTopics();
    } catch (error) {
      console.error('Failed to toggle topic completion:', error);
      throw error;
    }
  };

  return (
    <PracticeContext.Provider
      value={{
        getSubjects,
        getBooks,
        getTopics,
        isLoading,
        subjects,
        error,
        isInitialLoading,
        completedTopics,
        isTopicCompleted,
        getTopicScore,
        refetchCompletedTopics,
        toggleTopicCompletion,
      }}
    >
      {children}
    </PracticeContext.Provider>
  );
};

export const usePractice = () => {
  const state = useContext(PracticeContext);
  if (!state) throw new Error(`state is undefined`);

  return state;
};
