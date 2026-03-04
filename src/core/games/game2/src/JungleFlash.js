// JungleFlash.js - REVISED & STABILIZED

async function getFlashcardData() {
    try {
        // Points directly to your CSV in the data folder
        const response = await fetch('./data/flashcards.csv'); 
        const text = await response.text();
        
        const rows = text.split('\n').filter(row => row.trim() !== '');
        
        return rows.slice(1).map(row => {
            const columns = row.split(',');
            return {
                imageFile: columns[0] ? columns[0].trim() : '',
                correctWord: columns[1] ? columns[1].trim() : '',
                wrongWord1: columns[2] ? columns[2].trim() : '',
                wrongWord2: columns[3] ? columns[3].trim() : '',
                wrongWord3: columns[4] ? columns[4].trim() : ''
            };
        });
    } catch (err) {
        console.error("Error loading CSV:", err);
        return [];
    }
}

let flashcardData = [];
let currentCardIndex = 0;

async function startGame() {
    flashcardData = await getFlashcardData();
    flashcardData = flashcardData.filter(row => row.imageFile && row.imageFile[0] !== '#');

    if (flashcardData.length > 0) {
        await displayCard(currentCardIndex); 
    } else {
        console.log("No valid flashcard data found.");
    }
        console.log("Jungle Flash Initialized Successfully!");
}

async function displayCard(index) {
    if (index >= 0 && index < flashcardData.length) {
        const card = flashcardData[index];
        const flashcardImage = document.getElementById('flashcard-image');
        
        // This ensures the path is clean and stays inside the data folder
        const imgName = card.imageFile.replace('file:///', '');
        flashcardImage.src = `./data/images/${imgName}`;
        
        flashcardImage.alt = card.correctWord;
        const flashcardText = document.getElementById('flashcard-text');
        if(flashcardText) flashcardText.textContent = '';
        drawWordChoices(card);
    }
}

function drawWordChoices(card) {
    const wordChoicesContainer = document.getElementById('word-choices-container');
    if (!wordChoicesContainer) return;
    
    wordChoicesContainer.innerHTML = ''; 
    const words = [card.correctWord];

    for (const key in card) {
        if (key.startsWith('wrongWord') && card[key]) {
            words.push(card[key]);
        }
    }

    words.sort(() => Math.random() - 0.5);

    words.forEach(word => {
        const wordChoiceDiv = document.createElement('div');
        wordChoiceDiv.classList.add('word-choice');
        wordChoiceDiv.textContent = word;
        wordChoicesContainer.appendChild(wordChoiceDiv);
    });
}

// NAVIGATION
async function nextCard() {
    currentCardIndex++;
    if (currentCardIndex >= flashcardData.length) {
        currentCardIndex = 0;
    }
    await displayCard(currentCardIndex);
}

async function prevCard() {
    currentCardIndex--;
    if (currentCardIndex < 0) {
        currentCardIndex = flashcardData.length - 1;
    }
    await displayCard(currentCardIndex);
}

// LISTENERS
window.addEventListener('load', () => {
    startGame();
    
    const prevArrow = document.getElementById('prev-arrow');
    const nextArrow = document.getElementById('next-arrow');

    if(prevArrow) prevArrow.onclick = prevCard;
    if(nextArrow) nextArrow.onclick = nextCard;
});