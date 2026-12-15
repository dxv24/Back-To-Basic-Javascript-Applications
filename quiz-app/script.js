const quizData = [
  {
    question: "Which keyword declares a block-scoped variable?",
    a: "var",
    b: "let",
    c: "function",
    d: "return",
  },
  {
    question: "Which method converts JSON into a JavaScript value?",
    a: "JSON.stringify()",
    b: "JSON.convert()",
    c: "JSON.parse()",
    d: "JSON.object()",
  },
  {
    question: "Which method adds an element to the end of an array?",
    a: "push()",
    b: "pop()",
    c: "shift()",
    d: "unshift()",
  },
  {
    question: "What does DOM stand for?",
    a: "Data Object Model",
    b: "Document Object Method",
    c: "Digital Object Model",
    d: "Document Object Model",
  },
];
const question = document.querySelector(".Question");
const optionInput = document.querySelectorAll("#options");
let index = 0;
let loadQuestion = function () {
  let data = quizData[index];
  question.innerText = `${index + 1} - ${data.question}`;
  optionInput[0];
};
loadQuestion();
