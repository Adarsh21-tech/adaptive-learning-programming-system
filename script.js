
let score = 0;
let questionIndex = 0;
let level = "Beginner";
let answered = false;

const questions = [
    {
        question: "What is Python?",
        options: [
            "A programming language",
            "An operating system",
            "A web browser"
        ],
        answer: 0,
        difficulty: "Beginner"
    },
    {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "@"],
        answer: 1,
        difficulty: "Beginner"
    },
    {
        question: "Which keyword defines a function in Python?",
        options: ["function", "define", "def"],
        answer: 2,
        difficulty: "Intermediate"
    },
    {
        question: "What does len() return in Python?",
        options: [
            "Length of an object",
            "Its data type",
            "Its memory address"
        ],
        answer: 0,
        difficulty: "Advanced"
    }
];

function openLesson(course) {
    document.getElementById("lessonMessage").innerText =
        "You selected " + course + ". Your course is ready to begin!";
}

function showQuestion() {
    answered = false;

    const q = questions[questionIndex];

    document.getElementById("question").innerText = q.question;
    document.getElementById("level").innerText =
        "Question Level: " + q.difficulty;
    document.getElementById("result").innerText = "";

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.onclick = () => checkAnswer(index);
        options.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const q = questions[questionIndex];

    if (selected === q.answer) {
        score += 10;
        document.getElementById("result").innerText =
            "Correct answer! Well done.";
    } else {
        document.getElementById("result").innerText =
            "Incorrect answer. Keep practicing!";
    }

    updateProgress();
}

function nextQuestion() {
    if (!answered) {
        document.getElementById("result").innerText =
            "Please answer the current question first.";
        return;
    }

    questionIndex++;

    if (questionIndex >= questions.length) {
        questionIndex = 0;
        document.getElementById("result").innerText =
            "Quiz completed! Start again to practice.";
    }

    showQuestion();
}

function updateProgress() {
    const percentage = (score / 40) * 100;

    if (percentage >= 75) {
        level = "Advanced";
    } else if (percentage >= 50) {
        level = "Intermediate";
    } else {
        level = "Beginner";
    }

    document.getElementById("score").innerText =
        "Score: " + score;

    document.getElementById("progressScore").innerText =
        "Quiz Score: " + score;

    document.getElementById("progressLevel").innerText =
        level + " Level";

    document.getElementById("progressStatus").innerText =
        "Your learning progress is updated!";
}

showQuestion();
