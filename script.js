// DOM Elements
const giftBox = document.getElementById('giftBox');
const introScreen = document.getElementById('introScreen');
const revealScreen = document.getElementById('revealScreen');
const replayBtn = document.getElementById('replayBtn');

// Gift box click handler
giftBox.addEventListener('click', () => {
    // Add opening animation class
    giftBox.classList.add('opening');
    
    // After animation, show reveal
    setTimeout(() => {
        introScreen.style.display = 'none';
        revealScreen.classList.remove('hidden');
    }, 600);
});

// Replay button handler
replayBtn.addEventListener('click', () => {
    // Reset everything
    revealScreen.classList.add('hidden');
    introScreen.style.display = 'block';
    giftBox.classList.remove('opening');
    
    // Re-trigger animations
    introScreen.style.animation = 'none';
    introScreen.offsetHeight; // Trigger reflow
    introScreen.style.animation = 'fadeIn 0.8s ease-out';
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        if (!revealScreen.classList.contains('hidden')) {
            replayBtn.click();
        } else {
            giftBox.click();
        }
    }
});
