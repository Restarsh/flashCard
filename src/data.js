export const flashcards = [
  {
    id: 1,
    question: "What is the difference between == and === in JavaScript?",
    answer: "== is loose equality, comparing values after type coercion. === is strict equality, comparing both value and type without coercion."
  },
  {
    id: 2,
    question: "How do you declare a variable in JavaScript?",
    answer: "You can declare a variable using var, let, or const. var is function-scoped, while let and const are block-scoped. const cannot be reassigned."
  },
  {
    id: 3,
    question: "What is a closure in JavaScript?",
    answer: "A closure is a function that has access to its own scope, the outer function's scope, and the global scope, even after the outer function has returned."
  },
  {
    id: 4,
    question: "What is the difference between null and undefined?",
    answer: "undefined means a variable has been declared but not assigned a value. null is an assignment value representing no value or an empty value."
  },
  {
    id: 5,
    question: "How do you create an object in JavaScript?",
    answer: "You can create an object using object literal syntax: const obj = { key: value }; or using the new keyword with a constructor function or class."
  },
  {
    id: 6,
    question: "What is the purpose of the 'this' keyword in JavaScript?",
    answer: "The 'this' keyword refers to the object it belongs to. Its value depends on how a function is called (its execution context)."
  },
  {
    id: 7,
    question: "What is event bubbling in JavaScript?",
    answer: "Event bubbling is a mechanism where an event triggered on an element propagates up through its ancestors in the DOM tree."
  },
  {
    id: 8,
    question: "How do you prevent the default behavior of an event?",
    answer: "You can prevent the default behavior by calling event.preventDefault() on the event object."
  },
  {
    id: 9,
    question: "What is the difference between setTimeout and setInterval?",
    answer: "setTimeout executes a function once after a specified delay. setInterval executes a function repeatedly at specified intervals."
  },
  {
    id: 10,
    question: "What is a callback function in JavaScript?",
    answer: "A callback function is a function passed as an argument to another function, to be executed after the outer function has completed."
  }
];
