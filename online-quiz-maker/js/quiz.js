let currentQuiz = {
    title: "",
    questions: []
};

function addQuestion() {

    let q = document.getElementById("question").value.trim();
    let options = [
        document.getElementById("opt1").value.trim(),
        document.getElementById("opt2").value.trim(),
        document.getElementById("opt3").value.trim(),
        document.getElementById("opt4").value.trim()
    ];
    let ans = document.getElementById("answer").value;

    if (q === "" || options.includes("") || ans === "") {
        alert("Please fill all fields");
        return;
    }

    currentQuiz.questions.push({
        question: q,
        options: options,
        answer: ans
    });

    document.getElementById("question").value = "";
    document.getElementById("opt1").value = "";
    document.getElementById("opt2").value = "";
    document.getElementById("opt3").value = "";
    document.getElementById("opt4").value = "";
    document.getElementById("answer").value = "";

    alert("Question added");
}

function saveQuiz() {

    let title = document.getElementById("title").value.trim();

    if (title === "") {
        alert("Please enter quiz title");
        return;
    }

    if (currentQuiz.questions.length === 0) {
        alert("Add at least one question");
        return;
    }

    currentQuiz.title = title;
    quizzes.push(currentQuiz);
    saveQuizzes();

    alert("Quiz saved successfully");
    window.location.href = "index.html";
}
if (document.getElementById("questionArea")) {

    let quizIndex = localStorage.getItem("currentQuiz");
    let quizData = quizzes[quizIndex];

    let currentQuestion = 0;
    let selectedAnswer = null;
    let score = 0;

    function loadQuestion() {

    let q = quizData.questions[currentQuestion];

    document.getElementById("progressText").innerText =
        "Question " + (currentQuestion + 1) + " / " + quizData.questions.length;

    document.getElementById("questionArea").innerText = q.question;

    let optionsArea = document.getElementById("optionsArea");
    optionsArea.innerHTML = "";
    selectedAnswer = null;

    document.querySelector(".next-btn").disabled = true;
    document.querySelector(".next-btn").style.opacity = "0.6";

    const labels = ["A", "B", "C", "D"];

    q.options.forEach((opt, index) => {

        let card = document.createElement("div");
        card.className = "option-card";

        let label = document.createElement("div");
        label.className = "option-label";
        label.innerText = labels[index];

        let text = document.createElement("div");
        text.innerText = opt;

        card.appendChild(label);
        card.appendChild(text);

        card.onclick = function () {
            selectOption(index, card);
        };

        optionsArea.appendChild(card);
    });
}


    function selectOption(index, element) {
        selectedAnswer = index;

        document.querySelectorAll(".optionItem")
            .forEach(o => o.classList.remove("active"));

        element.classList.add("active");
        document.querySelector(".nextButton").disabled = false;
    }

    function goNext() {

        if (selectedAnswer === null) {
            alert("Please select an option");
            return;
        }

        if (selectedAnswer == quizData.questions[currentQuestion].answer) {
            score++;
        }

        currentQuestion++;

        if (currentQuestion < quizData.questions.length) {
            loadQuestion();
        } else {
            localStorage.setItem("score", score);
            window.location.href = "result.html";
        }
    }

    window.goNext = goNext;
    loadQuestion();
}
