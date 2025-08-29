let quizdata =[
    {
        question:"1. Which of the following is a correct way to declare a variable in JavaScript?",
        option:["let 1x = 10","var x = 10","const x = ","int x = 10"],
        answers:1
    },
    {
        question:"2. Which symbol is used for single-line comments in JavaScript?",
        option:["//", "/* */", "#", "--"],
        answers:0
    },
    {
        question:"3. Which of the following is not a javascript datatype?",
        option:["string","boolean","float","object"],
        answers:2
    },
    {
        question:"4. What is the correct way to write an arrow function?",
        option:["function => myFunction() {}","const myFunction = () => {}","() => function myFunction {}","const myFunction = -> {}"],
        answers:1
    },
    {
        question:"5. What will typeof null return?",
        option:["null","undefined","object","string"],
        answers:2
    }
];

let mainContainer = document.getElementById("main-container");
let startButton = document.getElementById("start-btn");
let questionElement = document.getElementById("ques-text");
let nextButton = document.getElementById("next-btn");
let options = document.querySelectorAll('input[name="answer"]');
let startBttnDiv = document.getElementById("start-btn-div");
let labels = document.querySelectorAll(".option label");

let result= document.getElementById("result-container")
let restartButton=document.getElementById("restart-btn")
let finalScoreElement = document.getElementById("finalScore");

let currentQuestionIndex=0;
let score=0;

function startQuiz() {
    startBttnDiv.style.display = "none"; 
    currentQuestionIndex=0;
    score=0;
    mainContainer.style.display = "block";
    showQuestion(); 
}

function showQuestion() {
    if(currentQuestionIndex >= quizdata.length){
        displayResult()
        
    }
    let currentQuestion = quizdata[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.option.forEach((optionText, index) => {
        labels[index].innerText = optionText;
        options[index].checked = false;

        options[index].onclick = () => {
            selectAnswer(index);
            nextButton.style.display = "block"; 
        };
    });

    nextButton.style.display = "none"; 
}

function selectAnswer(index) {
    let correctIndex = quizdata[currentQuestionIndex].answers;
    if (index === correctIndex) {
        score++;
    }
}

nextButton.addEventListener("click",()=>{
    currentQuestionIndex++;
    showQuestion();
})

function displayResult(){
    mainContainer.style.display="none"
    result.style.display="block"
    finalScoreElement.innerText=score
}

function reset(){
    result.style.display="none"
    startBttnDiv.style.display="block"
    startQuiz()
}
