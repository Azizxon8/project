// FlashCards Pro - Interactive Learning Game

 // ----- Data Model -----
 const STORAGE_KEYS = {
   progress: 'flashcards.progress.v1',
   theme: 'flashcards.theme.v1',
   completedCards: 'flashcards.completed.v1',
   currentLevel: 'flashcards.level.v1',
   levelProgress: 'flashcards.levelProgress.v1'
 };

 // Level System Configuration
 const LEVEL_CONFIG = {
   questionsPerLevel: 20,
   levels: [
     {
       level: 1,
       name: 'Beginner',
       description: 'Basic concepts and fundamentals',
       difficulty: 'Easy',
       color: '#10b981'
     },
     {
       level: 2,
       name: 'Elementary',
       description: 'Building on basics with simple applications',
       difficulty: 'Easy',
       color: '#3b82f6'
     },
     {
       level: 3,
       name: 'Intermediate',
       description: 'More complex concepts and problem solving',
       difficulty: 'Medium',
       color: '#f59e0b'
     },
     {
       level: 4,
       name: 'Advanced',
       description: 'Challenging problems and advanced topics',
       difficulty: 'Hard',
       color: '#ef4444'
     },
     {
       level: 5,
       name: 'Expert',
       description: 'Master level problems and complex scenarios',
       difficulty: 'Expert',
       color: '#8b5cf6'
     }
   ]
 };

// Flashcard Data
const flashcardData = [
  // Mathematics
  {
    id: 'math-1',
    topic: 'math',
    question: 'What is the square root of 144?',
    answer: '12',
    options: ['10', '11', '12', '13'],
    correctIndex: 2
  },
  {
    id: 'math-2',
    topic: 'math',
    question: 'What is 15% of 200?',
    answer: '30',
    options: ['25', '30', '35', '40'],
    correctIndex: 1
  },
  {
    id: 'math-3',
    topic: 'math',
    question: 'What is the value of π (pi) to 2 decimal places?',
    answer: '3.14',
    options: ['3.12', '3.14', '3.16', '3.18'],
    correctIndex: 1
  },
  {
    id: 'math-4',
    topic: 'math',
    question: 'What is the formula for the area of a circle?',
    answer: 'A = πr²',
    options: ['A = 2πr', 'A = πr²', 'A = πd', 'A = 2πr²'],
    correctIndex: 1
  },
  
  // Science
  {
    id: 'science-1',
    topic: 'science',
    question: 'What is the chemical symbol for gold?',
    answer: 'Au',
    options: ['Ag', 'Au', 'Fe', 'Cu'],
    correctIndex: 1
  },
  {
    id: 'science-2',
    topic: 'science',
    question: 'What is the largest planet in our solar system?',
    answer: 'Jupiter',
    options: ['Mars', 'Saturn', 'Jupiter', 'Neptune'],
    correctIndex: 2
  },
  {
    id: 'science-3',
    topic: 'science',
    question: 'What is the atomic number of carbon?',
    answer: '6',
    options: ['4', '5', '6', '7'],
    correctIndex: 2
  },
  {
    id: 'science-4',
    topic: 'science',
    question: 'What is the hardest natural substance on Earth?',
    answer: 'Diamond',
    options: ['Steel', 'Diamond', 'Quartz', 'Granite'],
    correctIndex: 1
  },
  
  // History
  {
    id: 'history-1',
    topic: 'history',
    question: 'In what year did World War II end?',
    answer: '1945',
    options: ['1943', '1944', '1945', '1946'],
    correctIndex: 2
  },
  {
    id: 'history-2',
    topic: 'history',
    question: 'Who was the first President of the United States?',
    answer: 'George Washington',
    options: ['Thomas Jefferson', 'John Adams', 'George Washington', 'Benjamin Franklin'],
    correctIndex: 2
  },
  {
    id: 'history-3',
    topic: 'history',
    question: 'What year did Columbus discover America?',
    answer: '1492',
    options: ['1490', '1491', '1492', '1493'],
    correctIndex: 2
  },
  {
    id: 'history-4',
    topic: 'history',
    question: 'Which empire was ruled by Julius Caesar?',
    answer: 'Roman Empire',
    options: ['Greek Empire', 'Roman Empire', 'Egyptian Empire', 'Persian Empire'],
    correctIndex: 1
  },
  
  // Language
  {
    id: 'language-1',
    topic: 'language',
    question: 'What is the past tense of "go"?',
    answer: 'Went',
    options: ['Gone', 'Went', 'Going', 'Goes'],
    correctIndex: 1
  },
  {
    id: 'language-2',
    topic: 'language',
    question: 'What is a synonym for "happy"?',
    answer: 'Joyful',
    options: ['Sad', 'Joyful', 'Angry', 'Tired'],
    correctIndex: 1
  },
  {
    id: 'language-3',
    topic: 'language',
    question: 'What is the plural of "child"?',
    answer: 'Children',
    options: ['Childs', 'Children', 'Childes', 'Childen'],
    correctIndex: 1
  },
  {
    id: 'language-4',
    topic: 'language',
    question: 'What type of word is "quickly"?',
    answer: 'Adverb',
    options: ['Noun', 'Verb', 'Adjective', 'Adverb'],
    correctIndex: 3
  },
  
  // English Language
  {
    id: 'english-1',
    topic: 'english',
    question: 'What is the correct form: "I ___ to school every day"?',
    answer: 'go',
    options: ['go', 'goes', 'going', 'went'],
    correctIndex: 0
  },
  {
    id: 'english-2',
    topic: 'english',
    question: 'Which word is a pronoun?',
    answer: 'They',
    options: ['Run', 'They', 'Quickly', 'Beautiful'],
    correctIndex: 1
  },
  {
    id: 'english-3',
    topic: 'english',
    question: 'What is the comparative form of "good"?',
    answer: 'Better',
    options: ['Gooder', 'Better', 'More good', 'Best'],
    correctIndex: 1
  },
  {
    id: 'english-4',
    topic: 'english',
    question: 'Complete: "She ___ reading a book"?',
    answer: 'is',
    options: ['am', 'is', 'are', 'be'],
    correctIndex: 1
  },
  {
    id: 'english-5',
    topic: 'english',
    question: 'What is the opposite of "big"?',
    answer: 'Small',
    options: ['Large', 'Small', 'Huge', 'Giant'],
    correctIndex: 1
  },
  {
    id: 'english-6',
    topic: 'english',
    question: 'Which sentence is correct?',
    answer: 'I have been to Paris',
    options: ['I have been to Paris', 'I have been in Paris', 'I have been at Paris', 'I have been on Paris'],
    correctIndex: 0
  },
  
  // Russian Language
  {
    id: 'russian-1',
    topic: 'russian',
    question: 'Как сказать "Привет" на английском?',
    answer: 'Hello',
    options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
    correctIndex: 1
  },
  {
    id: 'russian-2',
    topic: 'russian',
    question: 'Что означает слово "дом"?',
    answer: 'House',
    options: ['Car', 'House', 'Book', 'Tree'],
    correctIndex: 1
  },
  {
    id: 'russian-3',
    topic: 'russian',
    question: 'Как сказать "Спасибо" на английском?',
    answer: 'Thank you',
    options: ['Please', 'Thank you', 'Sorry', 'Excuse me'],
    correctIndex: 1
  },
  {
    id: 'russian-4',
    topic: 'russian',
    question: 'Что означает "красный"?',
    answer: 'Red',
    options: ['Blue', 'Green', 'Red', 'Yellow'],
    correctIndex: 2
  },
  {
    id: 'russian-5',
    topic: 'russian',
    question: 'Как сказать "Да" на английском?',
    answer: 'Yes',
    options: ['No', 'Yes', 'Maybe', 'Please'],
    correctIndex: 1
  },
     {
     id: 'russian-6',
     topic: 'russian',
     question: 'Что означает слово "машина"?',
     answer: 'Car',
     options: ['Car', 'Bus', 'Train', 'Bicycle'],
     correctIndex: 0
   },
   
   // Additional flashcards for Level 2 (Elementary)
   {
     id: 'math-5',
     topic: 'math',
     question: 'What is 25% of 80?',
     answer: '20',
     options: ['15', '20', '25', '30'],
     correctIndex: 1
   },
   {
     id: 'math-6',
     topic: 'math',
     question: 'What is the perimeter of a square with side length 5?',
     answer: '20',
     options: ['15', '20', '25', '30'],
     correctIndex: 1
   },
   {
     id: 'science-5',
     topic: 'science',
     question: 'What is the chemical symbol for silver?',
     answer: 'Ag',
     options: ['Au', 'Ag', 'Fe', 'Cu'],
     correctIndex: 1
   },
   {
     id: 'science-6',
     topic: 'science',
     question: 'What is the closest planet to the Sun?',
     answer: 'Mercury',
     options: ['Venus', 'Mercury', 'Mars', 'Earth'],
     correctIndex: 1
   },
   {
     id: 'history-5',
     topic: 'history',
     question: 'Who was the first Emperor of Rome?',
     answer: 'Augustus',
     options: ['Julius Caesar', 'Augustus', 'Nero', 'Caligula'],
     correctIndex: 1
   },
   {
     id: 'history-6',
     topic: 'history',
     question: 'What year did the Berlin Wall fall?',
     answer: '1989',
     options: ['1987', '1989', '1991', '1993'],
     correctIndex: 1
   },
   {
     id: 'english-7',
     topic: 'english',
     question: 'What is the superlative form of "good"?',
     answer: 'Best',
     options: ['Goodest', 'Best', 'Most good', 'Better'],
     correctIndex: 1
   },
   {
     id: 'english-8',
     topic: 'english',
     question: 'Which word is a conjunction?',
     answer: 'And',
     options: ['Quickly', 'And', 'Beautiful', 'Running'],
     correctIndex: 1
   },
   {
     id: 'russian-7',
     topic: 'russian',
     question: 'Как сказать "Нет" на английском?',
     answer: 'No',
     options: ['Yes', 'No', 'Maybe', 'Please'],
     correctIndex: 1
   },
   {
     id: 'russian-8',
     topic: 'russian',
     question: 'Что означает "синий"?',
     answer: 'Blue',
     options: ['Red', 'Green', 'Blue', 'Yellow'],
     correctIndex: 2
   },
   
   // Additional flashcards for Level 3 (Intermediate)
   {
     id: 'math-7',
     topic: 'math',
     question: 'What is the square root of 225?',
     answer: '15',
     options: ['12', '13', '14', '15'],
     correctIndex: 3
   },
   {
     id: 'math-8',
     topic: 'math',
     question: 'What is the formula for the volume of a cube?',
     answer: 'V = s³',
     options: ['V = s²', 'V = s³', 'V = 2s', 'V = 3s'],
     correctIndex: 1
   },
   {
     id: 'science-7',
     topic: 'science',
     question: 'What is the atomic number of oxygen?',
     answer: '8',
     options: ['6', '7', '8', '9'],
     correctIndex: 2
   },
   {
     id: 'science-8',
     topic: 'science',
     question: 'What is the largest organ in the human body?',
     answer: 'Skin',
     options: ['Heart', 'Brain', 'Liver', 'Skin'],
     correctIndex: 3
   },
   {
     id: 'history-7',
     topic: 'history',
     question: 'In what year did World War I begin?',
     answer: '1914',
     options: ['1912', '1914', '1916', '1918'],
     correctIndex: 1
   },
   {
     id: 'history-8',
     topic: 'history',
     question: 'Who was the first woman to win a Nobel Prize?',
     answer: 'Marie Curie',
     options: ['Marie Curie', 'Rosalind Franklin', 'Jane Goodall', 'Dorothy Hodgkin'],
     correctIndex: 0
   },
   {
     id: 'english-9',
     topic: 'english',
     question: 'What is the past participle of "write"?',
     answer: 'Written',
     options: ['Wrote', 'Written', 'Writing', 'Writes'],
     correctIndex: 1
   },
   {
     id: 'english-10',
     topic: 'english',
     question: 'Which sentence uses the correct tense?',
     answer: 'I have been studying for two hours',
     options: ['I am studying for two hours', 'I have been studying for two hours', 'I study for two hours', 'I studied for two hours'],
     correctIndex: 1
   },
   {
     id: 'russian-9',
     topic: 'russian',
     question: 'Как сказать "Извините" на английском?',
     answer: 'Sorry',
     options: ['Please', 'Thank you', 'Sorry', 'Excuse me'],
     correctIndex: 2
   },
   {
     id: 'russian-10',
     topic: 'russian',
     question: 'Что означает слово "книга"?',
     answer: 'Book',
     options: ['Book', 'Pen', 'Paper', 'Table'],
     correctIndex: 0
   },
   
   // Additional flashcards for Level 4 (Advanced)
   {
     id: 'math-9',
     topic: 'math',
     question: 'What is the value of e (Euler\'s number) to 2 decimal places?',
     answer: '2.72',
     options: ['2.71', '2.72', '2.73', '2.74'],
     correctIndex: 1
   },
   {
     id: 'math-10',
     topic: 'math',
     question: 'What is the derivative of x²?',
     answer: '2x',
     options: ['x', '2x', 'x²', '2x²'],
     correctIndex: 1
   },
   {
     id: 'science-9',
     topic: 'science',
     question: 'What is the chemical formula for water?',
     answer: 'H₂O',
     options: ['CO₂', 'H₂O', 'O₂', 'N₂'],
     correctIndex: 1
   },
   {
     id: 'science-10',
     topic: 'science',
     question: 'What is the speed of light in vacuum?',
     answer: '299,792,458 m/s',
     options: ['299,792,458 m/s', '300,000,000 m/s', '299,792,000 m/s', '300,000,000 km/s'],
     correctIndex: 0
   },
   {
     id: 'history-9',
     topic: 'history',
     question: 'What year did the French Revolution begin?',
     answer: '1789',
     options: ['1787', '1789', '1791', '1793'],
     correctIndex: 1
   },
   {
     id: 'history-10',
     topic: 'history',
     question: 'Who was the first President of the Soviet Union?',
     answer: 'Mikhail Gorbachev',
     options: ['Vladimir Lenin', 'Joseph Stalin', 'Mikhail Gorbachev', 'Boris Yeltsin'],
     correctIndex: 2
   },
   {
     id: 'english-11',
     topic: 'english',
     question: 'What is a gerund?',
     answer: 'A verb form ending in -ing used as a noun',
     options: ['A verb form ending in -ing used as a noun', 'A past tense verb', 'An adjective', 'An adverb'],
     correctIndex: 0
   },
   {
     id: 'english-12',
     topic: 'english',
     question: 'Which sentence contains a subjunctive mood?',
     answer: 'If I were you, I would go',
     options: ['I am going to the store', 'If I were you, I would go', 'She is reading a book', 'They have finished'],
     correctIndex: 1
   },
   {
     id: 'russian-11',
     topic: 'russian',
     question: 'Как сказать "До свидания" на английском?',
     answer: 'Goodbye',
     options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
     correctIndex: 1
   },
   {
     id: 'russian-12',
     topic: 'russian',
     question: 'Что означает "большой"?',
     answer: 'Big',
     options: ['Small', 'Big', 'New', 'Old'],
     correctIndex: 1
   },
   
   // Additional flashcards for Level 5 (Expert)
   {
     id: 'math-11',
     topic: 'math',
     question: 'What is the value of the golden ratio (φ)?',
     answer: '1.618',
     options: ['1.414', '1.618', '2.718', '3.142'],
     correctIndex: 1
   },
   {
     id: 'math-12',
     topic: 'math',
     question: 'What is the integral of x²?',
     answer: 'x³/3 + C',
     options: ['x²/2 + C', 'x³/3 + C', '2x + C', 'x + C'],
     correctIndex: 1
   },
   {
     id: 'science-11',
     topic: 'science',
     question: 'What is the Heisenberg Uncertainty Principle?',
     answer: 'Cannot simultaneously know position and momentum precisely',
     options: ['Cannot simultaneously know position and momentum precisely', 'Energy equals mass times speed of light squared', 'Every action has an equal and opposite reaction', 'Matter cannot be created or destroyed'],
     correctIndex: 0
   },
   {
     id: 'science-12',
     topic: 'science',
     question: 'What is the atomic number of uranium?',
     answer: '92',
     options: ['88', '90', '92', '94'],
     correctIndex: 2
   },
   {
     id: 'history-11',
     topic: 'history',
     question: 'What year did the Roman Empire officially end?',
     answer: '476 CE',
     options: ['410 CE', '476 CE', '1453 CE', '1806 CE'],
     correctIndex: 1
   },
   {
     id: 'history-12',
     topic: 'history',
     question: 'Who was the last Tsar of Russia?',
     answer: 'Nicholas II',
     options: ['Alexander III', 'Nicholas II', 'Alexander II', 'Nicholas I'],
     correctIndex: 1
   },
   {
     id: 'english-13',
     topic: 'english',
     question: 'What is an oxymoron?',
     answer: 'A figure of speech with contradictory terms',
     options: ['A figure of speech with contradictory terms', 'A word that sounds like its meaning', 'A comparison using like or as', 'An exaggeration for effect'],
     correctIndex: 0
   },
   {
     id: 'english-14',
     topic: 'english',
     question: 'Which literary device is used in "The wind whispered through the trees"?',
     answer: 'Personification',
     options: ['Metaphor', 'Simile', 'Personification', 'Alliteration'],
     correctIndex: 2
   },
   {
     id: 'russian-13',
     topic: 'russian',
     question: 'Как сказать "Пожалуйста" на английском?',
     answer: 'Please',
     options: ['Thank you', 'Sorry', 'Please', 'Excuse me'],
     correctIndex: 2
   },
   {
     id: 'russian-14',
     topic: 'russian',
     question: 'Что означает "новый"?',
     answer: 'New',
     options: ['Old', 'New', 'Big', 'Small'],
     correctIndex: 1
   }
 ];

 // State Management
 let currentTheme = loadFromLocalStorage(STORAGE_KEYS.theme, 'light');
 let completedCards = loadFromLocalStorage(STORAGE_KEYS.completedCards, []);
 let currentLevel = loadFromLocalStorage(STORAGE_KEYS.currentLevel, 1);
 let levelProgress = loadFromLocalStorage(STORAGE_KEYS.levelProgress, []);
 let filteredCards = [];
 let currentFilter = 'all';
 let currentSearch = '';

 // ----- Elements -----
 const elements = {
   themeToggle: document.getElementById('themeToggle'),
   searchInput: document.getElementById('searchInput'),
   topicSelect: document.getElementById('topicSelect'),
   flashcardsGrid: document.getElementById('flashcardsGrid'),
   progressPercentage: document.getElementById('progressPercentage'),
   progressFill: document.getElementById('progressFill'),
   completedCards: document.getElementById('completedCards'),
   totalCards: document.getElementById('totalCards'),
   resetBtn: document.getElementById('resetBtn'),
   shuffleBtn: document.getElementById('shuffleBtn'),
   currentLevel: document.getElementById('currentLevel'),
   levelProgressFill: document.getElementById('levelProgressFill'),
   levelDescription: document.getElementById('levelDescription')
 };

// ----- Theme Management -----
function initializeTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon();
}

function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon();
  saveToLocalStorage(STORAGE_KEYS.theme, currentTheme);
}

function updateThemeIcon() {
  const icon = elements.themeToggle.querySelector('i');
  icon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

 // ----- Level Management -----
 function getCurrentLevelConfig() {
   return LEVEL_CONFIG.levels.find(l => l.level === currentLevel) || LEVEL_CONFIG.levels[0];
 }

 function getLevelCards(level) {
   const startIndex = (level - 1) * LEVEL_CONFIG.questionsPerLevel;
   const endIndex = startIndex + LEVEL_CONFIG.questionsPerLevel;
   return flashcardData.slice(startIndex, endIndex);
 }

 function updateLevelDisplay() {
   const levelConfig = getCurrentLevelConfig();
   elements.currentLevel.textContent = currentLevel;
   elements.levelDescription.textContent = `${levelConfig.name} Level - ${levelConfig.description}`;
   
   // Update level progress
   const levelCards = getLevelCards(currentLevel);
   const completedInLevel = levelCards.filter(card => completedCards.includes(card.id)).length;
   const levelPercentage = Math.round((completedInLevel / LEVEL_CONFIG.questionsPerLevel) * 100);
   elements.levelProgressFill.style.width = `${levelPercentage}%`;
   
   // Update level number color
   elements.currentLevel.style.color = levelConfig.color;
 }

 function checkLevelCompletion() {
   const levelCards = getLevelCards(currentLevel);
   const completedInLevel = levelCards.filter(card => completedCards.includes(card.id)).length;
   
   if (completedInLevel >= LEVEL_CONFIG.questionsPerLevel) {
     // Level completed!
     if (currentLevel < LEVEL_CONFIG.levels.length) {
       currentLevel++;
       saveToLocalStorage(STORAGE_KEYS.currentLevel, currentLevel);
       showLevelUpMessage();
       updateLevelDisplay();
       filterCards(); // Refresh cards for new level
     } else {
       showMaxLevelMessage();
     }
   }
 }

 function showLevelUpMessage() {
   const levelConfig = getCurrentLevelConfig();
   const message = document.createElement('div');
   message.className = 'level-up-message';
   message.innerHTML = `
     <div class="level-up-content">
       <i class="fas fa-star"></i>
       <h3>Level Up!</h3>
       <p>Congratulations! You've reached ${levelConfig.name} Level</p>
       <button onclick="this.parentElement.parentElement.remove()">Continue</button>
     </div>
   `;
   document.body.appendChild(message);
   
   // Auto-remove after 5 seconds
   setTimeout(() => {
     if (message.parentElement) {
       message.remove();
     }
   }, 5000);
 }

 function showMaxLevelMessage() {
   const message = document.createElement('div');
   message.className = 'level-up-message';
   message.innerHTML = `
     <div class="level-up-content">
       <i class="fas fa-trophy"></i>
       <h3>Master Achieved!</h3>
       <p>You've completed all levels! You're a true expert!</p>
       <button onclick="this.parentElement.parentElement.remove()">Continue</button>
     </div>
   `;
   document.body.appendChild(message);
   
   setTimeout(() => {
     if (message.parentElement) {
       message.remove();
     }
   }, 5000);
 }

 // ----- Progress Management -----
 function updateProgress() {
   const levelCards = getLevelCards(currentLevel);
   const completedInLevel = levelCards.filter(card => completedCards.includes(card.id)).length;
   const percentage = Math.round((completedInLevel / LEVEL_CONFIG.questionsPerLevel) * 100);
   
   elements.progressPercentage.textContent = `${percentage}%`;
   elements.progressFill.style.width = `${percentage}%`;
   elements.completedCards.textContent = completedInLevel;
   elements.totalCards.textContent = LEVEL_CONFIG.questionsPerLevel;
   
   updateLevelDisplay();
   saveToLocalStorage(STORAGE_KEYS.completedCards, completedCards);
   saveToLocalStorage(STORAGE_KEYS.currentLevel, currentLevel);
 }

 function markCardAsCompleted(cardId) {
   if (!completedCards.includes(cardId)) {
     completedCards.push(cardId);
     updateProgress();
     checkLevelCompletion();
   }
 }

 function resetProgress() {
   if (confirm('Are you sure you want to reset all progress? This action cannot be undone.')) {
     completedCards = [];
     currentLevel = 1;
     saveToLocalStorage(STORAGE_KEYS.currentLevel, currentLevel);
     updateProgress();
     filterCards();
   }
 }

// ----- Flashcard Management -----
function createFlashcard(card) {
  const template = document.getElementById('flashcardTemplate');
  const clone = template.content.cloneNode(true);
  const flashcard = clone.querySelector('.flashcard');
  
  // Set card data
  flashcard.dataset.topic = card.topic;
  flashcard.dataset.id = card.id;
  
  // Set front content
  const question = flashcard.querySelector('.card-question');
  const topic = flashcard.querySelector('.card-topic');
  question.textContent = card.question;
  topic.textContent = card.topic;
  
  // Set back content
  const answer = flashcard.querySelector('.card-answer');
  const optionsContainer = flashcard.querySelector('.options-container');
  answer.textContent = card.answer;
  
  // Create options
  card.options.forEach((option, index) => {
    const optionElement = document.createElement('div');
    optionElement.className = 'option';
    optionElement.textContent = option;
    optionElement.dataset.index = index;
    
    optionElement.addEventListener('click', (e) => {
      e.stopPropagation();
      handleOptionClick(flashcard, card, index);
    });
    
    optionsContainer.appendChild(optionElement);
  });
  
  // Add click event for flipping
  flashcard.addEventListener('click', () => {
    if (!flashcard.classList.contains('answered')) {
      flashcard.classList.toggle('flipped');
    }
  });
  
  return flashcard;
}

function handleOptionClick(flashcard, card, selectedIndex) {
  const options = flashcard.querySelectorAll('.option');
  const feedback = flashcard.querySelector('.feedback');
  const feedbackIcon = flashcard.querySelector('.feedback-icon');
  const feedbackText = flashcard.querySelector('.feedback-text');
  
  // Disable all options
  options.forEach(option => {
    option.style.pointerEvents = 'none';
  });
  
  // Mark as answered
  flashcard.classList.add('answered');
  
  // Check if correct
  const isCorrect = selectedIndex === card.correctIndex;
  
  // Update option styles
  options.forEach((option, index) => {
    if (index === selectedIndex) {
      option.classList.add(isCorrect ? 'correct' : 'incorrect');
    } else if (index === card.correctIndex) {
      option.classList.add('correct');
    }
  });
  
  // Show feedback
  feedback.style.display = 'flex';
  feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
  feedbackIcon.className = `fas ${isCorrect ? 'fa-check' : 'fa-times'}`;
  feedbackText.textContent = isCorrect ? 'Correct!' : 'Incorrect!';
  
  // Mark as completed if correct
  if (isCorrect) {
    markCardAsCompleted(card.id);
  }
  
  // Auto-flip back after delay
  setTimeout(() => {
    flashcard.classList.remove('flipped');
    setTimeout(() => {
      // Reset card state
      flashcard.classList.remove('answered');
      options.forEach(option => {
        option.classList.remove('correct', 'incorrect', 'selected');
        option.style.pointerEvents = 'auto';
      });
      feedback.style.display = 'none';
    }, 300);
  }, 2000);
}

function renderFlashcards() {
  elements.flashcardsGrid.innerHTML = '';
  
  filteredCards.forEach(card => {
    const flashcard = createFlashcard(card);
    elements.flashcardsGrid.appendChild(flashcard);
  });
}

function filterCards() {
  // Get current level cards
  const levelCards = getLevelCards(currentLevel);
  
  filteredCards = levelCards.filter(card => {
    const matchesTopic = currentFilter === 'all' || card.topic === currentFilter;
    const matchesSearch = card.question.toLowerCase().includes(currentSearch.toLowerCase()) ||
                         card.answer.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesTopic && matchesSearch;
  });
  
  renderFlashcards();
}

function shuffleCards() {
  filteredCards = [...filteredCards].sort(() => Math.random() - 0.5);
  renderFlashcards();
}

// ----- Search and Filter -----
function handleSearch() {
  currentSearch = elements.searchInput.value.trim();
  filterCards();
}

function handleTopicFilter() {
  currentFilter = elements.topicSelect.value;
  filterCards();
}

// ----- LocalStorage Utilities -----
function saveToLocalStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

function loadFromLocalStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return fallback;
  }
}

// ----- Event Listeners -----
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme
  initializeTheme();
  
  // Initialize level display
  updateLevelDisplay();
  
  // Initialize progress
  updateProgress();
  
  // Render initial flashcards
  filterCards();
  
  // Theme toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Search functionality
  elements.searchInput.addEventListener('input', handleSearch);
  
  // Topic filter
  elements.topicSelect.addEventListener('change', handleTopicFilter);
  
  // Control buttons
  elements.resetBtn.addEventListener('click', resetProgress);
  elements.shuffleBtn.addEventListener('click', shuffleCards);
  
  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Toggle theme with Ctrl+T
    if (e.ctrlKey && e.key === 't') {
      e.preventDefault();
      toggleTheme();
    }
    
    // Reset progress with Ctrl+R
    if (e.ctrlKey && e.key === 'r') {
      e.preventDefault();
      resetProgress();
    }
    
    // Shuffle cards with Ctrl+S
    if (e.ctrlKey && e.key === 's') {
      e.preventDefault();
      shuffleCards();
    }
  });
  
  // Add smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// ----- Accessibility Features -----
function announceProgress() {
  const completedCount = completedCards.length;
  const totalCount = flashcardData.length;
  const percentage = Math.round((completedCount / totalCount) * 100);
  
  // Create a live region for screen readers
  let liveRegion = document.getElementById('live-region');
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'live-region';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.style.position = 'absolute';
    liveRegion.style.left = '-10000px';
    liveRegion.style.width = '1px';
    liveRegion.style.height = '1px';
    liveRegion.style.overflow = 'hidden';
    document.body.appendChild(liveRegion);
  }
  
  liveRegion.textContent = `Progress updated: ${completedCount} of ${totalCount} cards completed (${percentage}%)`;
}

// ----- Performance Optimizations -----
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Debounce search input
const debouncedSearch = debounce(handleSearch, 300);
elements.searchInput.addEventListener('input', debouncedSearch);

// ----- Error Handling -----
window.addEventListener('error', (e) => {
  console.error('Application error:', e.error);
  // Could add error reporting here
});

// ----- Service Worker Registration (for PWA features) -----
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// ----- Export for testing -----
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    flashcardData,
    completedCards,
    currentTheme,
    updateProgress,
    markCardAsCompleted,
    resetProgress,
    filterCards,
    shuffleCards
  };
}
