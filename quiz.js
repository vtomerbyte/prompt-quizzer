
// Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;


    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Ask the question
        let userAnswer = prompt(quizQuestions[i].question);
        // Convert answer to lowercase and remove extra spaces
        userAnswer = userAnswer.toLowerCase().trim();
        // Check if the answer is correct
if (userAnswer === quizQuestions[i].answer) {

    alert("Correct answer!");
    score++;

} else {

    alert("Wrong answer! The correct answer is " + quizQuestions[i].answer);

}

    }
// Display final score
alert("Quiz completed! Your score is: " + score + " out of " + quizQuestions.length);
// Start the quiz
runQuiz();


}
