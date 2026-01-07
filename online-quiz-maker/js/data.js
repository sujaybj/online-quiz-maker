let quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

function saveQuizzes() {
    localStorage.setItem("quizzes", JSON.stringify(quizzes));
}
