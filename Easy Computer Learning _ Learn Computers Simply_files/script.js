function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const btn = document.getElementById('dark-toggle');
  if (btn) btn.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
}

const courseData = {
  fundamentals: {
    title: "Computer Fundamentals - Study Notes",
    lessons: [
      { heading: "Lesson 1: What is a Computer?", text: "A computer is an electronic device that accepts raw data (Input), processes it using the CPU (Processing), and gives meaningful results (Output). Major parts include Monitor, CPU, Keyboard, and Mouse." },
      { heading: "Lesson 2: Hardware vs Software", text: "Hardware refers to physical parts you can touch (RAM, Hard Disk, Keyboard). Software refers to programs and operating systems (Windows 11, MS Word, Chrome) that tell hardware what to do." },
      { heading: "Lesson 3: File Management in Windows", text: "Use File Explorer (Win + E) to organize files into folders. Use Ctrl + C to copy, Ctrl + V to paste, and F2 to rename any file quickly." }
    ]
  },
  msoffice: {
    title: "MS Office (Word, Excel, PPT) - Study Notes",
    lessons: [
      { heading: "Lesson 1: Microsoft Word Basics", text: "MS Word is used for creating letters, resumes, and reports. Use formatting tools like Bold (Ctrl+B), Italic (Ctrl+I), Alignment, and Page Margins for clean documents." },
      { heading: "Lesson 2: Microsoft Excel Formulas", text: "Excel organizes data in rows and columns. Essential formulas start with '=' such as =SUM(A1:A5), =AVERAGE(B1:B5), and =IF(C1>=33, 'Pass', 'Fail')." },
      { heading: "Lesson 3: Microsoft PowerPoint", text: "PowerPoint helps build visual slide decks. Keep text short, use bullet points, add slide transitions, and press F5 to start your presentation." }
    ]
  },
  webdev: {
    title: "HTML & CSS Basics - Study Notes",
    lessons: [
      { heading: "Lesson 1: Introduction to HTML", text: "HTML (HyperText Markup Language) creates the structure of a webpage using tags like <h1> for headings, <p> for paragraphs, <a> for links, and <img> for images." },
      { heading: "Lesson 2: Styling with CSS", text: "CSS (Cascading Style Sheets) controls colors, fonts, spacing, and layout. You can style elements using properties like color, background-color, padding, and display: flex." },
      { heading: "Lesson 3: Building Your First Page", text: "Open Visual Studio Code, create an index.html file, write basic HTML tags, and open the file in Chrome to see your live webpage." }
    ]
  }
};

function openCourse(courseKey) {
  const course = courseData[courseKey];
  if (!course) return;
  document.getElementById('lesson-course-title').textContent = course.title;
  document.getElementById('lesson-content').innerHTML = course.lessons.map(l => `
    <div class="lesson-item">
      <h4>${l.heading}</h4>
      <p>${l.text}</p>
    </div>
  `).join('');
  const lessonView = document.getElementById('lesson-view');
  lessonView.style.display = 'block';
  lessonView.scrollIntoView({ behavior: 'smooth' });
}

function closeCourse() {
  document.getElementById('lesson-view').style.display = 'none';
}

const quizData = {
  fundamentals: [
    { q: "1. Which part is known as the brain of the computer?", options: ["Monitor", "CPU", "Keyboard", "Mouse"], ans: 1 },
    { q: "2. Which of the following is an Input device?", options: ["Printer", "Speaker", "Scanner", "Monitor"], ans: 2 },
    { q: "3. What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Run All Memory", "Rapid Action Machine"], ans: 1 }
  ],
  msoffice: [
    { q: "1. Every formula in MS Excel must start with which symbol?", options: ["+", "#", "=", "@"], ans: 2 },
    { q: "2. Which shortcut key is used to save a document in MS Word?", options: ["Ctrl + P", "Ctrl + S", "Ctrl + A", "Ctrl + Z"], ans: 1 },
    { q: "3. Which MS Office app is best for creating slide presentations?", options: ["MS Word", "MS Access", "MS Excel", "MS PowerPoint"], ans: 3 }
  ],
  webdev: [
    { q: "1. What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Management", "Home Tool Markup Language"], ans: 0 },
    { q: "2. Which tag is used for the largest heading in HTML?", options: ["<head>", "<h6>", "<h1>", "<header>"], ans: 2 },
    { q: "3. Which CSS property changes the text color?", options: ["font-color", "text-style", "color", "background"], ans: 2 }
  ]
};

let currentQuizTopic = '';

function loadQuiz(topic) {
  currentQuizTopic = topic;
  const questions = quizData[topic];
  const container = document.getElementById('quiz-container');
  document.getElementById('quiz-score-box').style.display = 'none';
  let html = questions.map((item, idx) => `
    <div class="quiz-q">
      <p>${item.q}</p>
      ${item.options.map((opt, optIdx) => `<label><input type="radio" name="q${idx}" value="${optIdx}"> ${opt}</label>`).join('')}
    </div>
  `).join('');
  html += `<div style="text-align:center;"><button type="button" class="btn-primary" onclick="submitQuiz()">Submit Quiz</button></div>`;
  container.innerHTML = html;
}

function submitQuiz() {
  const questions = quizData[currentQuizTopic];
  let score = 0;
  questions.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    if (selected && parseInt(selected.value) === item.ans) score++;
  });
  const scoreBox = document.getElementById('quiz-score-box');
  scoreBox.style.display = 'block';
  scoreBox.textContent = `You scored ${score} out of ${questions.length}!`;
}

let timer = null, timeLeft = 30, isTypingStarted = false;

function handleTyping() {
  const sample = document.getElementById('typing-sample').textContent.trim();
  const input = document.getElementById('typing-input').value;
  if (!isTypingStarted && input.length > 0) {
    isTypingStarted = true;
    timer = setInterval(() => {
      timeLeft--;
      document.getElementById('typing-time').textContent = timeLeft + 's';
      if (timeLeft <= 0) { clearInterval(timer); document.getElementById('typing-input').disabled = true; }
    }, 1000);
  }
  let correctChars = 0;
  for (let i = 0; i < input.length; i++) { if (input[i] === sample[i]) correctChars++; }
  document.getElementById('typing-acc').textContent = (input.length > 0 ? Math.round((correctChars / input.length) * 100) : 100) + '%';
  const elapsedMinutes = (30 - timeLeft) / 60 || (1 / 60);
  const words = input.trim().split(/\s+/).filter(w => w.length > 0).length;
  document.getElementById('typing-wpm').textContent = Math.round(words / elapsedMinutes) + ' WPM';
}

function resetTypingTest() {
  clearInterval(timer); timeLeft = 30; isTypingStarted = false;
  const inputBox = document.getElementById('typing-input');
  inputBox.value = ''; inputBox.disabled = false;
  document.getElementById('typing-time').textContent = '30s';
  document.getElementById('typing-wpm').textContent = '0 WPM';
  document.getElementById('typing-acc').textContent = '100%';
}

function filterShortcuts() {
  const query = document.getElementById('shortcut-search').value.toLowerCase();
  document.querySelectorAll('#shortcuts-body tr').forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
  });
}

function generateCertificate() {
  const name = document.getElementById('cert-name').value.trim();
  const course = document.getElementById('cert-course').value;
  if (!name) { alert("Please enter your full name first!"); return; }
  document.getElementById('display-cert-name').textContent = name;
  document.getElementById('display-cert-course').textContent = course;
  document.getElementById('display-cert-date').textContent = new Date().toLocaleDateString('en-IN');
  const certBox = document.getElementById('cert-box');
  certBox.style.display = 'block';
  certBox.scrollIntoView({ behavior: 'smooth' });
}

function submitContact(e) {
  e.preventDefault();
  document.getElementById('contact-status').textContent = "Thank you! Your message has been received.";
  e.target.reset();
}
