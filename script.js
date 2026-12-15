
// ==========================================
// 1. WEBSITE PAGE NAVIGATION
// ==========================================

function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
        window.scrollTo(0, 0);
    }
}


// ==========================================
// 2. QUIZ VARIABLES AND QUESTION BANK
// ==========================================

let score = 0;
let questionIndex = 0;
let level = "Beginner";
let answered = false;
let quizCompleted = false;


const questionBank = [
    // =====================================
    // EASY QUESTIONS - 1 MARK EACH (40)
    // =====================================
    {
        question: "What is Python?",
        options: ["Programming language", "Operating system", "Web browser", "Database"],
        answer: 0, difficulty: "Easy", marks: 1
    },
    {
        question: "Who created Python?",
        options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which extension is used for Python files?",
        options: [".java", ".html", ".py", ".cpp"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which function displays output?",
        options: ["input()", "print()", "show()", "display()"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which symbol starts a Python comment?",
        options: ["//", "#", "@", "/*"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which function accepts user input?",
        options: ["get()", "read()", "input()", "scan()"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword defines a function?",
        options: ["function", "def", "fun", "define"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which data type stores whole numbers?",
        options: ["str", "float", "int", "bool"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which data type stores decimal numbers?",
        options: ["int", "float", "str", "list"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which data type stores text?",
        options: ["int", "bool", "str", "float"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "What is the result of 5 + 3?",
        options: ["2", "8", "15", "53"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which operator performs multiplication?",
        options: ["+", "*", "/", "%"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which operator performs division?",
        options: ["*", "/", "//", "%"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which value represents True?",
        options: ["1", "true", "True", "YES"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which collection uses square brackets?",
        options: ["Tuple", "List", "Dictionary", "Set"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which collection uses parentheses?",
        options: ["List", "Dictionary", "Tuple", "Set"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which brackets create a dictionary?",
        options: ["[]", "()", "{}","<>"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword represents no value?",
        options: ["null", "None", "void", "empty"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "What does len() return?",
        options: ["Length", "Data type", "Memory", "Index"],
        answer: 0, difficulty: "Easy", marks: 1
    },
    {
        question: "Which operator checks equality?",
        options: ["=", "==", "!=", "<="],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword starts a condition?",
        options: ["for", "if", "def", "try"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword provides an alternative condition?",
        options: ["else", "break", "pass", "return"],
        answer: 0, difficulty: "Easy", marks: 1
    },
    {
        question: "Which loop iterates over a sequence?",
        options: ["if", "for", "def", "try"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword exits a loop?",
        options: ["stop", "exit", "break", "skip"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword skips the current iteration?",
        options: ["pass", "continue", "break", "skip"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "What does range(5) generate?",
        options: ["1 to 5", "0 to 4", "0 to 5", "1 to 4"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which method converts text to uppercase?",
        options: ["upper()", "capitalize_all()", "up()", "uppercase()"],
        answer: 0, difficulty: "Easy", marks: 1
    },
    {
        question: "Which method adds an item to a list?",
        options: ["add()", "append()", "insertEnd()", "push()"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which method removes an item from a list?",
        options: ["delete()", "remove()", "erase()", "discardAt()"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which function converts a value to an integer?",
        options: ["str()", "float()", "int()", "bool()"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which function gives the data type?",
        options: ["type()", "kind()", "data()", "typeof()"],
        answer: 0, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword imports a module?",
        options: ["include", "using", "import", "require"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which operator means logical AND?",
        options: ["&&", "&", "and", "AND"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which operator means logical OR?",
        options: ["||", "or", "|", "OR"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "What is the result of 10 % 3?",
        options: ["3", "1", "0", "10"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword returns a function result?",
        options: ["send", "give", "return", "output"],
        answer: 2, difficulty: "Easy", marks: 1
    },
    {
        question: "Which function finds the largest value?",
        options: ["min()", "max()", "large()", "big()"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which function finds the smallest value?",
        options: ["min()", "max()", "small()", "low()"],
        answer: 0, difficulty: "Easy", marks: 1
    },
    {
        question: "Which keyword defines a class?",
        options: ["object", "class", "struct", "new"],
        answer: 1, difficulty: "Easy", marks: 1
    },
    {
        question: "Which value is a Boolean?",
        options: ['"True"', "25", "False", "3.5"],
        answer: 2, difficulty: "Easy", marks: 1
    },

    // =====================================
    // MEDIUM QUESTIONS - 2 MARKS EACH (40)
    // =====================================
    {
        question: "What is the output of print(2 ** 3)?",
        options: ["6", "8", "9", "5"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print(10 // 3)?",
        options: ["3", "3.33", "1", "4"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print(type(10))?",
        options: ["<class 'str'>", "<class 'int'>", "<class 'float'>", "<class 'bool'>"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of bool(0)?",
        options: ["True", "False", "0", "None"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print('Py' + 'thon')?",
        options: ["Py thon", "Python", "Py+thon", "Error"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the index of the first item in a Python list?",
        options: ["1", "-1", "0", "None"],
        answer: 2, difficulty: "Medium", marks: 2
    },
    {
        question: "What does numbers[-1] access?",
        options: ["First item", "Last item", "Second item", "Error always"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does list.append(5) do?",
        options: ["Removes 5", "Adds 5 at the end", "Sorts list", "Clears list"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "Which method sorts a list in place?",
        options: ["sort()", "sorted()", "order()", "arrange()"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of len('Python')?",
        options: ["5", "6", "7", "Error"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does 'python'[0] return?",
        options: ["p", "y", "n", "python"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print(5 == 5)?",
        options: ["5", "False", "True", "None"],
        answer: 2, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print(5 != 3)?",
        options: ["True", "False", "8", "Error"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "Which keyword handles multiple conditions after if?",
        options: ["elseif", "elif", "otherwise", "caseif"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does a while loop do?",
        options: ["Runs while a condition is true", "Runs once only", "Defines a function", "Imports a module"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of list(range(2, 6))?",
        options: ["[2,3,4,5,6]", "[2,3,4,5]", "[1,2,3,4,5]", "[2,6]"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does break do inside a loop?",
        options: ["Skips one iteration", "Terminates the loop", "Restarts the loop", "Pauses the loop"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does continue do?",
        options: ["Ends the program", "Skips to the next iteration", "Ends the function", "Deletes the loop"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does dict.keys() return?",
        options: ["Dictionary values", "Dictionary keys", "Dictionary length", "A list of pairs"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "Which method returns dictionary values?",
        options: ["keys()", "items()", "values()", "getkeys()"],
        answer: 2, difficulty: "Medium", marks: 2
    },
    {
        question: "What does tuple.count(x) return?",
        options: ["Index of x", "Number of occurrences of x", "Tuple length always", "Nothing"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "Which collection stores unique elements?",
        options: ["List", "Tuple", "Set", "String"],
        answer: 2, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print(3 * 'Hi')?",
        options: ["Hi3", "HiHiHi", "3Hi", "Error"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does the split() string method do?",
        options: ["Joins strings", "Splits a string into a list", "Capitalizes text", "Deletes spaces only"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does strip() remove by default?",
        options: ["All letters", "Leading and trailing whitespace", "Digits", "Punctuation everywhere"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the purpose of a default parameter?",
        options: ["Makes a parameter optional", "Ends a function", "Creates a class", "Imports a module"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What is a local variable?",
        options: ["Available everywhere", "Defined within a function scope", "Always global", "A class name"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does return do in a function?",
        options: ["Prints automatically", "Sends a result back to the caller", "Repeats the function", "Imports data"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What is recursion?",
        options: ["A loop only", "A function calling itself", "A type of list", "A syntax error"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "Which block handles exceptions?",
        options: ["if/else", "try/except", "for/while", "def/return"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does finally do in exception handling?",
        options: ["Runs only on errors", "Runs whether an exception occurs or not", "Defines an exception", "Stops Python"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What is a module?",
        options: ["A Python file containing reusable code", "Only a variable", "A loop", "An operator"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What does import math allow you to use?",
        options: ["Math module features", "Only strings", "Only lists", "HTML tags"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print(abs(-7))?",
        options: ["-7", "7", "0", "Error"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does enumerate() provide in a loop?",
        options: ["Only values", "Index and value pairs", "Only indexes", "Sorted values"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does zip() do?",
        options: ["Compresses a file", "Combines corresponding items from iterables", "Sorts a list", "Deletes duplicates"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "Which keyword is used to create an anonymous function?",
        options: ["def", "lambda", "anonymous", "func"],
        answer: 1, difficulty: "Medium", marks: 2
    },
    {
        question: "What does isinstance(5, int) return?",
        options: ["5", "False", "True", "int"],
        answer: 2, difficulty: "Medium", marks: 2
    },
    {
        question: "What does list slicing [1:4] select?",
        options: ["Indexes 1, 2, 3", "Indexes 1, 2, 3, 4", "Indexes 0 to 4", "Only index 4"],
        answer: 0, difficulty: "Medium", marks: 2
    },
    {
        question: "What is the output of print(round(3.6))?",
        options: ["3", "4", "3.6", "Error"],
        answer: 1, difficulty: "Medium", marks: 2
    },

    // =====================================
    // HARD QUESTIONS - 5 MARKS EACH (40)
    // =====================================
    {
        question: "What is the output of print(2 + 3 * 4)?",
        options: ["20", "14", "24", "11"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(2 ** 3 ** 2)?",
        options: ["64", "512", "256", "36"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(bool([]))?",
        options: ["True", "False", "None", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(bool('False'))?",
        options: ["False", "True", "None", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of x = [1, 2]; y = x; y.append(3); print(x)?",
        options: ["[1, 2]", "[1, 2, 3]", "[3]", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print([1, 2, 3][::-1])?",
        options: ["[1, 2, 3]", "[3, 2, 1]", "[2, 1]", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print('python'[1:4])?",
        options: ["pyt", "yth", "tho", "ytho"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(10 / 2)?",
        options: ["5", "5.0", "2", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(10 // -3)?",
        options: ["-3", "-4", "-3.33", "3"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(2 == 2 and 3 > 5)?",
        options: ["True", "False", "2", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What does a mutable object allow?",
        options: ["Its contents can be changed", "It cannot be changed", "It must be numeric", "It is always immutable"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "Which of these is immutable?",
        options: ["List", "Dictionary", "Set", "Tuple"],
        answer: 3, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print({1, 2, 2, 3})?",
        options: ["{1, 2, 2, 3}", "{1, 2, 3}", "[1, 2, 3]", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What happens when a dictionary key is assigned twice?",
        options: ["Both values are stored", "The later value replaces the earlier value", "An error always occurs", "The dictionary is deleted"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What does dict.get('x', 0) return if x is missing?",
        options: ["None", "0", "KeyError", "False"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(list(map(lambda x: x * 2, [1, 2, 3])))?",
        options: ["[1, 2, 3]", "[2, 4, 6]", "[3, 6, 9]", "Error"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What does filter() do?",
        options: ["Sorts values", "Selects items that satisfy a condition", "Doubles all values", "Deletes a list"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is a list comprehension?",
        options: ["A compact way to create lists", "A class constructor", "An exception", "A file operation"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of [x*x for x in range(3)]?",
        options: ["[1, 4, 9]", "[0, 1, 4]", "[0, 1, 2]", "[1, 2, 3]"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What does *args collect in a function?",
        options: ["Extra positional arguments", "Only keyword arguments", "Only strings", "Return values"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What does **kwargs collect?",
        options: ["Extra positional arguments", "Extra keyword arguments", "Only integers", "Function names"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the purpose of the __init__ method?",
        options: ["Destroy an object", "Initialize a new object", "Import a module", "Start a loop"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What does self represent in an instance method?",
        options: ["The current instance", "The parent class only", "A global variable", "A module"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What is inheritance in OOP?",
        options: ["A class acquiring features of another class", "Deleting a class", "Importing a package", "Repeating a loop"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What is method overriding?",
        options: ["Defining a method again in a subclass", "Deleting a method", "Calling a loop", "Changing a variable type"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What does super() help access?",
        options: ["Parent class functionality", "Only global variables", "A new module", "A list index"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What is encapsulation?",
        options: ["Bundling data and methods with controlled access", "Only creating loops", "Sorting data", "Importing libraries"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What is polymorphism?",
        options: ["One interface with different implementations", "One variable only", "A type of loop", "A syntax rule"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What is abstraction?",
        options: ["Hiding implementation details and showing essentials", "Showing every internal detail", "Deleting objects", "Converting strings"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "Which exception occurs when dividing by zero?",
        options: ["ValueError", "TypeError", "ZeroDivisionError", "IndexError"],
        answer: 2, difficulty: "Hard", marks: 5
    },
    {
        question: "Which exception occurs when a list index is invalid?",
        options: ["KeyError", "IndexError", "NameError", "ImportError"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What does raise do?",
        options: ["Raises an exception", "Ends all loops", "Imports a module", "Creates a list"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What does the with statement commonly manage?",
        options: ["Resources such as files", "Only arithmetic", "Class inheritance", "Loop indexes"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What does open('file.txt', 'r') do?",
        options: ["Opens for reading", "Opens for writing", "Deletes the file", "Renames the file"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "Which file mode appends data?",
        options: ["r", "w", "a", "x"],
        answer: 2, difficulty: "Hard", marks: 5
    },
    {
        question: "What does json.loads() do?",
        options: ["Converts JSON text into Python data", "Writes Python to a file", "Deletes JSON", "Sorts dictionaries"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What does __name__ equal when a Python file runs directly?",
        options: ["main", "__main__", "Python", "None"],
        answer: 1, difficulty: "Hard", marks: 5
    },
    {
        question: "What is a generator function identified by?",
        options: ["yield", "return only", "break", "continue"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What does yield do?",
        options: ["Produces a value and suspends generator execution", "Deletes a function", "Raises an error", "Imports a module"],
        answer: 0, difficulty: "Hard", marks: 5
    },
    {
        question: "What is the output of print(sum([1, 2, 3, 4]))?",
        options: ["9", "10", "24", "1234"],
        answer: 1, difficulty: "Hard", marks: 5
    }
];

let questions = [];

// ==========================================
// 3. SHUFFLE QUESTIONS RANDOMLY
// ==========================================

function shuffleQuestions(questionArray) {

    const shuffled = [...questionArray];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ==========================================
// 4. START OR RESTART QUIZ
// ==========================================

function startQuiz() {

    score = 0;
    questionIndex = 0;
    answered = false;
    quizCompleted = false;

    questions = shuffleQuestions(questionBank);

    document.getElementById("score").innerText =
        "Score: 0";

    document.getElementById("options").style.display =
        "flex";

    document.querySelector(".next-btn").innerText =
        "Next Question";

    updateProgress();
    showQuestion();
}


// ==========================================
// 5. OPEN COURSE
// ==========================================

function openLesson(course) {

    document.getElementById("lessonMessage").innerText =
        "You selected " + course +
        ". Your course is ready to begin!";

    if (course === "Python") {
        showPage("python-lab");
    }
}


// ==========================================
// 6. DISPLAY QUIZ QUESTION
// ==========================================

function showQuestion() {

    if (quizCompleted) return;

    answered = false;

    const q = questions[questionIndex];

    document.getElementById("question").innerText =
        q.question;

    document.getElementById("level").innerText =
        "Difficulty: " + q.difficulty +
        " | Marks: " + q.marks;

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


// ==========================================
// 7. CHECK ANSWER AND AWARD MARKS
// ==========================================

function checkAnswer(selected) {

    if (answered || quizCompleted) return;

    answered = true;

    const q = questions[questionIndex];

    if (selected === q.answer) {

        score += q.marks;

        document.getElementById("result").innerText =
            "Correct answer! You earned " +
            q.marks + " marks.";

    } else {

        document.getElementById("result").innerText =
            "Incorrect answer. Keep practicing!";
    }

    updateProgress();
}


// ==========================================
// 8. NEXT QUESTION AND QUIZ COMPLETION
// ==========================================

function nextQuestion() {

    if (quizCompleted) {
        startQuiz();
        return;
    }

    if (!answered) {

        document.getElementById("result").innerText =
            "Please answer the current question first.";

        return;
    }

    questionIndex++;

    if (questionIndex >= questions.length) {

        quizCompleted = true;

        const maxScore = questionBank.reduce(
            (total, q) => total + q.marks,
            0
        );

        const percentage = Math.round(
            (score / maxScore) * 100
        );

        document.getElementById("question").innerText =
            "Quiz Completed!";

        document.getElementById("level").innerText =
            "Final Performance: " + percentage + "%";

        document.getElementById("options").innerHTML = "";

        document.getElementById("result").innerText =
            "You scored " + score +
            " out of " + maxScore + " marks.";

        document.querySelector(".next-btn").innerText =
            "Restart Quiz";

        updateProgress();

        return;
    }

    showQuestion();
}


// ==========================================
// 9. UPDATE STUDENT PROGRESS
// ==========================================

function updateProgress() {

    const maxScore = questionBank.reduce(
        (total, q) => total + q.marks,
        0
    );

    const percentage = maxScore === 0
        ? 0
        : (score / maxScore) * 100;

    if (percentage >= 75) {

        level = "Advanced";

    } else if (percentage >= 40) {

        level = "Intermediate";

    } else {

        level = "Beginner";
    }

    document.getElementById("score").innerText =
        "Score: " + score;

    document.getElementById("progressScore").innerText =
        "Quiz Score: " + score + " / " + maxScore;

    document.getElementById("progressLevel").innerText =
        level + " Level";

    document.getElementById("progressStatus").innerText =
        quizCompleted
            ? "Quiz completed! Keep improving your skills."
            : "Your learning progress is updated!";
}


// ==========================================
// 10. PYTHON ERROR EXPLANATIONS
// ==========================================

function explainPythonError(errorType, errorMessage, line) {

    const explanations = {

        NameError: {
            title: "Variable Not Defined",
            reason: "Python cannot find the variable you are trying to use.",
            solution: "If you want to print text, put it inside quotation marks. If it is a variable, define it before using it.",
            example: 'print("Hello")'
        },

        SyntaxError: {
            title: "Invalid Python Syntax",
            reason: "Your code does not follow Python's writing rules.",
            solution: "Check brackets, quotation marks, colons and spelling of Python statements.",
            example: 'print("Hello")'
        },

        IndentationError: {
            title: "Incorrect Indentation",
            reason: "Python uses spaces to identify code blocks.",
            solution: "Use consistent indentation, usually 4 spaces inside a block.",
            example: 'if True:\n    print("Hello")'
        },

        TypeError: {
            title: "Incorrect Data Type",
            reason: "An operation is being performed on incompatible data types.",
            solution: "Check the types of the values before using them together.",
            example: 'age = 20\nprint("Age:", age)'
        },

        ValueError: {
            title: "Invalid Value",
            reason: "The value is not suitable for the operation.",
            solution: "Check whether the value has the expected format.",
            example: 'number = int("25")\nprint(number)'
        },

        ZeroDivisionError: {
            title: "Division by Zero",
            reason: "A number cannot be divided by zero.",
            solution: "Check the denominator before performing division.",
            example: 'a = 10\nb = 2\nprint(a / b)'
        },

        IndexError: {
            title: "List Index Out of Range",
            reason: "You are trying to access an item that does not exist at that index.",
            solution: "Check the list length and use a valid index.",
            example: 'numbers = [10, 20, 30]\nprint(numbers[0])'
        },

        KeyError: {
            title: "Dictionary Key Not Found",
            reason: "The requested key does not exist in the dictionary.",
            solution: "Check available keys or use the get() method.",
            example: 'student = {"name": "Raj"}\nprint(student.get("name"))'
        },

        AttributeError: {
            title: "Invalid Attribute",
            reason: "You are trying to use a method or attribute that does not exist for this object.",
            solution: "Check the object's data type and available methods.",
            example: 'name = "Python"\nprint(name.upper())'
        },

        ImportError: {
            title: "Import Error",
            reason: "Python could not import the requested module or name.",
            solution: "Check the module name and whether it is available.",
            example: 'import math\nprint(math.sqrt(25))'
        },

        ModuleNotFoundError: {
            title: "Module Not Found",
            reason: "Python cannot find the module you are trying to import.",
            solution: "Check the spelling and availability of the module.",
            example: 'import math\nprint(math.pi)'
        }
    };

    const details = explanations[errorType];

    return [
        "PYTHON ERROR: " + errorType,
        "Message: " + errorMessage,
        "Line: " + (line || "Not available"),
        "",
        "WHAT DOES THIS MEAN?",
        details ? details.title :
            "An error occurred while executing your Python code.",
        "",
        "WHY DID THIS HAPPEN?",
        details ? details.reason :
            "Check the error message and review your code.",
        "",
        "HOW CAN YOU FIX IT?",
        details ? details.solution :
            "Review the code around the reported line.",
        "",
        "CORRECT CODE EXAMPLE:",
        details ? details.example :
            "Check your Python syntax and variables.",
        "",
        "LEARNING TIP:",
        "Understand the concept and try running your code again."

    ].join("\n");
}


// ==========================================
// 11. RUN PYTHON CODE USING DOCKER BACKEND
// ==========================================

async function runPythonCode() {

    const codeEditor = document.getElementById("pythonCode");

    const outputBox = document.getElementById("pythonOutput");

    const runButton = document.getElementById("runCodeBtn");

    const code = codeEditor.value.trim();

    if (!code) {

        outputBox.textContent =
            "Please write some Python code first.";

        return;
    }

    outputBox.textContent =
        "Running your Python code...";

    runButton.disabled = true;

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/python/run`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({ code: code })
            }
        );

        const data = await response.json();

        if (data.success) {

            outputBox.textContent =
                data.output ||
                "Code executed successfully. No output.";

        } else {

            outputBox.textContent = explainPythonError(
                data.error_type || "PythonError",
                data.error || data.message || "Unknown error",
                data.line
            );
        }

    } catch (error) {

        outputBox.textContent =
            "Connection error: Unable to connect to Python backend.";

        console.error(error);

    } finally {

        runButton.disabled = false;
    }
}


// ==========================================
// 12. CLEAR PYTHON EDITOR
// ==========================================

function clearPythonCode() {

    document.getElementById("pythonCode").value = "";

    document.getElementById("pythonOutput").textContent =
        "Your output will appear here...";
}


// ==========================================
// 13. INITIALIZE WEBSITE
// ==========================================

startQuiz();

// ==========================================
// 14. CODELEARN AUTHENTICATION & DATABASE
// ==========================================

// Automatically connect to Codespaces backend
const API_BASE_URL = location.hostname.endsWith(".app.github.dev")
    ? `${location.protocol}//${location.hostname.replace(/-\d+\.app\.github\.dev$/, "-5000.app.github.dev")}`
    : "http://127.0.0.1:5000";

let resultSaved = false;


// ==========================================
// 15. SHOW LOGIN / REGISTER FORMS
// ==========================================

function showLoginForm() {
    document.getElementById("loginForm").classList.add("active");
    document.getElementById("registerForm").classList.remove("active");
    document.getElementById("authMessage").innerText = "";
}

function showRegisterForm() {
    document.getElementById("registerForm").classList.add("active");
    document.getElementById("loginForm").classList.remove("active");
    document.getElementById("authMessage").innerText = "";
}


// ==========================================
// 16. UPDATE NAVBAR AFTER LOGIN
// ==========================================

function updateAuthNavbar() {
    const token = localStorage.getItem("codelearnToken");
    const name = localStorage.getItem("codelearnName");

    document.getElementById("loginNavBtn").style.display =
        token ? "none" : "inline-block";

    document.getElementById("logoutBtn").style.display =
        token ? "inline-block" : "none";

    document.getElementById("studentWelcome").innerText =
        token ? "Welcome, " + name : "";
}


// ==========================================
// 17. STUDENT REGISTRATION
// ==========================================

async function registerStudent() {
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    const message = document.getElementById("authMessage");

    if (!name || !email || !password) {
        message.innerText = "Please fill all fields.";
        return;
    }

    try {
        message.innerText = "Creating your account...";

        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed.");
        }

        localStorage.setItem("codelearnToken", data.token);
        localStorage.setItem("codelearnName", data.student.name);

        updateAuthNavbar();

        message.innerText = "Registration successful! Welcome to CodeLearn.";

        document.getElementById("registerName").value = "";
        document.getElementById("registerEmail").value = "";
        document.getElementById("registerPassword").value = "";

        setTimeout(() => showPage("dashboard"), 1000);

    } catch (error) {
        message.innerText = error.message;
    }
}


// ==========================================
// 18. STUDENT LOGIN
// ==========================================

async function loginStudent() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("authMessage");

    if (!email || !password) {
        message.innerText = "Please enter email and password.";
        return;
    }

    try {
        message.innerText = "Logging in...";

        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed.");
        }

        localStorage.setItem("codelearnToken", data.token);
        localStorage.setItem("codelearnName", data.student.name);

        updateAuthNavbar();

        message.innerText = "Login successful!";

        document.getElementById("loginPassword").value = "";

        await loadStudentProgress();

        setTimeout(() => showPage("dashboard"), 700);

    } catch (error) {
        message.innerText = error.message;
    }
}


// ==========================================
// 19. STUDENT LOGOUT
// ==========================================

function logoutStudent() {
    localStorage.removeItem("codelearnToken");
    localStorage.removeItem("codelearnName");

    updateAuthNavbar();

    document.getElementById("authMessage").innerText =
        "You have been logged out.";

    showPage("home");
}


// ==========================================
// 20. LOAD STUDENT PROGRESS FROM DATABASE
// ==========================================

async function loadStudentProgress() {
    const token = localStorage.getItem("codelearnToken");

    if (!token) {
        document.getElementById("progressStatus").innerText =
            "Please login to track your progress.";
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/progress/me`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load progress.");
        }

        const summary = data.summary;

        document.getElementById("progressScore").innerText =
            "Best Score: " + summary.bestScore;

        document.getElementById("progressLevel").innerText =
            "Beginner Level";

        document.getElementById("progressStatus").innerText =
            "Total Quiz Attempts: " + summary.totalAttempts +
            " | Average Score: " + summary.averageScore;

    } catch (error) {
        document.getElementById("progressStatus").innerText =
            "Unable to load progress. Please login again if your session expired.";
    }
}


// ==========================================
// 21. SAVE QUIZ RESULT TO DATABASE
// 
// ==========================================
// 21. SAVE QUIZ PROGRESS TO DATABASE
// ==========================================

async function saveQuizProgress() {
    const token = localStorage.getItem("codelearnToken");

    const attemptedQuestions =
        questionIndex + (answered ? 1 : 0);

    if (!token) {
        document.getElementById("result").innerText +=
            " Please login to save your score.";
        return;
    }

    if (attemptedQuestions < 1 || resultSaved) {
        return;
    }

    resultSaved = true;

    try {
        const response = await fetch(`${API_BASE_URL}/api/progress/quiz`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                score: score,
                totalQuestions: attemptedQuestions
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not save quiz result.");
        }

        document.getElementById("result").innerText +=
            " Your score has been saved successfully!";

        await loadStudentProgress();

    } catch (error) {
        resultSaved = false;

        document.getElementById("result").innerText +=
            " Score saving failed: " + error.message;
    }
}


// ==========================================
// 22. SUBMIT QUIZ ANYTIME
// ==========================================

async function submitQuizNow() {

    const attemptedQuestions =
        questionIndex + (answered ? 1 : 0);

    if (attemptedQuestions < 1) {
        document.getElementById("result").innerText =
            "Please attempt at least one question before submitting.";
        return;
    }

    if (resultSaved) return;

    const confirmSubmit = confirm(
        "You attempted " + attemptedQuestions +
        " out of " + questionBank.length +
        " questions. Do you want to submit your quiz?"
    );

    if (!confirmSubmit) return;

    quizCompleted = true;

    document.getElementById("options").style.display = "none";

    document.getElementById("question").innerText =
        "Quiz Submitted Successfully!";

    document.getElementById("result").innerText =
        "You attempted " + attemptedQuestions +
        " out of " + questionBank.length + " questions.";

    document.getElementById("score").innerText =
        "Your Score: " + score;

    const nextButton = document.querySelector(".next-btn");
    if (nextButton) {
        nextButton.style.display = "none";
    }

    const submitButton = document.getElementById("submitQuizBtn");
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.innerText = "Submitted";
    }

    await saveQuizProgress();
}


// ==========================================
// 23. CONNECT EXISTING QUIZ WITH DATABASE
// ==========================================

const originalStartQuiz = startQuiz;
const originalNextQuestion = nextQuestion;

startQuiz = function () {
    resultSaved = false;

    const options = document.getElementById("options");
    if (options) options.style.display = "";

    const nextButton = document.querySelector(".next-btn");
    if (nextButton) nextButton.style.display = "";

    const submitButton = document.getElementById("submitQuizBtn");
    if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerText = "Submit Quiz";
        submitButton.style.display = "";
    }

    originalStartQuiz();
};

nextQuestion = function () {
    originalNextQuestion();

    if (quizCompleted) {
        saveQuizProgress();
    }
};


// ==========================================
// 24. CONNECT DASHBOARD WITH DATABASE
// ==========================================

const originalShowPage = showPage;

showPage = function (pageId) {
    originalShowPage(pageId);

    if (pageId === "dashboard") {
        loadStudentProgress();
    }
};


// ==========================================
// 25. INITIALIZE AUTHENTICATION
// ==========================================

updateAuthNavbar();

if (localStorage.getItem("codelearnToken")) {
    loadStudentProgress();
}
