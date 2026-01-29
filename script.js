const questions = [
  // HTML
      {
        question: "1.What does HTML stand for?",
        options: ["HyperText Markup Language", "HighText Markup Language", "HyperText Multi Language", "None of the above"],
        correct: "HyperText Markup Language",
        category: "HTML"
    },
    {
        question: "2. Which tag is used to define a paragraph in HTML?",
        options: ["<para>","<text>","<p>","<paragraph>"],
        correct: "<p>",
        category: "HTML"
    },
    {
        question: "3.Which HTML tag is used to insert a link break?",
        options: ["<lb>","<break>","<br>","<hr>"],
        correct: "<br>" ,
        category: "HTML"
    },
    {
        question: "4.Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: "<a>",
        category: "HTML"
    },
    {
        question: "5.Which tag is used to insert an image in HTML?",
        options: ["<picture>","<image","<img>","<src>"],
        correct: "<img>",
        category: "HTML"
    },
    {
        question: "6.Which tag is used for the largest heading in the HTML?",
        options: ["<h6>","<heading>","<h1>","<head>"],
        correct: "<h1>",
        category: "HTML"
    },
    {
        question: "7.Which tag is used create a table in the HTML?",
        options: ["<tr>","<td>","<th>","<table>"],
        correct: "<table>",
        category: "HTML"

    },
    {
        question: "8.Which tag is used to create an unordered list?",
        options: ["<ol>","<ul>","<li>","<list>"],
        correct: "<ul>",
        category: "HTML"
    },
    {
        question: "9.Which attribute specifies the image path in HTML?",
        options: ["href","link","src","path"],
        correct: "src",
        category: "HTML"
    },
    {
        question: "10.Which attribute is used to provide an alternative text for an image?",
        options: ["title","alt","src","href"],
        correct: "alt",
        category: "HTML"
    },

    // css
     {
        question: "1.What does CSS stand for?",
        options: ["Creative Style Sheets","Colorful Style Sheets","Computer Style Sheets","Cascading Style Sheets"],
        correct: "Cascading Style Sheets",
        category: "css"
    },
    {
        question: "Which HTML tag is used to apply internal CSS?",
        options: ["<css>","<style>","<script","<link>"],
        correct: "<style>",
        category: "css"
    },
    {
        question: "3.Which property is used to change the text color in CSS?",
        options: ["font-color","text-color","color","text-style"],
        correct: "color",
        category: "css"
    },
    {
        question: "4.Which CSS property controls the size of text?",
        options: ["text-size","font-style","font-size","text-font"],
        correct: "font-size",
        category: "css"
    },
    {
        question: "5.How do you select an element with id header in CSS?",
        options: [".header","#header","*header","header"],
        correct: "#header",
        category: "css"
    },
    {
        question: "6.Which property is used to change the background color?",
        options: ["color","bgcolor","bgckground-color","background-style"],
        correct: "background-style",
        category: "css"
    },
    {
        question: "7.Which CSS property is used to make text bold?",
        options: ["font-style","text-weight","font-weight","bold"],
        correct: "font-weight",
        category: "css"
    },
    {
        question: "8. How do you write a comment in CSS?",
        options: ["//comment","<!--comment-->","/* comment */","#comment"],
        correct: "/* comment */",
        category: "css"
    },
    {
        question: "9. Which property is used to align text to the center?",
        options: ["align","text-align","text-position","font-align"],
        correct: "text-align",
        category: "css"
    },
    {
        question: "10. Which CSS property controls the space inside an element?",
        options: ["margin","border","padding","spacing"],
        correct: "padding",
        category: "css"
    },
    // js
     {
        question: "1. What does JavaScript primarily do?",
        options: ["styles web pages","Structures web pages","Adds interactivity to web pages","Creates databases"],
        correct: "Adds interactivity to web pages",
        category: "js"
    },
    {
        question: "2. Which of the following is the correct way to declare a variable in JavaScript?",
        options :["variable x;","var x;","v x;","declare x;"],
        correct: "var x;",
        category: "js"
    },
    {
        question: "3. Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->","/* */","//","#"],
        correct: "//",
        category: "js"
    },
    {
        question: "4. Which keyword is used to define a constant in JavaScript?",
        options: ["var","let","const","static"],
        correct: "const",
        category: "js"
    },
    {
        question: "5. What will typeof 10 return?",
        options: ["float","number","'number'","integer"],
        correct: "'number'",
        category: "js"
    },
     {
        question: "6. Which method is used to display an alert box?",
        options: ["prompt()","console.log()","alert()","message()"],
        correct: "alert()",
        category: "js"
    },
     {
        question: "7. Which operator is used to compare both value and type?",
        options: ["==","=","!=","==="],
        correct: "===",
        category: "js"
    },
     {
        question: "8. How do you write an array in JavaScript?",
        options: ["{1,2,3}","(1,2,3)","[1,2,3]","<1,2,3>"],
        correct: "[1,2,3]",
        category: "js"
    },
     {
        question: "9. Which function is used to print output in the browser console?",
        options: ["print()","write()","display()","console.log()"],
        correct: "console.log()",
        category: "js"
    },
     {
        question: "10. Which event occurs when a user clicks on an HTML element?",
        options: ["onload","onchange","onclick","onhover"],
        correct: "onclick",
        category: "js"
    },
//react

         {
        question: "1.Which of the following command is used to create react-js-app ?",
        options: ["npx create-react-app appname", "npm install create-react-app", "npx install create-react-app -g", "install - l create-react-app"],
        correct: "npx create-react-app appname",
        category: "react"
    },
    {
        question: "In React.js which one of the following is used to create a class for Inheritance ?",
        options: ["Create", "Extends", "Inherits", "Delete"],
        correct: "Extends",
        category: "react"
    },
    {
        question: "3.What is the default port number in which the application run ?",
        options: ["3000", "8080", "5000", "3030"],
        correct: "3000",
        category: "react"
    },
    {
        question: "4.Which of the following valid component return type of React ?",
        options: ["2", "5", "1", "3"],
        correct: "1",
        category: "react"
    },
    {
        question: "5.What is the virtual DOM in React?",
        options: ["A copy of the real DOM that React uses to optimize updates", "A database for storing data", "A server-side rendering app", "A debugging tool"],
        correct: "A copy of the real DOM that React uses to optimize updates",
        category: "react"
    },
        {
        question: "6. What is React?",
        options: ["A database","A backend framework","A JavaScript library for building user interfaces"," A programming language"],
        correct: "A JavaScript library for building user interfaces",
        category: "react"
    },
    {
        question: "7. In React, keys are used to:",
        options: ["Style components","Identify elements in a list","Pass props","Handle events"],
        correct: "Identify elements in a list",
        category: "react"
    },
    {
        question: "8. What is the purpose of the virtual DOM?",
        options: ["To directly update the real DOM","To improve CSS styling","To improve performance by minimizing DOM updates","To store application data"],
        correct: "To improve performance by minimizing DOM updates",
        category: "react"
    },
    {
        question: "9. Which hook is used to perform side effects?",
        options: ["useState","useEffect","useMemo","useCallback"],
        correct: "useEffect",
        category: "react"
    },
    {
        question: "10. Which hook is used to manage state in a functional component?",
        options: ["useEffect","useEffect","useState","useContext"],
        correct: " useState",
        category: "react"
    }, 
]

  
let username = "";
let category = "";
let questionCount = 0;
let categoryQuestions = [];
let score = 0;

function getName(event){
    username = document.getElementById('name-input').value;
    document.getElementById('message').innerText = `Hello, ${username} you can start the quiz now`;
    event.preventDefault();
}

function startQuiz(event){
    if(username == "") {
        alert('Enter your name first');
        return false;
    }
    category = event.target.value;

    questionCount = 0;
    score = 0; 

    document.getElementById('quiz-container').innerHTML = "";

    const quiz = `
    <h1>${category}</h1>
    <div id="question-container"></div>
    <div id="option-container"></div>
    <p id="score-display">Score: 0</p>
    <button id="next-btn" onclick="nextQuestion()">Next Question</button>
    `

    document.getElementById('quiz-container').innerHTML = quiz;
    displayQuestion(questionCount);
}

function displayQuestion(questionCount){
    document.getElementById('question-container').innerHTML = "";

    categoryQuestions = questions.filter((question)=>{
        return question.category == category;
    });
   
    document.getElementById('question-container').innerHTML = categoryQuestions[questionCount].question;

    displayOptions(categoryQuestions, questionCount);
}

function displayOptions(categoryQuestions, questionCount){
    document.getElementById('option-container').innerHTML = "";

    categoryQuestions[questionCount].options.map((opt) => {
        const option = document.createElement('button');
        option.innerText = opt;
        option.classList.add("option-btn");

        
        option.addEventListener("click", () => {
            const allOptions = document.querySelectorAll(".option-btn");
            allOptions.forEach(btn => btn.disabled = true);

            if (opt === categoryQuestions[questionCount].correct) {
                option.style.backgroundColor = "green";
                option.style.color = "white";
                score++; 
                // document.getElementById("score-display").innerText = `Score: ${score}`;
            } else {
                option.style.backgroundColor = "red";
                option.style.color = "white";

                
                allOptions.forEach(btn => {
                    if (btn.innerText === categoryQuestions[questionCount].correct) {
                        btn.style.backgroundColor = "green";
                        btn.style.color = "white";
                    }
                });
            }
        });

        option.addEventListener("mouseover", () => {
            if (opt === categoryQuestions[questionCount].correct && !option.disabled) {
                // option.style.backgroundColor = "#90ee90"; 
            }
        });

        option.addEventListener("mouseout", () => {
            if (!option.disabled) {
                option.style.backgroundColor = "";
            }
        });

        document.getElementById('option-container').appendChild(option);
    });
}

function nextQuestion() {
    questionCount++;
    if (questionCount < categoryQuestions.length) {
        displayQuestion(questionCount);
    } else {
        showResult();
    }
}


function showResult() {
    document.getElementById('quiz-container').innerHTML = `
        <h2>Successfully Complited🥳</h2>
        <p>Well done, <strong>${username}</strong>!</p>
        <p>Your final score is <strong>${score}</strong> out of ${categoryQuestions.length}</p>
        <button onclick="restartQuiz()">Play Again</button>
    `;
}


function restartQuiz() {
  location.reload();  
}