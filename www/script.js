// ==========================================
// VALENTINE'S DAY WEB APP - VANILLA JAVASCRIPT
// All interactive features and animations
// ==========================================

// ===================================
// GLOBAL VARIABLES
// ===================================
let currentPhotoIndex = 0;
let totalPhotos = 0;
let musicPlaying = false;
const bgMusic = document.getElementById('bgMusic');
let currentVolume = 0.5;


// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initializeFloatingHearts();
    loadGallery();
    playMusic();
    setupLockScreen();
});

// ===================================
// FLOATING HEARTS BACKGROUND
// ===================================
function initializeFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💓'];

    // Create 15 floating hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createFloatingHeart(heartsContainer, heartEmojis);
        }, i * 800); // Stagger creation
    }

    // Continue creating hearts periodically
    setInterval(() => {
        createFloatingHeart(heartsContainer, heartEmojis);
    }, 3000);
}

function createFloatingHeart(container, emojis) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // Random horizontal position
    heart.style.left = Math.random() * 100 + '%';

    // Random animation duration (6-10 seconds)
    const duration = 6 + Math.random() * 4;
    heart.style.animationDuration = duration + 's';

    // Random delay
    heart.style.animationDelay = Math.random() * 2 + 's';

    container.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, (duration + 2) * 1000);
}

// ===================================
// MUSIC CONTROL (AUTO-PLAY)
// ===================================
function playMusic() {
    bgMusic.volume = 0.5;
    const playPromise = bgMusic.play();

    if (playPromise !== undefined) {
        playPromise.then(_ => {
            musicPlaying = true;
            console.log("Music auto-started");
        }).catch(error => {
            console.log("Auto-play prevented:", error);
            // Add a one-time click listener to start music if auto-play blocked
            document.addEventListener('click', function startMusic() {
                bgMusic.play();
                musicPlaying = true;
                document.removeEventListener('click', startMusic);
            }, { once: true });
        });
    }
}

// ===================================
// SECTION NAVIGATION
// ===================================
function nextSection(sectionId) {
    // Hide current section
    const currentSection = document.querySelector('.section.active');
    currentSection.classList.remove('active');

    // Show next section
    const nextSection = document.getElementById(sectionId);
    nextSection.classList.add('active');

    // Trigger specific section logic
    if (sectionId === 'messageSection') {
        startTypewriter();
    }
}

// ===================================
// ENHANCED PHOTO SLIDER
// ===================================

// Configuration: Add new photo filenames here
const photoFiles = [
    '0P0A0767.JPG',
    '20250101_155451.jpg',
    '20250126_091844.jpg',
    '20251001_180629.jpg',
    'AC9I3821.JPG',
    'AC9I4072.JPG',
    'IMG_8788.JPG'
];

let photosElements = []; // Will hold the DOM elements

function loadGallery() {
    const sliderContainer = document.querySelector('.photo-slider');
    const dotsContainer = document.getElementById('sliderDots');

    // Clear existing content (except buttons)
    const existingButtons = sliderContainer.querySelectorAll('.slider-btn');
    sliderContainer.innerHTML = '';
    dotsContainer.innerHTML = ''; // Clear existing dots
    existingButtons.forEach(btn => sliderContainer.appendChild(btn));

    // Create slides
    photoFiles.forEach((filename, index) => {
        // Create Slide Wrapper
        const slide = document.createElement('div');
        slide.className = `photo-slide ${index === 0 ? 'active-photo' : ''}`;

        // Blurred Background
        const bgDiv = document.createElement('div');
        bgDiv.className = 'img-blurred-bg';
        bgDiv.style.backgroundImage = `url('assets/photos/${filename}')`;

        // Main Image
        const img = document.createElement('img');
        img.className = 'img-main';
        img.src = `assets/photos/${filename}`;
        img.alt = `Memory ${index + 1}`;

        // Detect Orientation on Load
        img.onload = () => {
            const aspect = img.naturalWidth / img.naturalHeight;
            if (Math.abs(aspect - 1) < 0.1) {
                slide.classList.add('square');
            } else if (aspect > 1) {
                slide.classList.add('landscape');
            } else {
                slide.classList.add('portrait');
            }
        };

        // Handle missing images
        img.onerror = function () {
            this.style.display = 'none'; // Hide broken image

            // Create placeholder
            const placeholder = document.createElement('div');
            placeholder.className = 'img-main';
            placeholder.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
            placeholder.style.display = 'flex';
            placeholder.style.alignItems = 'center';
            placeholder.style.justifyContent = 'center';
            placeholder.style.color = 'white';
            placeholder.style.fontSize = '1.5rem';
            placeholder.style.textAlign = 'center';
            placeholder.style.height = '100%';
            placeholder.style.width = '100%';
            placeholder.textContent = `Memory ${index + 1}\n💕`;
            placeholder.style.whiteSpace = 'pre-line';

            slide.appendChild(placeholder);
        };

        slide.appendChild(bgDiv);
        slide.appendChild(img);
        sliderContainer.appendChild(slide);

        // Create Dot
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active-dot' : ''}`;
        dot.addEventListener('click', () => goToPhoto(index));
        dotsContainer.appendChild(dot);
    });

    // Update global reference
    photosElements = document.querySelectorAll('.photo-slide');
    totalPhotos = photosElements.length;
}

function updatePhotoDisplay() {
    // Update slides
    photosElements.forEach((slide, index) => {
        slide.classList.toggle('active-photo', index === currentPhotoIndex);
    });

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active-dot', index === currentPhotoIndex);
    });
}

function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % totalPhotos;
    updatePhotoDisplay();
}

function previousPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + totalPhotos) % totalPhotos;
    updatePhotoDisplay();
}

function goToPhoto(index) {
    currentPhotoIndex = index;
    updatePhotoDisplay();
}

// Add swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.querySelector('.photo-slider').addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.querySelector('.photo-slider').addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        nextPhoto(); // Swipe left
    }
    if (touchEndX > touchStartX + 50) {
        previousPhoto(); // Swipe right
    }
}

// ===================================
// TYPEWRITER EFFECT
// ===================================
function startTypewriter() {
    const textElement = document.getElementById('typewriterText');
    const cursor = document.getElementById('cursor');
    const nextBtn = document.getElementById('messageNextBtn');

    // The romantic message
    const message = "My dearest Anusha, my Madam, from the moment I met you, my life changed forever. You bring joy to my mornings, comfort to my evenings, and love to every moment in between. Your laughter is my favorite sound, your smile is my favorite sight, and your happiness is my greatest wish. Anu, I am so grateful for every second we share together. You are my everything, my world, my heart. ❤️";

    let charIndex = 0;

    function typeChar() {
        if (charIndex < message.length) {
            textElement.textContent += message.charAt(charIndex);
            charIndex++;
            setTimeout(typeChar, 50); // Typing speed
        } else {
            // Typing complete - show next button
            cursor.style.display = 'none';
            setTimeout(() => {
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';
            }, 500);
        }
    }

    typeChar();
}

// ===================================
// SURPRISE SECTION
// ===================================
function revealSurprise() {
    const giftBox = document.getElementById('giftBox');
    const surpriseMessage = document.getElementById('surpriseMessage');
    const nextBtn = document.getElementById('surpriseNextBtn');

    // Animate gift box out
    giftBox.style.transition = 'all 0.6s ease';
    giftBox.style.transform = 'scale(0) rotate(180deg)';
    giftBox.style.opacity = '0';

    // Show surprise message
    setTimeout(() => {
        giftBox.style.display = 'none';
        surpriseMessage.style.display = 'block';

        // Show next button
        setTimeout(() => {
            nextBtn.style.display = 'inline-block';
        }, 1000);
    }, 600);
}

// ===================================
// PROPOSAL SECTION - CONFETTI & HEARTS
// ===================================
function acceptProposal() {
    const proposalCard = document.querySelector('.proposal-card');
    const proposalBtn = document.getElementById('proposalBtn');
    const finalMessage = document.getElementById('finalMessage');
    const confettiContainer = document.getElementById('confettiContainer');

    // Disable button
    proposalBtn.disabled = true;
    proposalBtn.style.opacity = '0.6';

    // Hide proposal card
    setTimeout(() => {
        proposalCard.style.transition = 'all 0.8s ease';
        proposalCard.style.transform = 'scale(0)';
        proposalCard.style.opacity = '0';
    }, 300);

    // Create confetti
    createConfetti(confettiContainer);

    // Create heart burst
    createHeartBurst();

    // Show final message
    setTimeout(() => {
        proposalCard.style.display = 'none';
        finalMessage.style.display = 'block';
    }, 1200);
}

function createConfetti(container) {
    const confettiColors = ['❤️', '💕', '💖', '💗', '🎉', '✨', '💝', '🌹'];

    // Create 50 confetti pieces
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.textContent = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';

            container.appendChild(confetti);

            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

function createHeartBurst() {
    const heartBurst = document.getElementById('heartBurst');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💓'];

    // Create 30 bursting hearts
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.className = 'burst-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

        // Center position
        heart.style.left = '50%';
        heart.style.top = '50%';

        // Random burst direction
        const angle = (Math.PI * 2 * i) / 30;
        const distance = 200 + Math.random() * 200;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');

        heartBurst.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

// ===================================
// ACCESSIBILITY & ERROR HANDLING
// ===================================


// Handle audio file errors
bgMusic.addEventListener('error', function () {
    console.log('Background music file not found.');
});

// Prevent context menu on long press (better mobile experience)
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c💖 Happy Valentine\'s Day! 💖', 'color: #ff6b9d; font-size: 24px; font-weight: bold;');
console.log('%cMade with love ❤️', 'color: #c9184a; font-size: 16px;');
// ===================================
// NEW FEATURES - ENHANCED FUNCTIONS
// Lock Screen, Volume Control, Mood, Timeline, One Last Thing
// ===================================

// === Lock Screen Logic ===
const lockAnswers = ['madam', 'anusha', 'anu'];  // Accepted answers (case-insensitive)

function checkLockAnswer() {
    const input = document.getElementById('lockAnswer');
    const hint = document.getElementById('lockHint');
    const answer = input.value.trim().toLowerCase();

    if (lockAnswers.includes(answer)) {
        // Correct answer - unlock
        const lockScreen = document.getElementById('lockScreen');
        lockScreen.classList.add('unlocking');

        setTimeout(() => {
            lockScreen.style.display = 'none';
            document.getElementById('mainApp').style.display = 'block';
        }, 1000);
    } else {
        // Wrong answer - show gentle hint
        hint.style.display = 'block';
        hint.textContent = ' Think about the special names we share, my love...';
        input.value = '';
        input.focus();

        // Add shake animation
        input.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    }
}

// Setup lock screen event listeners
function setupLockScreen() {
    const lockInput = document.getElementById('lockAnswer');
    if (lockInput) {
        lockInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkLockAnswer();
            }
        });
    }
}

// Music Control Removed from here

// Music fade in/out functions
function fadeMusicVolume(targetVolume, duration = 1000) {
    const steps = 20;
    const stepTime = duration / steps;
    const volumeStep = (targetVolume - bgMusic.volume) / steps;
    let currentStep = 0;

    const fadeInterval = setInterval(() => {
        if (currentStep >= steps) {
            bgMusic.volume = targetVolume;
            clearInterval(fadeInterval);
        } else {
            bgMusic.volume += volumeStep;
            currentStep++;
        }
    }, stepTime);
}

// Lower music during typewriter
let originalVolume = currentVolume;

function startTypewriter() {
    const textElement = document.getElementById('typewriterText');
    const cursor = document.getElementById('cursor');
    const nextBtn = document.getElementById('messageNextBtn');

    // Lower music volume if playing
    if (musicPlaying) {
        originalVolume = bgMusic.volume;
        // fadeMusicVolume(originalVolume * 0.3, 800); // Optional: simplified for stability
        bgMusic.volume = originalVolume * 0.3;
    }

    const message = "My dearest Anusha, my Madam, from the moment I met you, my life changed forever. You bring joy to my mornings, comfort to my evenings, and love to every moment in between. Your laughter is my favorite sound, your smile is my favorite sight, and your happiness is my greatest wish. Anu, I am so grateful for every second we share together. You are my everything, my world, my heart. ";

    let charIndex = 0;

    function typeChar() {
        if (charIndex < message.length) {
            textElement.textContent += message.charAt(charIndex);
            charIndex++;
            setTimeout(typeChar, 50);
        } else {
            cursor.style.display = 'none';

            // Restore music volume
            if (musicPlaying) {
                // fadeMusicVolume(originalVolume, 800);
                bgMusic.volume = originalVolume;
            }

            setTimeout(() => {
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';
            }, 500);
        }
    }

    typeChar();
}

// === Mood Selection Logic ===
const moodResponses = {
    happy: "I'm so glad you're happy, Madam! Your joy is my greatest treasure. Seeing you smile makes everything worthwhile. Let's continue this beautiful journey together! ",
    missing: "I miss you too, Anusha. Every moment apart feels like an eternity. But remember, distance means nothing when someone means everything. You're always in my heart, Madam. ",
    curious: "Ooh, someone's feeling curious!  Well, Anu, I have many surprises lined up for you. Keep reading and you'll discover just how much you mean to me... "
};

function selectMood(mood) {
    const moodCards = document.querySelectorAll('.mood-card');
    const moodResponse = document.getElementById('moodResponse');
    const moodMessage = document.getElementById('moodMessage');

    // Highlight selected mood
    moodCards.forEach(card => {
        card.classList.remove('selected');
        if (card.getAttribute('data-mood') === mood) {
            card.classList.add('selected');
        }
    });

    // Show response
    moodMessage.textContent = moodResponses[mood];
    moodResponse.style.display = 'block';

    // Add vibration if supported
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

// === Timeline Sequential Reveal ===
let timelineRevealed = false;

function nextSection(sectionId) {
    const currentSection = document.querySelector('.section.active');
    currentSection.classList.remove('active');

    const nextSec = document.getElementById(sectionId);
    nextSec.classList.add('active');

    if (sectionId === 'timelineSection' && !timelineRevealed) {
        revealTimeline();
    } else if (sectionId === 'messageSection') {
        startTypewriter();
    }
}

function revealTimeline() {
    timelineRevealed = true;
    const items = document.querySelectorAll('.timeline-item');
    const nextBtn = document.getElementById('timelineNextBtn');

    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('revealed');

            // Show next button after last item
            if (index === items.length - 1) {
                setTimeout(() => {
                    nextBtn.style.opacity = '1';
                    nextBtn.style.pointerEvents = 'auto';
                }, 500);
            }
        }, index * 600);  // Sequential reveal
    });
}

// === One Last Thing - Enhanced Surprise ===
function revealOneLast() {
    const btn = document.getElementById('onelastRevealBtn');
    const overlay = document.getElementById('onelastOverlay');
    const surprise = document.getElementById('onelastSurprise');
    const messageEl = document.getElementById('onelastMessage');
    const heartsContainer = document.getElementById('onelastHearts');
    const finalQuestion = document.getElementById('onelastFinalQuestion');

    // Hide button and show overlay
    btn.style.display = 'none';
    overlay.style.display = 'block';
    surprise.style.display = 'block';

    // Create floating hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
            heart.style.position = 'absolute';
            heart.style.fontSize = '30px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animation = 'floatUp 4s ease-in-out';
            heart.style.opacity = '0.8';
            heartsContainer.appendChild(heart);

            setTimeout(() => heart.remove(), 4000);
        }, i * 200);
    }

    // Typewriter effect for final message
    const message = "From the first moment I saw you, I knew my life would never be the same. You've brought light into my darkest days, laughter into my quiet moments, and love into my heart. Anusha, you are my everything. And today, I want to ask you something very special...";

    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < message.length) {
            messageEl.textContent += message[i];
            i++;
        } else {
            clearInterval(typeInterval);

            // Show final question after message
            setTimeout(() => {
                finalQuestion.style.display = 'block';
                finalQuestion.style.animation = 'scaleIn 0.8s ease';
            }, 1000);
        }
    }, 40);

    // Add vibration if supported
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}

function acceptValentine() {
    const finalQuestion = document.getElementById('onelastFinalQuestion');
    const overlay = document.getElementById('onelastOverlay');
    const surprise = document.getElementById('onelastSurprise');

    // Create massive confetti burst
    createMassiveConfetti();

    // Vibrate
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
    }

    // Hide surprise box
    setTimeout(() => {
        surprise.style.animation = 'scaleIn 0.5s ease reverse';
        setTimeout(() => {
            overlay.style.display = 'none';
            surprise.style.display = 'none';

            // Go to final proposal section
            nextSection('proposalSection');
        }, 500);
    }, 2000);
}

function createMassiveConfetti() {
    const container = document.body;
    const emojis = ['❤️', '💕', '💖', '💗', '💝', '💓', '🎉', '✨', '🌹', '💍'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-50px';
            confetti.style.fontSize = '30px';
            confetti.style.zIndex = '10000';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.animation = `fall ${2 + Math.random() * 2}s linear`;
            container.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 20);
    }
}

// === Add shake animation for wrong lock answer ===
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

console.log('%c Enhanced with love! ', 'color: #ff6b9d; font-size: 18px; font-weight: bold;');

