const questions = [{
  question: "Wat is de hoofdstad van Frankrijk?",
  answers: [
    { text: "Madrid", correct: false },
    { text: "Parijs", correct: true },
    { text: "Rome", correct: false },
    { text: "Berlijn", correct: false }
  ]
    },
    {
    question: "Hoeveel poten heeft een spin meestal?",
     answers:[
        {text: "6", correct:false},
        {text: "10", correct:false},
        {text: "8", correct:true},
        {text: "12", correct:false},
    ]
    },
    {
    question: "Welke planeet staat het dichtst bij de zon?",
     answers:[
        {text: "Venus", correct:false},
        {text: "Mars", correct:false},
        {text: "Aarde", correct:false},
        {text: "Mercurius", correct:true},
    ]
    },
    {
    question: "Welke kleur krijg je als je blauw en geel mengt?",
     answers:[
        {text: "Paars", correct:false},
        {text: "Oranje", correct:false},
        {text: "Groen", correct:true},
        {text: "Bruin", correct:false},
    ]
    },
    {
    question: "Welk dier zegt ‘miauw’?",
     answers:[
        {text: "Hond", correct:false},
        {text: "Koe", correct:false},
        {text: "Kat", correct:true},
        {text: "Schaap", correct:false},
    ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;}
        button.addEventListener("click", selectAnswer);

    })
}


function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;}
    else{
        selectedBtn.classList.add("incorrect");}
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();