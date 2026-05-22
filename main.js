const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];


const startbutton = document.getElementById("btn");
const Question = document.getElementById("question");
const scoreText = document.querySelector("span");
const answerContainer = document.getElementById("answerContainer");
const resultText = document.getElementById("resultText");
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const restartbtn = document.getElementById("btn-2");
let score = 0;
let currentIndex = 0;

startbutton.addEventListener("click", startQuiz);

function startQuiz(){
     score = 0
     currentIndex = 0
     scoreText.textContent = "0"
     startScreen.style.display = "none";
     quizScreen.style.display = "flex";
     showQuestion();
}

function showQuestion(){
    answerContainer.innerHTML = "";
    const current = quizQuestions[currentIndex];
    Question.textContent = current.question;

    current.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text
        button.dataset.correct = answer.correct;
        button.addEventListener("click", selector);
        answerContainer.appendChild(button);
        
    });
}

function selector(e){
    const isclicked  = e.target;
    const isCorrect  = isclicked.dataset.correct === "true";
    
    const buttons = answerContainer.querySelectorAll('button');

    buttons.forEach(button => {
        button.disabled = true;
        if(button.dataset.correct === "true"){
             button.style.backgroundColor = "green";
          }

    });
    if(!isCorrect){
        isclicked.style.backgroundColor = "red";
    }

    if(isCorrect){
        score++;
        scoreText.textContent = score;
    }

    MoveON()
}

function MoveON(){
    setTimeout(() => {
        
         currentIndex++;
        if(currentIndex < quizQuestions.length){
           showQuestion();            
        }else{
            quizScreen.style.display = "none";
            resultScreen.style.display = "block";
            scoreText.textContent = score;
        }
    }, 1000);

  if(score <= 1){
        resultText.textContent = "you're stupid";
    }
    if(score <= 3 && score > 1){
        resultText.textContent = "good Effort";
    }
    if(score > 3){
        resultText.textContent = "excellent";
    }
    
}


function restart(){
    resultScreen.style.display = "none";
    startScreen.style.display = "block";
    scoreText.textContent = score;
}
