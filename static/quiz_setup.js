document.getElementById('quizSetupForm').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const quizName = document.getElementById('quizName').value;
    const quizDate = document.getElementById('quizDate').value;
    const questionLimit = document.getElementById('questionLimit').value; // Get selected question limit
  
    // Simulating a fetch to save the quiz and get an ID
    fetch('/create_quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizName, quizDate, questionLimit }) // Send question limit as well
    })
    .then(response => response.json())
    .then(data => {
      if (data.status === 'success') {
        const quizId = data.quiz_id;  // Assume response contains a quiz ID
        // Redirect to Add Questions page with quiz ID in the URL path
        window.location.href = `/dashboard/quizzes/add_questions/${quizId}?limit=${questionLimit}`;
      } else {
        alert('Failed to create quiz. Try again.');
      }
    })
    .catch(error => console.error('Error:', error));
  });
  