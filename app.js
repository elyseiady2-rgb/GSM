// Configuration globale
const ITEMS_PER_PAGE = 12;
let currentPage = 1;
let filteredCommands = [...allCommands];
let currentQuizIndex = 0;
let quizScore = 0;
let quizAnswers = [];
let selectedExercise = null;

// Initialiser l'application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    renderCommands();
    setupEventListeners();
    loadExercises();
    initializeQuiz();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    document.getElementById('searchInput').addEventListener('input', filterAndRender);
    document.getElementById('categoryFilter').addEventListener('change', filterAndRender);
    document.getElementById('difficultyFilter').addEventListener('change', filterAndRender);
}

// ===== SEARCH ET FILTER =====
function filterAndRender() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const difficultyFilter = document.getElementById('difficultyFilter').value;

    filteredCommands = allCommands.filter(cmd => {
        const matchSearch = cmd.name.toLowerCase().includes(searchTerm) || 
                          cmd.description.toLowerCase().includes(searchTerm) ||
                          cmd.usage.toLowerCase().includes(searchTerm);
        const matchCategory = !categoryFilter || cmd.category === categoryFilter;
        const matchDifficulty = !difficultyFilter || cmd.difficulty === difficultyFilter;
        return matchSearch && matchCategory && matchDifficulty;
    });

    currentPage = 1;
    renderCommands();
}

// ===== PAGINATION =====
function renderCommands() {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const paginatedCommands = filteredCommands.slice(start, end);

    const container = document.getElementById('commandsContainer');
    container.innerHTML = '';

    paginatedCommands.forEach(cmd => {
        const card = createCommandCard(cmd);
        container.appendChild(card);
    });

    updatePagination();
    document.getElementById('resultsCount').textContent = filteredCommands.length;
}

function createCommandCard(cmd) {
    const card = document.createElement('div');
    card.className = 'bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition cursor-pointer';
    card.style.cursor = 'pointer';
    card.onclick = () => showCommandDetail(cmd);

    const difficultyColor = {
        'Débutant': 'bg-green-900 text-green-200',
        'Intermédiaire': 'bg-yellow-900 text-yellow-200',
        'Avancé': 'bg-red-900 text-red-200'
    }[cmd.difficulty] || 'bg-gray-700';

    card.innerHTML = `
        <div class="flex justify-between items-start mb-3">
            <h3 class="text-lg font-bold text-blue-400 font-mono">${cmd.name}</h3>
            <span class="px-2 py-1 rounded text-xs font-semibold ${difficultyColor}">
                ${cmd.difficulty}
            </span>
        </div>
        <p class="text-gray-300 mb-3">${cmd.description}</p>
        <div class="text-xs text-gray-400 mb-2">
            <span class="inline-block bg-gray-700 px-2 py-1 rounded mr-2">${cmd.category}</span>
        </div>
        <p class="text-gray-400 text-sm font-mono bg-gray-900 p-2 rounded">
            ${cmd.usage}
        </p>
    `;

    return card;
}

function showCommandDetail(cmd) {
    alert(`
📌 COMMANDE: ${cmd.name}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Description: ${cmd.description}
Catégorie: ${cmd.category}
Difficulté: ${cmd.difficulty}

Usage: ${cmd.usage}

Exemple: ${cmd.exemple}

Détails: ${cmd.details}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `);
}

function nextPage() {
    const maxPage = Math.ceil(filteredCommands.length / ITEMS_PER_PAGE);
    if (currentPage < maxPage) {
        currentPage++;
        renderCommands();
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderCommands();
    }
}

function updatePagination() {
    const maxPage = Math.ceil(filteredCommands.length / ITEMS_PER_PAGE);
    document.getElementById('pageIndicator').textContent = `Page ${currentPage} / ${maxPage}`;
}

// ===== ONGLETS =====
function switchTab(tabName) {
    // Hide all tabs
    document.getElementById('commander-tab').classList.add('hidden');
    document.getElementById('exercises-tab').classList.add('hidden');
    document.getElementById('quiz-tab').classList.add('hidden');

    // Remove active border from all buttons
    document.getElementById('tab-commander').classList.remove('border-blue-500', 'text-blue-400');
    document.getElementById('tab-commander').classList.add('border-transparent', 'text-gray-400');
    document.getElementById('tab-exercises').classList.remove('border-blue-500', 'text-blue-400');
    document.getElementById('tab-exercises').classList.add('border-transparent', 'text-gray-400');
    document.getElementById('tab-quiz').classList.remove('border-blue-500', 'text-blue-400');
    document.getElementById('tab-quiz').classList.add('border-transparent', 'text-gray-400');

    // Show selected tab
    const tabElement = document.getElementById(`${tabName}-tab`);
    if (tabElement) {
        tabElement.classList.remove('hidden');
    }

    // Add active border to selected button
    const btnElement = document.getElementById(`tab-${tabName}`);
    if (btnElement) {
        btnElement.classList.remove('border-transparent', 'text-gray-400');
        btnElement.classList.add('border-blue-500', 'text-blue-400');
    }
}

// ===== EXERCICES =====
function loadExercises() {
    const exercises = [
        {
            id: 1,
            title: "Exercice 1: Navigation de Base",
            description: "Apprenez à naviguer dans le système de fichiers",
            tasks: [
                "Utilisez 'pwd' pour voir le répertoire courant",
                "Créez un dossier 'test' avec 'mkdir test'",
                "Naviguez dans le dossier avec 'cd test'",
                "Retournez au parent avec 'cd ..'",
                "Listez les fichiers avec 'ls -la'"
            ]
        },
        {
            id: 2,
            title: "Exercice 2: Gestion de Fichiers",
            description: "Pratiquez les commandes basiques de fichiers",
            tasks: [
                "Créez un fichier avec 'touch monfile.txt'",
                "Ajoutez du texte: 'echo \"Hello\" > monfile.txt'",
                "Affichez le contenu: 'cat monfile.txt'",
                "Copiez le fichier: 'cp monfile.txt copy.txt'",
                "Supprimez le fichier: 'rm copy.txt'"
            ]
        },
        {
            id: 3,
            title: "Exercice 3: Permissions",
            description: "Maîtrisez les permissions de fichiers",
            tasks: [
                "Créez un script: 'echo \"#!/bin/bash\" > script.sh'",
                "Rendez-le exécutable: 'chmod +x script.sh'",
                "Vérifiez les permissions: 'ls -l script.sh'",
                "Changez les permissions: 'chmod 755 script.sh'",
                "Changez le propriétaire: 'chown user:group script.sh'"
            ]
        },
        {
            id: 4,
            title: "Exercice 4: Recherche de Texte",
            description: "Apprenez grep et find",
            tasks: [
                "Créez un fichier de test avec plusieurs lignes",
                "Cherchez du texte: 'grep \"mot\" fichier.txt'",
                "Cherchez récursivement: 'find . -name \"*.txt\"'",
                "Combinez: 'grep -r \"motif\" .'",
                "Comptez les occurrences: 'grep -c \"motif\" fichier.txt'"
            ]
        },
        {
            id: 5,
            title: "Exercice 5: Processus",
            description: "Gérez les processus système",
            tasks: [
                "Listez les processus: 'ps aux'",
                "Affichez l'arborescence: 'pstree'",
                "Consultez le monitoring: 'top'",
                "Terminez un processus: 'kill -9 PID'",
                "Monitorez en temps réel: 'watch -n 1 \"ps aux\"'"
            ]
        },
        {
            id: 6,
            title: "Exercice 6: Réseautique",
            description: "Testez les commandes réseau",
            tasks: [
                "Testez la connectivité: 'ping google.com'",
                "Voir l'IP: 'ip addr show' ou 'ifconfig'",
                "Testez un serveur: 'telnet google.com 80'",
                "Requête DNS: 'dig google.com'",
                "Voir les connexions: 'netstat -tulpn'"
            ]
        }
    ];

    const container = document.getElementById('exercisesContainer');
    container.innerHTML = '';

    exercises.forEach(ex => {
        const exerciseEl = document.createElement('div');
        exerciseEl.className = 'bg-gray-700 rounded-lg p-6 border-l-4 border-blue-500';
        exerciseEl.innerHTML = `
            <h3 class="text-xl font-bold text-white mb-2">${ex.title}</h3>
            <p class="text-gray-300 mb-4">${ex.description}</p>
            <div class="bg-gray-800 rounded p-4 mb-4">
                <p class="text-gray-400 font-semibold mb-2">Tâches:</p>
                <ol class="list-decimal list-inside space-y-2">
                    ${ex.tasks.map(task => `<li class="text-gray-300"><iconify-icon icon="mdi:console" class="text-base mr-1"></iconify-icon>${task}</li>`).join('')}
                </ol>
            </div>
            <button onclick="startExercise(${ex.id})" class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-semibold flex items-center gap-2">
                <iconify-icon icon="mdi:play-circle-outline"></iconify-icon>
                Commencer
            </button>
        `;
        container.appendChild(exerciseEl);
    });
}

function startExercise(id) {
    selectedExercise = id;
    alert(`Exercice ${id} démarré! 🎯\n\nOuvrez un terminal et exécutez les tâches.\nAppuyez sur OK quand vous avez terminé!`);
}

// ===== QUIZ =====
const quizQuestions = [
    {
        question: "Quelle commande affiche le répertoire courant?",
        options: ["cd", "pwd", "ls", "mv"],
        correct: 1
    },
    {
        question: "Comment rendre un fichier exécutable?",
        options: ["chmod -x file", "chmod +x file", "chown +x file", "chmod 000 file"],
        correct: 1
    },
    {
        question: "Quelle commande liste les fichiers avec détails?",
        options: ["ls", "ls -l", "ls -a", "cat"],
        correct: 1
    },
    {
        question: "Comment changer le propriétaire d'un fichier?",
        options: ["chmod", "chown", "chgrp", "chmod u+x"],
        correct: 1
    },
    {
        question: "Quel est le Wildcard pour 'tous les fichiers'?",
        options: ["?", "#", "*", "&"],
        correct: 2
    },
    {
        question: "Comment chercher du texte dans un fichier?",
        options: ["find", "grep", "cat", "less"],
        correct: 1
    },
    {
        question: "Que fait 'sudo'?",
        options: ["Chercher fichiers", "Exécuter en root", "Supprimer fichiers", "Changer répertoire"],
        correct: 1
    },
    {
        question: "Comment compresser en TAR?",
        options: ["tar -x", "tar -czf", "tar -l", "tar -p"],
        correct: 1
    },
    {
        question: "Quelle commande affiche l'IP?",
        options: ["hostname", "ifconfig", "nslookup", "route"],
        correct: 1
    },
    {
        question: "Comment tester connectivité réseau?",
        options: ["dig", "nslookup", "ping", "netstat"],
        correct: 2
    },
    {
        question: "Comment voir les processus en cours?",
        options: ["ps", "ps aux", "top", "kill"],
        correct: 1
    },
    {
        question: "Comment créer un répertoire?",
        options: ["md", "mkdir", "cr", "touch"],
        correct: 1
    },
    {
        question: "Quelle option de ls affiche fichiers cachés?",
        options: ["-l", "-h", "-a", "-r"],
        correct: 2
    },
    {
        question: "Comment copier avec structures?",
        options: ["cp", "cp -r", "mv", "ln"],
        correct: 1
    },
    {
        question: "Que fait 'tail -f'?",
        options: ["Affiche fin", "Suit en temps réel", "Efface", "Fusionne"],
        correct: 1
    }
];

function initializeQuiz() {
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const container = document.getElementById('quizContainer');
    const resultsDiv = document.getElementById('quizResults');

    if (currentQuizIndex >= quizQuestions.length) {
        calculateQuizScore();
        container.style.display = 'none';
        resultsDiv.style.display = 'block';
        return;
    }

    const question = quizQuestions[currentQuizIndex];
    container.innerHTML = `
        <div class="bg-gray-700 rounded-lg p-6 mb-6">
            <h3 class="text-lg font-bold text-white mb-4">
                Question ${currentQuizIndex + 1}/${quizQuestions.length}
            </h3>
            <p class="text-white mb-6 text-lg">${question.question}</p>
            <div class="space-y-3">
                ${question.options.map((option, index) => `
                    <button onclick="answerQuestion(${index})" 
                        class="w-full text-left bg-gray-600 hover:bg-blue-600 p-4 rounded-lg text-white transition">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function answerQuestion(selectedIndex) {
    const correctIndex = quizQuestions[currentQuizIndex].correct;
    quizAnswers.push({
        question: quizQuestions[currentQuizIndex].question,
        selected: selectedIndex,
        correct: correctIndex,
        isCorrect: selectedIndex === correctIndex
    });

    if (quizAnswers[currentQuizIndex].isCorrect) {
        quizScore++;
    }

    currentQuizIndex++;
    renderQuizQuestion();
}

function calculateQuizScore() {
    const percentage = Math.round((quizScore / quizQuestions.length) * 100);
    let message = '';

    if (percentage === 100) {
        message = '🏆 Parfait! Vous maîtrisez Linux!';
    } else if (percentage >= 80) {
        message = '🎉 Excellent travail!';
    } else if (percentage >= 60) {
        message = '✅ Bon résultat, continuez à pratiquer!';
    } else {
        message = '📚 Recommencez, vous progresserez!';
    }

    document.getElementById('quizScore').innerHTML = `
        ${message}
        <p class="mt-4">Score: <strong>${quizScore}/${quizQuestions.length}</strong> (${percentage}%)</p>
        <div class="mt-4">
            <h4 class="font-bold mb-2">Réponses détaillées:</h4>
            <div class="space-y-2 text-sm">
                ${quizAnswers.map((ans, i) => `
                    <div class="p-3 rounded ${ans.isCorrect ? 'bg-green-900' : 'bg-red-900'}">
                        <p class="font-semibold">${i + 1}. ${ans.question}</p>
                        <p>${ans.isCorrect ? '✅ Correct!' : '❌ Incorrect'}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function restartQuiz() {
    currentQuizIndex = 0;
    quizScore = 0;
    quizAnswers = [];
    document.getElementById('quizResults').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
    renderQuizQuestion();
}

// ===== UTILITAIRES =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copié au presse-papiers!');
    });
}
