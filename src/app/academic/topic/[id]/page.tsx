import React from "react";
import { getTopicById } from "@/lib/academic/data";
import TopicContent from "./TopicContent";
import { PYQ, Flashcard, QuizQuestion } from "@/lib/academic/types";

export default async function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const topicId = resolvedParams.id;
  
  const data = await getTopicById(topicId);

  if (!data) {
    return (
      <div className="flex items-center justify-center h-full">
        <h1 className="text-2xl font-bold">Topic not found</h1>
      </div>
    );
  }

  const { topic, subject, chapter, unit } = data;

  // Filter root arrays by topicId
  const pyqs = (subject.pyqs || []).filter((p: PYQ) => p.topicId === topic.id);
  const flashcards = (subject.flashcards || []).filter((f: Flashcard) => f.topicId === topic.id);
  const quizQuestions = (subject.quizBank || []).filter((q: QuizQuestion) => q.topicId === topic.id);

  return (
    <TopicContent 
      topic={topic}
      subject={subject}
      chapter={chapter}
      unit={unit}
      pyqs={pyqs}
      flashcards={flashcards}
      quizQuestions={quizQuestions}
    />
  );
}
