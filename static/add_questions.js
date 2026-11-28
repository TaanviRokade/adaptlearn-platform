// document.addEventListener('DOMContentLoaded', function () {
//   const quizForm = document.getElementById('quizForm');
//   const questionsContainer = document.getElementById('questions-container');
//   const addQuestionBtn = document.getElementById('addQuestionBtn');

//   let questionCount = 0;

//   // Get quizId from URL
//   const quizId = window.location.pathname.split('/').pop();

//   addQuestionBtn.addEventListener('click', function () {
//       questionCount++;
//       const questionCard = document.createElement('div');
//       questionCard.classList.add('question-card');
//       questionCard.innerHTML = `
//           <div class="form-group">
//               <label for="questionText-${questionCount}">Question Text</label>
//               <input type="text" id="questionText-${questionCount}" placeholder="Enter question text" required>
//           </div>
//           <div class="form-group">
//               <label for="questionType-${questionCount}">Question Type</label>
//               <select id="questionType-${questionCount}">
//                   <option value="multipleChoice">Multiple Choice</option>
//                   <option value="trueFalse">True/False</option>
//                   <option value="shortAnswer">Short Answer</option>
//               </select>
//           </div>
//           <div class="form-group">
//               <label for="difficulty-${questionCount}">Difficulty Level</label>
//               <select id="difficulty-${questionCount}">
//                   <option value="easy">Easy</option>
//                   <option value="medium">Medium</option>
//                   <option value="hard">Hard</option>
//               </select>
//           </div>
//           <div id="options-container-${questionCount}" class="options-container"></div>
//           <div id="correct-answer-container-${questionCount}" class="correct-answer-container"></div>
//           <button type="button" class="delete-question-btn">Delete Question</button>
//       `;

//       questionsContainer.appendChild(questionCard);

//       const questionTypeSelect = document.getElementById(`questionType-${questionCount}`);
//       const optionsContainer = document.getElementById(`options-container-${questionCount}`);
//       const correctAnswerContainer = document.getElementById(`correct-answer-container-${questionCount}`);

//       questionTypeSelect.addEventListener('change', function () {
//           optionsContainer.innerHTML = '';  
//           correctAnswerContainer.innerHTML = ''; 

//           if (questionTypeSelect.value === 'multipleChoice') {
//               createMultipleChoiceOptions(optionsContainer, questionCount);
//               createCorrectAnswerSelect(correctAnswerContainer, questionCount, 4);
//           } else if (questionTypeSelect.value === 'trueFalse') {
//               createTrueFalseOptions(optionsContainer, questionCount);
//               createCorrectAnswerSelect(correctAnswerContainer, questionCount, 2);
//           } else if (questionTypeSelect.value === 'shortAnswer') {
//               createCorrectAnswerInput(correctAnswerContainer, questionCount);
//           }
//       });

//       createMultipleChoiceOptions(optionsContainer, questionCount);
//       createCorrectAnswerSelect(correctAnswerContainer, questionCount, 4);

//       const deleteBtn = questionCard.querySelector('.delete-question-btn');
//       deleteBtn.addEventListener('click', function () {
//           questionsContainer.removeChild(questionCard);
//       });
//   });

//   function createMultipleChoiceOptions(container, questionId) {
//       for (let i = 0; i < 4; i++) {
//           const optionInput = document.createElement('input');
//           optionInput.type = 'text';
//           optionInput.placeholder = `Option ${i + 1}`;
//           optionInput.id = `option-${questionId}-${i}`;
//           container.appendChild(optionInput);
//       }
//   }

//   function createTrueFalseOptions(container, questionId) {
//       const trueOption = createRadioOption(`trueFalse-${questionId}`, 'True');
//       const falseOption = createRadioOption(`trueFalse-${questionId}`, 'False');
//       container.appendChild(trueOption);
//       container.appendChild(falseOption);
//   }

//   function createRadioOption(name, value) {
//       const container = document.createElement('div');
//       const option = document.createElement('input');
//       option.type = 'radio';
//       option.name = name;
//       option.value = value;
//       const label = document.createElement('label');
//       label.textContent = value;
//       container.appendChild(option);
//       container.appendChild(label);
//       return container;
//   }

//   function createCorrectAnswerSelect(container, questionId, optionCount) {
//       const select = document.createElement('select');
//       select.id = `correctAnswer-${questionId}`;
//       for (let i = 1; i <= optionCount; i++) {
//           const option = document.createElement('option');
//           option.value = i;
//           option.textContent = `Option ${i}`;
//           select.appendChild(option);
//       }
//       container.appendChild(select);
//   }

//   function createCorrectAnswerInput(container, questionId) {
//       const input = document.createElement('input');
//       input.type = 'text';
//       input.id = `correctAnswer-${questionId}`;
//       input.placeholder = 'Enter correct answer for short answer';
//       container.appendChild(input);
//   }

//   quizForm.addEventListener('submit', function (e) {
//       e.preventDefault();

//       const quizData = {
//           quizId: quizId,
//           questions: []
//       };

//       const questions = questionsContainer.querySelectorAll('.question-card');
//       let isValid = true;

//       questions.forEach(function (questionCard, index) {
//           const questionText = document.getElementById(`questionText-${index + 1}`).value.trim();
//           const questionType = document.getElementById(`questionType-${index + 1}`).value;
//           const difficulty = document.getElementById(`difficulty-${index + 1}`).value;

//           quizData.questions.push({
//               questionText,
//               questionType,
//               difficulty,
//               options,
//               correctAnswer
//           });
//       });

//       if (!isValid) {
//           return;
//       }

//       console.log('Quiz Data:', quizData);

//       fetch(`/save_quiz/${quizId}`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(quizData)
//       })
//       .then(response => response.json())
//       .then(data => {
//         if (data.status === 'warning') {
//             alert(data.message);  // Show an alert but allow submission
//         } else if (data.status === 'success') {
//             alert('Quiz updated successfully!');
//         } else {
//             alert('Error: ' + data.message);
//         }
//     })
//       .catch(error => {
//           console.error('Error saving quiz:', error);
//       });
//   });
// });

// document.addEventListener('DOMContentLoaded', function () {
//     const quizForm = document.getElementById('quizForm');
//     const questionsContainer = document.getElementById('questions-container');
//     const addQuestionBtn = document.getElementById('addQuestionBtn');
  
//     let questionCount = 0;
    
//     // Get quizId from URL
//     const quizId = window.location.pathname.split('/').pop(); // Assumes the quizId is at the end of the URL
  
//     addQuestionBtn.addEventListener('click', function () {
//       questionCount++;
//       const questionCard = document.createElement('div');
//       questionCard.classList.add('question-card');
//       questionCard.innerHTML = `
//         <div class="form-group">
//           <label for="questionText-${questionCount}">Question Text</label>
//           <input type="text" id="questionText-${questionCount}" placeholder="Enter question text" required>
//         </div>
//         <div class="form-group">
//           <label for="questionType-${questionCount}">Question Type</label>
//           <select id="questionType-${questionCount}">
//             <option value="multipleChoice">Multiple Choice</option>
//             <option value="trueFalse">True/False</option>
//             <option value="shortAnswer">Short Answer</option>
//           </select>
//         </div>
//         <div class="form-group">
//           <label for="difficulty-${questionCount}">Difficulty Level</label>
//           <select id="difficulty-${questionCount}">
//             <option value="easy">Easy</option>
//             <option value="medium">Medium</option>
//             <option value="hard">Hard</option>
//           </select>
//         </div>
//         <div id="options-container-${questionCount}" class="options-container"></div>
//         <div id="correct-answer-container-${questionCount}" class="correct-answer-container"></div>
//         <button type="button" class="delete-question-btn">Delete Question</button>
//       `;
  
//       questionsContainer.appendChild(questionCard);
  
//       const questionTypeSelect = document.getElementById(`questionType-${questionCount}`);
//       const optionsContainer = document.getElementById(`options-container-${questionCount}`);
//       const correctAnswerContainer = document.getElementById(`correct-answer-container-${questionCount}`);
  
//       questionTypeSelect.addEventListener('change', function () {
//         const selectedType = questionTypeSelect.value;
//         optionsContainer.innerHTML = '';  // Clear previous options
//         correctAnswerContainer.innerHTML = ''; // Clear previous correct answer field
  
//         if (selectedType === 'multipleChoice') {
//           createMultipleChoiceOptions(optionsContainer, questionCount);
//           createCorrectAnswerSelect(correctAnswerContainer, questionCount, 4);
//         } else if (selectedType === 'trueFalse') {
//           createTrueFalseOptions(optionsContainer, questionCount);
//           createCorrectAnswerSelect(correctAnswerContainer, questionCount, 2);
//         } else if (selectedType === 'shortAnswer') {
//           createCorrectAnswerInput(correctAnswerContainer, questionCount);
//         }
//       });
  
//       createMultipleChoiceOptions(optionsContainer, questionCount);
//       createCorrectAnswerSelect(correctAnswerContainer, questionCount, 4);
  
//       const deleteBtn = questionCard.querySelector('.delete-question-btn');
//       deleteBtn.addEventListener('click', function () {
//         questionsContainer.removeChild(questionCard);
//       });
//     });
  
//     function createMultipleChoiceOptions(container, questionId) {
//       for (let i = 0; i < 4; i++) {
//         const optionInput = document.createElement('input');
//         optionInput.type = 'text';
//         optionInput.placeholder = `Option ${i + 1}`;
//         optionInput.id = `option-${questionId}-${i}`;
//         container.appendChild(optionInput);
//       }
//     }
  
//     function createTrueFalseOptions(container, questionId) {
//       const trueOption = createRadioOption(`trueFalse-${questionId}`, 'True');
//       const falseOption = createRadioOption(`trueFalse-${questionId}`, 'False');
//       container.appendChild(trueOption);
//       container.appendChild(falseOption);
//     }
  
//     function createRadioOption(name, value) {
//       const container = document.createElement('div');
//       const option = document.createElement('input');
//       option.type = 'radio';
//       option.name = name;
//       option.value = value;
//       const label = document.createElement('label');
//       label.textContent = value;
//       container.appendChild(option);
//       container.appendChild(label);
//       return container;
//     }
  
//     function createCorrectAnswerSelect(container, questionId, optionCount) {
//       const select = document.createElement('select');
//       select.id = `correctAnswer-${questionId}`;
//       for (let i = 1; i <= optionCount; i++) {
//         const option = document.createElement('option');
//         option.value = i;
//         option.textContent = `Option ${i}`;
//         select.appendChild(option);
//       }
//       container.appendChild(select);
//     }
  
//     function createCorrectAnswerInput(container, questionId) {
//       const input = document.createElement('input');
//       input.type = 'text';
//       input.id = `correctAnswer-${questionId}`;
//       input.placeholder = 'Enter correct answer for short answer';
//       container.appendChild(input);
//     }
  
//     quizForm.addEventListener('submit', function (e) {
//       e.preventDefault();
  
//       const quizData = {
//         quizId: quizId, // Add quizId to the data
//         questions: []
//       };
  
//       const questions = questionsContainer.querySelectorAll('.question-card');
//       questions.forEach(function (questionCard, index) {
//         const questionText = document.getElementById(`questionText-${index + 1}`).value;
//         const questionType = document.getElementById(`questionType-${index + 1}`).value;
//         const difficulty = document.getElementById(`difficulty-${index + 1}`).value;
  
//         const options = [];
//         if (questionType === 'multipleChoice') {
//           for (let i = 0; i < 4; i++) {
//             const optionText = document.getElementById(`option-${index + 1}-${i}`).value;
//             options.push(optionText);
//           }
//         }
  
//         let correctAnswer;
//         if (questionType === 'trueFalse') {
//           const selectedRadio = document.querySelector(`input[name="trueFalse-${index + 1}"]:checked`);
//           if (selectedRadio) {
//             correctAnswer = selectedRadio.value;  // It will be either "True" or "False"
//           }
//         } else {
//           correctAnswer = document.getElementById(`correctAnswer-${index + 1}`).value;
//         }
  
//         quizData.questions.push({
//           questionText,
//           questionType,
//           difficulty,
//           options,
//           correctAnswer
//         });
//       });
  
//       console.log('Quiz Data:', quizData);
//       // Send data to the backend (using fetch or similar method)
//       fetch(`/save_quiz/${quizId}`, {  // Use the quizId in the URL
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(quizData)
//       })
//         .then(response => response.json())
//         .then(data => {
//           console.log('Quiz saved successfully:', data);
//           alert('Quiz created successfully!');
//           quizForm.reset();
//         })
//         .catch(error => {
//           console.error('Error saving quiz:', error);
//         });
//     });
//   });

document.addEventListener('DOMContentLoaded', function () {
  const quizForm = document.getElementById('quizForm');
  const questionsContainer = document.getElementById('questions-container');
  const addQuestionBtn = document.getElementById('addQuestionBtn');

  let questionCount = 0;

  // Get quizId from URL
  const quizId = window.location.pathname.split('/').pop(); // Assumes the quizId is at the end of the URL

  addQuestionBtn.addEventListener('click', function () {
    questionCount++;
    const questionCard = document.createElement('div');
    questionCard.classList.add('question-card');
    questionCard.innerHTML = `
      <div class="form-group">
        <label for="questionText-${questionCount}">Question Text</label>
        <input type="text" id="questionText-${questionCount}" placeholder="Enter question text" required>
      </div>
      <div class="form-group">
        <label for="questionType-${questionCount}">Question Type</label>
        <select id="questionType-${questionCount}" required>
          <option value="">Select Type</option>
          <option value="multipleChoice">Multiple Choice</option>
          <option value="trueFalse">True/False</option>
          <option value="shortAnswer">Short Answer</option>
        </select>
      </div>
      <div class="form-group">
        <label for="difficulty-${questionCount}">Difficulty Level</label>
        <select id="difficulty-${questionCount}" required>
          <option value="">Select Difficulty</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
      <div id="options-container-${questionCount}" class="options-container"></div>
      <div id="correct-answer-container-${questionCount}" class="correct-answer-container"></div>
      <button type="button" class="delete-question-btn">Delete Question</button>
    `;

    questionsContainer.appendChild(questionCard);

    const questionTypeSelect = document.getElementById(`questionType-${questionCount}`);
    const optionsContainer = document.getElementById(`options-container-${questionCount}`);
    const correctAnswerContainer = document.getElementById(`correct-answer-container-${questionCount}`);

    questionTypeSelect.addEventListener('change', function () {
      const selectedType = questionTypeSelect.value;
      optionsContainer.innerHTML = ''; 
      correctAnswerContainer.innerHTML = ''; 

      if (selectedType === 'multipleChoice') {
        createMultipleChoiceOptions(optionsContainer, questionCount);
        createCorrectAnswerSelect(correctAnswerContainer, questionCount, 4);
      } else if (selectedType === 'trueFalse') {
        createTrueFalseOptions(optionsContainer, questionCount);
        createCorrectAnswerSelect(correctAnswerContainer, questionCount, 2);
      } else if (selectedType === 'shortAnswer') {
        createCorrectAnswerInput(correctAnswerContainer, questionCount);
      }
    });

    createMultipleChoiceOptions(optionsContainer, questionCount);
    createCorrectAnswerSelect(correctAnswerContainer, questionCount, 4);

    const deleteBtn = questionCard.querySelector('.delete-question-btn');
    deleteBtn.addEventListener('click', function () {
      questionsContainer.removeChild(questionCard);
    });
  });

  function createMultipleChoiceOptions(container, questionId) {
    for (let i = 0; i < 4; i++) {
      const optionInput = document.createElement('input');
      optionInput.type = 'text';
      optionInput.placeholder = `Option ${i + 1}`;
      optionInput.id = `option-${questionId}-${i}`;
      optionInput.required = true;  
      container.appendChild(optionInput);
    }
  }

  function createTrueFalseOptions(container, questionId) {
    const trueOption = createRadioOption(`trueFalse-${questionId}`, 'True');
    const falseOption = createRadioOption(`trueFalse-${questionId}`, 'False');
    container.appendChild(trueOption);
    container.appendChild(falseOption);
  }

  function createRadioOption(name, value) {
    const container = document.createElement('div');
    const option = document.createElement('input');
    option.type = 'radio';
    option.name = name;
    option.value = value;
    const label = document.createElement('label');
    label.textContent = value;
    container.appendChild(option);
    container.appendChild(label);
    return container;
  }

  function createCorrectAnswerSelect(container, questionId, optionCount) {
    const select = document.createElement('select');
    select.id = `correctAnswer-${questionId}`;  
    for (let i = 1; i <= optionCount; i++) {
      const option = document.createElement('option');
      option.value = i;
      option.textContent = `Option ${i}`;
      select.appendChild(option);
    }
    container.appendChild(select);
  }

  function createCorrectAnswerInput(container, questionId) {
    const input = document.createElement('input');
    input.type = 'text';
    input.id = `correctAnswer-${questionId}`;
    input.placeholder = 'Enter correct answer';
    input.required = true;  
    container.appendChild(input);
  }

  quizForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const quizData = {
      quizId: quizId,
      questions: []
    };

    const questions = questionsContainer.querySelectorAll('.question-card');
    questions.forEach(function (questionCard, index) {
      const questionText = document.getElementById(`questionText-${index + 1}`).value;
      const questionType = document.getElementById(`questionType-${index + 1}`).value;
      const difficulty = document.getElementById(`difficulty-${index + 1}`).value;

      const options = [];
      if (questionType === 'multipleChoice') {
        for (let i = 0; i < 4; i++) {
          const optionText = document.getElementById(`option-${index + 1}-${i}`).value;
          options.push(optionText);
        }
      }

      let correctAnswer;
      if (questionType === 'trueFalse') {
        const selectedRadio = document.querySelector(`input[name="trueFalse-${index + 1}"]:checked`);
        if (selectedRadio) {
          correctAnswer = selectedRadio.value; 
        }
      } else {
        correctAnswer = document.getElementById(`correctAnswer-${index + 1}`).value;
      }

      quizData.questions.push({
        questionText,
        questionType,
        difficulty,
        options,
        correctAnswer
      });
    });

    console.log('Quiz Data:', quizData);
    // Send data to the backend (using fetch or similar method)
    fetch(`/save_quiz/${quizId}`, {  // Use the quizId in the URL
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quizData)
    })
      .then(response => response.json())
      .then(data => {
        console.log('Quiz saved successfully:', data);
        alert('Quiz created successfully!');
        quizForm.reset();
      })
      .catch(error => {
        console.error('Error saving quiz:', error);
      });
  });
});