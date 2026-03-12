//23.1
const farengeit = () => {
    let tC = document.getElementById("tC").value;
    tC = parseFloat(tC);
    let tF = (9/5) * tC + 32;

    console.log(`Результат: ${tF.toFixed(2)} F`);
}
//23.2
const getMax = (a, b) => {
    return (a+b) / 2 + Math.abs(a-b) / 2;
}

const findMax = () => {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    let max = getMax(parseFloat(num1), parseFloat(num2));
    console.log(`Max: ${max}`);
}
//24.1
let word1 = "I";
let word2 = "am";
let word3 = "learning";
let word4 = "JavaScript";

console.log(word1 + " " + word2 + " " + word3 + " " + word4);

//24.2
let arrayNumbers = [2, 4, 6, 8, 10];
console.log(arrayNumbers);

//24.3
/*var a=5;
var b=10;
document.write("<br>" + (a+b));
document.write("<br>" + (a-b));
document.write("<br>" + (a*b));
document.write("<br>" + (a/b));
document.write("<br>" + (a%b));
document.write("<br>" + (a<b));
document.write("<br>" + (b>a));
document.write("<br>" + (a!=b));
document.write("<br>" + (a==b));
document.write("<br>" + (a>=b));*/

//24.4

const numCalc1 = document.getElementById("numCalc1");
const numCalc2 = document.getElementById("numCalc2");
const resultSpan = document.getElementById("result");
const btns = document.querySelectorAll(".buttons button");

const calc = (operator) => {
    const val1 = Number(numCalc1.value);
    const val2 = Number(numCalc2.value);
    let res = 0;

    switch(operator){
        case "+":
            res=val1+val2;
            break;
        case "-":
            res=val1-val2;
            break;
        case "*":
            res=val1*val2;
            break;
        case "/":
            res=val1/val2;
            break;
    }

    resultSpan.innerText = res;
}

btns.forEach(btn =>{
    btn.addEventListener("click", () =>{
        const operator = btn.getAttribute("op");
        calc(operator);
    })
})



//25.1

for (let i = 0; i <= 8; i++) {
    if (i % 2 === 0) {
        console.log(i + " ");
    }
}

//25.2
//не понял какой код изменять 

//25.3

window.onload = () => {
    document.body.style.backgroundColor = 'green';
};

document.getElementById("resetBg").addEventListener('click', () => {
    document.body.style.backgroundColor = 'white';
});

//26.1

const duck = {
    name: "утка",
    weight: 1.8,
    quack: function() {
        console.log("Кря!");
    },
    siblings: ["бембем", "изибриджи", "нормалды"]
};

console.log(duck.name);
console.log(duck.weight);
duck.quack();
console.log(duck.siblings);

const quizData = [
    {
        question: "Что означает HTML?",
        answers: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Какой тег используется для создания ссылки?",
        answers: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correct: 1
    },
    {
        question: "Что выведет console.log(typeof 42)?",
        answers: [
            "integer",
            "float",
            "number",
            "string"
        ],
        correct: 2
    },
    {
        question: "Какой метод используется для добавления элемента в конец массива?",
        answers: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        correct: 0
    },
    {
        question: "Что такое DOM?",
        answers: [
            "Data Object Model",
            "Document Object Model",
            "Digital Ordinance Model",
            "Desktop Orientation Mode"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const quizDiv = document.getElementById('quiz');
const resultDiv = document.getElementById('result');

totalEl.textContent = quizData.length;
loadQuestion();

function loadQuestion() {
    answered = false;
    const currentQuizData = quizData[currentQuestion];
    
    questionEl.textContent = currentQuizData.question;
    currentEl.textContent = currentQuestion + 1;
    
    answersEl.innerHTML = '';
    
    currentQuizData.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-btn');
        button.addEventListener('click', () => selectAnswer(index, button));
        answersEl.appendChild(button);
    });
}

function selectAnswer(selectedIndex, button) {
    if (answered) return;
    answered = true;
    
    const currentQuizData = quizData[currentQuestion];
    const allButtons = answersEl.querySelectorAll('.answer-btn');
    
    if (selectedIndex === currentQuizData.correct) {
        button.classList.add('correct');
        score++;
    } else {
        button.classList.add('wrong');
        allButtons[currentQuizData.correct].classList.add('correct');
    }
    
    setTimeout(() => {
        currentQuestion++;
        
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function showResult() {
    quizDiv.style.display = 'none';
    resultDiv.style.display = 'block';
    
    let message = '';
    if (score === quizData.length) {
        message = 'Все ответы правильные!';
    } else if (score >= quizData.length / 2) {
        message = 'Хороший результат!';
    } else {
        message = 'Попробуйте ещё раз!';
    }
    
    resultDiv.innerHTML = `
        <h2>Викторина завершена!</h2>
        <p>Правильных ответов: ${score} из ${quizData.length}</p>
        <p>${message}</p>
        <button class="restart-btn" onclick="restartQuiz()">Начать заново</button>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizDiv.style.display = 'block';
    resultDiv.style.display = 'none';
    loadQuestion();
}