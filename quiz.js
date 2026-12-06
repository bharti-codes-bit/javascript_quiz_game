
let quizQuestions = [
    {
        question: "What is the full form of HTML?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {

            score++;
            alert("Correct Answer!");

        } else {

            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);

        }

    }

    alert("Quiz Completed! Your final score is: " + score + "/" + quizQuestions.length);

}

runQuiz();
