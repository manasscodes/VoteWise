const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function getTimeline() {
  try {
    const response = await fetch(`${API_URL}/api/timeline`);
    const data = await response.json();
    return data.phases;
  } catch (error) {
    console.error('Failed to fetch timeline:', error);
    throw error;
  }
}

export async function getVoterGuide() {
  try {
    const response = await fetch(`${API_URL}/api/voter-guide`);
    const data = await response.json();
    return data.steps;
  } catch (error) {
    console.error('Failed to fetch voter guide:', error);
    throw error;
  }
}

export async function sendChatMessage(message, history) {
  try {
    const response = await fetch(`${API_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history })
    });
    const data = await response.json();
    return data.reply;
  } catch (error) {
    console.error('Chat error:', error);
    throw error;
  }
}

export async function getQuiz() {
  try {
    const res = await fetch(`${API_URL}/api/quiz`);
    const data = await res.json();
    return data.questions;
  } catch (error) {
    console.error('Failed to fetch quiz:', error);
    throw error;
  }
}

export async function gradeQuiz(questions, answers) {
  try {
    const res = await fetch(`${API_URL}/api/quiz/grade`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questions, answers })
    });
    return await res.json();
  } catch (error) {
    console.error('Grading failed:', error);
    throw error;
  }
}

const api = {
  getTimeline,
  getVoterGuide,
  sendChatMessage,
  getQuiz,
  gradeQuiz
};

export default api;
