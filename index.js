let countEl = document.getElementById("count-el")
let roundsEl = document.getElementById("rounds-el")

let count = 0
let rounds = 0

function increment() {
    count += 1
    
    if (count === 108) {
        rounds += 1
        roundsEl.textContent = "Rounds completed: " + rounds
        
        // Trigger the confetti blast!
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        })
        
        // Auto-reset mantra count back to 0 for the next round
        count = 0

        // Check if 16 rounds are complete
        if (rounds === 16) {
            // A tiny timeout gives the confetti a moment to burst before the popup blocks the screen
            setTimeout(function() {
                alert("Thank you for serving in His Divine Grace A.C. Bhaktivedanta Swami Prabhupada's mission of Krsna Consciousness.\n\nHare Krishna!\n🙏\nYour Dasa, Rishith Kumar")
            }, 500)
        }
    }
    
    countEl.textContent = count
}

/* Reset Functionality */
function resetCounter() {
    count = 0
    rounds = 0
    countEl.textContent = count
    roundsEl.textContent = "Rounds completed: " + rounds
}