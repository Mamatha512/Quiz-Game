const quizQuestions = [
  {
    question: "Which planet is known as the Red Planet?",
    answers: { a: "Earth", b: "Mars", c: "Jupiter" },
    correctAnswer: "b"
  },
  {
    question: "What is the capital city of Japan?",
    answers: { a: "Beijing", b: "Tokyo", c: "Seoul" },
    correctAnswer: "b"
  },
  {
    question: "Which is the largest mammal in the world?",
    answers: { a: "African Elephant", b: "Blue Whale", c: "Giraffe" },
    correctAnswer: "b"
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    answers: { a: "William Shakespeare", b: "Charles Dickens", c: "Mark Twain" },
    correctAnswer: "a"
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    answers: { a: "Oxygen", b: "Carbon Dioxide", c: "Nitrogen" },
    correctAnswer: "b"
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    answers: { a: "Osmium", b: "Oxygen", c: "Oxide" },
    correctAnswer: "b"
  },
  {
    question: "What is the fastest land animal?",
    answers: { a: "Cheetah", b: "Leopard", c: "Horse" },
    correctAnswer: "a"
  },
  {
    question: "Which ocean is the largest?",
    answers: { a: "Atlantic Ocean", b: "Indian Ocean", c: "Pacific Ocean" },
    correctAnswer: "c"
  }
];

function buildQuiz() {
  const output = [];
  quizQuestions.forEach((currentQuestion, questionNumber) => {
    const answers = [];
    for (letter in currentQuestion.answers) {
      answers.push(
        `<label>
          <input type="radio" name="question${questionNumber}" value="${letter}">
          ${letter} :
          ${currentQuestion.answers[letter]}
        </label>`
      );
    }
    output.push(
      `<div class="question">${currentQuestion.question}</div>
      <div class="answers">${answers.join("")}</div>`
    );
  });
  document.getElementById("quiz").innerHTML = output.join("");
}

function showResults() {
  const answerContainers = document.querySelectorAll(".answers");
  let numCorrect = 0;
  quizQuestions.forEach((currentQuestion, questionNumber) => {
    const answerContainer = answerContainers[questionNumber];
    const selector = `input[name=question${questionNumber}]:checked`;
    const userAnswer = (answerContainer.querySelector(selector) || {}).value;
    if (userAnswer === currentQuestion.correctAnswer) {
      numCorrect++;
      answerContainer.style.color = "green";
    } else {
      answerContainer.style.color = "red";
    }
  });
  document.getElementById("results").innerHTML = `You got ${numCorrect} out of ${quizQuestions.length} correct.`;
}

document.getElementById("submit").addEventListener("click", showResults);

buildQuiz();