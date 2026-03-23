const flashcards = [
    { term: "HTML", definition: "HyperText Markup Language" },
    { term: "CSS", definition: "Cascading Style Sheets" },
    { term: "JavaScript", definition: "Programming language of the web" }
];

// You can use flashcards.length to get the length of the array

// These two variables will come in handy
let currentIndex = 0;
let showingTerm = true;

// Start with this function to simply display the card
function displayCard() {
    const card1 = document.getElementById("card-content");
    if (showingTerm) {
        card1.textContent = flashcards[currentIndex].term;
    } else {
        card1.textContent = flashcards[currentIndex].definition;
    }
}

// The rest of the code you will write is apart of event listeners
const flashcardEl = document.getElementById("flashcard");
if (flashcardEl) {
    flashcardEl.addEventListener("click", function() {
        showingTerm = !showingTerm;
        displayCard();
    });
}

const prevBtn = document.getElementById("prev-btn");
if (prevBtn) {
    prevBtn.addEventListener("click", function() {
        currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
        showingTerm = true;
        displayCard();
        flashcardEl.classList.add("navigating");
        setTimeout(() => flashcardEl.classList.remove("navigating"), 300);
    });
}

const nextBtn = document.getElementById("next-btn");
if (nextBtn) {
    nextBtn.addEventListener("click", function() {
        currentIndex = (currentIndex + 1) % flashcards.length;
        showingTerm = true;
        displayCard();
        flashcardEl.classList.add("navigating");
        setTimeout(() => flashcardEl.classList.remove("navigating"), 300);
    });
}

const addCardBtn = document.getElementById("add-card-btn");
if (addCardBtn) {
    addCardBtn.addEventListener("click", function() {
        const newTerm = document.getElementById("new-term").value.trim();
        const newDefinition = document.getElementById("new-definition").value.trim();

        if (!newTerm || !newDefinition) {
            alert("Please enter both term and definition.");
            return;
        }

        flashcards.push({ term: newTerm, definition: newDefinition });
        currentIndex = flashcards.length - 1;
        showingTerm = true;
        displayCard();

        document.getElementById("new-term").value = "";
        document.getElementById("new-definition").value = "";
    });
}




// This line will display the card when the page is refreshed
window.onload = displayCard;
