// Web Development I - Lab Assignment 4
// Prompt Quizzer - A Quiz Game

// Array of quiz questions and their correct answers
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Who is the President of Russia?", answer: "Putin" },
  { question: "Which language is used for web development?", answer: "javascript" },
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which company developed JavaScript's original browser implementation?", answer: "netscape" },
  { question: "Which symbol is used for a single-line comment in JavaScript?", answer: "//" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize the score

  // Loop through all questions one by one
  for (let i = 0; i < quizQuestions.length; i++) {
    // Ask the current question and collect the user's answer
    const userAnswer = prompt(
      `Question ${i + 1} of ${quizQuestions.length}\n\n${quizQuestions[i].question}`
    );

    // Stop safely if the participant presses Cancel
    if (userAnswer === null) {
      alert("Quiz cancelled. Your current score is " + score + ".");
      return;
    }

    // Convert the answer to lowercase and remove extra spaces
    const normalizedAnswer = userAnswer.toLowerCase().trim();

    // Check whether the answer is correct
    if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert("Incorrect!\nThe correct answer is: " + quizQuestions[i].answer);
    }
  }

  // Display the final score
  alert(
    "Quiz completed!\nYour final score is " +
    score +
    " out of " +
    quizQuestions.length +
    "."
  );

  console.log("Quiz completed. Final score: " + score + "/" + quizQuestions.length);
}

// Start the quiz
runQuiz();
