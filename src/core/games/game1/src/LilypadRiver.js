// Lilypad River.js

// A new function to get and set the canvas
function setupCanvas(gameState) {
    gameState.canvas = document.getElementById('gameCanvas');
    gameState.ctx = gameState.canvas.getContext('2d');
    gameState.canvas.width = 800;
    gameState.canvas.height = 750;
}

const LilypadRiver = {
    state: {

        // Game variables
        gridSize: 75,
        playableHeight: 600,
        playerSize: 0,
        playerX: 0,
        playerY: 0,
        targetX: 0,
        targetY: 0,
        moveSpeed: 10,

        // Word bank and current question
        wordBank: [],
        currentQuestion: null,
        wordPositions: [],

        // Level data and obstacle state
        level: [],
        obstacles: [],

        // Input and movement state
        input: {
            left: false,
            right: false,
            up: false,
            down: false
        },

        // Image and Audio assets
        assets: {
            images: {},
            audio: {}
        },
        imagePaths: {
            // Log Assets
            log_start_1: 'assets/log_start_1.png',
            log_start_2: 'assets/log_start_2.png',
            log_start_3: 'assets/log_start_3.png',
            log_start_4: 'assets/log_start_4.png',
            log_start_5: 'assets/log_start_5.png',
            log_middle_1: 'assets/log_middle_1.png',
            log_middle_2: 'assets/log_middle_2.png',
            log_middle_3: 'assets/log_middle_3.png',
            log_middle_4: 'assets/log_middle_4.png',
            log_middle_5: 'assets/log_middle_5.png',
            log_end_1: 'assets/log_end_1.png',
            log_end_2: 'assets/log_end_2.png',
            log_end_3: 'assets/log_end_3.png',
            log_end_4: 'assets/log_end_4.png',
            log_end_5: 'assets/log_end_5.png',

            // Lilypad Assets
            lilypad_1: 'assets/lilypad_1.png',
            lilypad_2: 'assets/lilypad_2.png',
            lilypad_3: 'assets/lilypad_3.png',
            lilypad_4: 'assets/lilypad_4.png',
            lilypad_5: 'assets/lilypad_5.png',
            lilypad_6: 'assets/lilypad_6.png',
            lilypad_7: 'assets/lilypad_7.png',
            lilypad_8: 'assets/lilypad_8.png',
            lilypad_9: 'assets/lilypad_9.png',

            // Banana assets
            banana_anim_1: 'assets/banana_anim_1.png',
            banana_anim_2: 'assets/banana_anim_2.png',
            banana_anim_3: 'assets/banana_anim_3.png',
            banana_anim_4: 'assets/banana_anim_4.png',
            banana: 'assets/banana.png',

            // Idle animation images
            monkey_idle_1: 'assets/monkey_idle_1.png',
            monkey_idle_2: 'assets/monkey_idle_2.png',
            monkey_idle_3: 'assets/monkey_idle_3.png',
            monkey_idle_4: 'assets/monkey_idle_4.png',
            monkey_idle_5: 'assets/monkey_idle_5.png',
            monkey_idle_6: 'assets/monkey_idle_6.png',
            monkey_idle_7: 'assets/monkey_idle_7.png',
            monkey_idle_8: 'assets/monkey_idle_8.png',
            monkey_idle_9: 'assets/monkey_idle_9.png',
            monkey_idle_10: 'assets/monkey_idle_10.png',
            monkey_idle_11: 'assets/monkey_idle_11.png',
            monkey_idle_12: 'assets/monkey_idle_12.png',

            // Hop animation images
            monkey_jump_1: 'assets/monkey_jump_1.png',
            monkey_jump_2: 'assets/monkey_jump_2.png',
            monkey_jump_3: 'assets/monkey_jump_3.png',
            monkey_jump_4: 'assets/monkey_jump_4.png',
            monkey_jump_5: 'assets/monkey_jump_5.png',

            // Splash animation images
            monkey_splash_1: 'assets/monkey_splash_1.png',
            monkey_splash_2: 'assets/monkey_splash_2.png',
            monkey_splash_3: 'assets/monkey_splash_3.png',
            monkey_splash_4: 'assets/monkey_splash_4.png',

            // Background image
            background: 'assets/lilypad_level_1.png',

            // Win Screen assets
            monkey_win_1: 'assets/monkey_win_1.png',
            monkey_win_2: 'assets/monkey_win_2.png',
            monkey_win_3: 'assets/monkey_win_3.png',
            monkey_win_4: 'assets/monkey_win_4.png',

            // Button assets
            next_level_button: 'assets/next_level_button.png',
            main_menu_button: 'assets/main_menu_button.png'
        },
        audioPaths: {
            // Jumping noise = 'bongo'
            ambient_noise: 'assets/audio/ambient_noise.mp3',
            bongo_1: 'assets/audio/bongo_1.mp3',
            bongo_2: 'assets/audio/bongo_2.mp3',
            bongo_3: 'assets/audio/bongo_3.mp3',
            bongo_4: 'assets/audio/bongo_4.mp3',
            splash: 'assets/audio/splash_1.mp3',
            correct: 'assets/audio/correct.mp3',
            incorrect: 'assets/audio/wrong.mp3'
        },

        // Banana animation variables
        bananaFrame: 1,
        bananaFrameCounter: 0,
        bananaAnimationSpeed: 20,
        bananaAnimationDirection: 1,

        // Hop animation variables
        isJumping: false,
        jumpProgress: 0,
        jumpDuration: 30,
        playerRotation: 0,
        hasInteracted: false, // Flag to begin playing ambientSound, true=off

        // Idle animation variables
        currentIdleFrame: 1,
        idleAnimationSpeed: 10, // Ticks to wait before switching frames
        idleFrameCounter: 0,

        // Splash animation variables
        isSplashing: false,
        currentSplashFrame: 1,
        splashFrameCounter: 0,
        splashAnimationSpeed: 10,

        // Sequential question variables
        wordBank: [],
        currentQuestion: null,
        wordPositions: [],
        currentQuestionIndex: 0,

        // Winning animation variable
        monkeyWinFrame: 1,
        monkeyWinFrameCounter: 0,
        monkeyWinAnimationSpeed: 13, // Adjust this value to change the animation speed
        winFramePauseCounter: 0,
        winFramePauseDuration: 30, // .5 seconds at 60 FPS

        // Game state for winning screen
        hasWon: false,

        // Confetti animation variables
        confetti: [], // An array to hold all the confetti particles
        numConfetti: 50, // How many pieces of confetti
        confettiTimer: 0,
        confettiBurstCount: 0,
        maxConfettiBursts: 2, // How many bursts of confetti
        winningBananaX: 0,
        winningBananaY: 0,

        // Button properties for winning screen
        buttonWidth: 150,
        buttonHeight: 75,
        nextLevelButton: {
            x: 0,
            y: 0,
            text: '  Next  Level'
        }, // These spaces are important for centering!
        mainMenuButton: {
            x: 0,
            y: 0,
            text: 'Main  Menu'
        },

    },

    init: async function(gameState) {
        Object.assign(this.state, gameState);
        
        setupCanvas(this.state);

        // Calculate a dynamic gridSize based on the canvas height
        this.state.gridSize = this.state.canvas.height / 10; // This will give you a grid with 10 rows
        this.state.playerSize = this.state.gridSize;

        const startY = this.state.canvas.height - this.state.gridSize;
        this.state.playerX = Math.floor(this.state.canvas.width / 2 / this.state.gridSize) * this.state.gridSize;
        this.state.playerY = startY;

        this.state.targetX = this.state.playerX;
        this.state.targetY = this.state.playerY;

        await this.loadWords();

        this.generateLevel();
        this.setNewQuestion();

        // ⭐ !Important! Force focus on the game ⭐
        this.state.canvas.focus(); 

        // Listening for movement
        window.addEventListener('keydown', this.handleKeyDown);

        // Listening for clicks
        this.state.canvas.addEventListener('mousedown', this.handleWinButtons);


        console.log("Lilypad River Initialized Successfully!");
    },

loadWords: async function() {
        try {
            let data;
            const url = `./data/wordbank.csv`;

            // NEW: Use Electron's API to read the file if it's available.
            if (window.electronAPI) {
                // The readFile function returns the data directly.
                data = await window.electronAPI.readFile(url);
            } else {
                // Otherwise, fall back to the standard fetch API for browsers.
                const response = await fetch(url + `?v=${new Date().getTime()}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                data = await response.text();
            }

            // Split the file by lines and filter out empty lines and comments
            const lines = data.split('\n')
                .filter(line => line.trim() !== '' && !line.trim().startsWith('#'));

            this.state.wordBank = lines.map(line => {
                const [question, targetWord, ...distractorWords] = line.split(',').map(word => word.trim());
                return {
                    question,
                    targetWord,
                    distractorWords
                };
            });

        } catch (error) {
            console.error("Failed to load the word bank:", error);
        }
    },

    shuffleArray: function(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    },

    setNewQuestion: function() {
        const state = this.state;
        
        // Use the current index to select the next question
        if (state.wordBank.length > 0) {
            state.currentQuestion = state.wordBank[state.currentQuestionIndex];
        } else {
            console.error("Word bank is empty! Cannot set a new question.");
            return;
        }

        const allWords = [state.currentQuestion.targetWord, ...state.currentQuestion.distractorWords];
        this.shuffleArray(allWords);

        const topOfGrid = state.canvas.height - state.playableHeight;

        state.wordPositions = allWords.map((word, index) => {
            const numWords = allWords.length;
            const horizontalSpacing = state.canvas.width / (numWords + 1);
            const x = Math.floor(horizontalSpacing * (index + 1));
            const y = topOfGrid + (state.gridSize / 2);

            return {
                word,
                x,
                y,
                isBananaSpot: (word === state.currentQuestion.targetWord)
            };
        });
    },

    generateLevel: function() {
        const numRows = Math.floor(this.state.playableHeight / this.state.gridSize);
        this.state.level = [];
        this.state.obstacles = [];

        const waterRowIndexes = [];
        for (let i = 1; i < numRows - 1; i++) {
            waterRowIndexes.push(i);
        }

        const lilypadRowIndexes = [];
        while (lilypadRowIndexes.length < 2 && waterRowIndexes.length > 0) {
            const randomIndex = Math.floor(Math.random() * waterRowIndexes.length);
            const selectedRowIndex = waterRowIndexes.splice(randomIndex, 1)[0];
            lilypadRowIndexes.push(selectedRowIndex);
        }

        const lilypadAssets = ['lilypad_1', 'lilypad_2', 'lilypad_3', 'lilypad_4', 'lilypad_5', 'lilypad_6', 'lilypad_7', 'lilypad_8', 'lilypad_9'];
        const logStartAssets = ['log_start_1', 'log_start_2', 'log_start_3', 'log_start_4', 'log_start_5'];
        const logMiddleAssets = ['log_middle_1', 'log_middle_2', 'log_middle_3', 'log_middle_4', 'log_middle_5'];
        const logEndAssets = ['log_end_1', 'log_end_2', 'log_end_3', 'log_end_4', 'log_end_5'];

        let directionBalance = 0; // Tracks the balance of left vs. right movement

        for (let i = 0; i < numRows; i++) {
            const rowY = i * this.state.gridSize + (this.state.canvas.height - this.state.playableHeight);

            if (i === 0 || i === numRows - 1) {
                this.state.level.push({
                    type: 'safe',
                    y: rowY
                });
            } else {
                let speed;
                const baseSpeed = Math.random() * 0.5 + 0.5;

                // Logic to prevent all rows from moving in the same direction
                if (directionBalance > 2) {
                    speed = -baseSpeed;
                } else if (directionBalance < -2) {
                    speed = baseSpeed;
                } else {
                    speed = baseSpeed * (Math.random() < 0.5 ? 1 : -1);
                }

                if (speed > 0) {
                    directionBalance++;
                } else {
                    directionBalance--;
                }

                this.state.level.push({
                    type: 'water',
                    y: rowY,
                    speed
                });

                const isLogRow = !lilypadRowIndexes.includes(i);

                let currentX = -(this.state.canvas.width * 2);

                if (isLogRow) {
                    const minGapUnits = 2;
                    const maxGapUnits = 3;
                    const minLogLength = 2;
                    const maxLogLength = 5;

                    while (currentX < this.state.canvas.width * 2 - (minLogLength * this.state.gridSize)) {
                        const logLength = minLogLength + Math.floor(Math.random() * (maxLogLength - minLogLength + 1));

                        for (let j = 0; j < logLength; j++) {
                            let logAsset;
                            if (logLength === 1) {
                                logAsset = logEndAssets[Math.floor(Math.random() * logEndAssets.length)];
                            } else if (j === 0) {
                                logAsset = logStartAssets[Math.floor(Math.random() * logStartAssets.length)];
                            } else if (j === logLength - 1) {
                                logAsset = logEndAssets[Math.floor(Math.random() * logEndAssets.length)];
                            } else {
                                logAsset = logMiddleAssets[Math.floor(Math.random() * logMiddleAssets.length)];
                            }

                            this.state.obstacles.push({
                                type: 'log',
                                x: Math.floor(currentX),
                                y: rowY + (this.state.gridSize / 2),
                                width: this.state.gridSize,
                                height: this.state.gridSize / 2,
                                speed: speed,
                                asset: logAsset
                            });
                            currentX += this.state.gridSize;
                        }

                        const gapUnits = minGapUnits + Math.floor(Math.random() * (maxGapUnits - minGapUnits + 1));
                        currentX += gapUnits * this.state.gridSize;
                    }
                } else {
                    const lilypadWidth = this.state.gridSize;
                    const minGapWidth = this.state.gridSize;
                    const maxGapWidth = this.state.gridSize * 3;

                    while (currentX < this.state.canvas.width * 2 - (lilypadWidth + minGapWidth)) {
                        const randomLilypadAsset = lilypadAssets[Math.floor(Math.random() * lilypadAssets.length)];

                        this.state.obstacles.push({
                            type: 'lilypad',
                            x: currentX,
                            y: rowY + (this.state.gridSize / 2),
                            width: lilypadWidth,
                            height: this.state.gridSize / 2,
                            speed: speed,
                            asset: randomLilypadAsset
                        });

                        if (Math.random() < 0.25) {
                            currentX += lilypadWidth;
                            const secondLilypadAsset = lilypadAssets[Math.floor(Math.random() * lilypadAssets.length)];

                            this.state.obstacles.push({
                                type: 'lilypad',
                                x: currentX,
                                y: rowY + (this.state.gridSize / 2),
                                width: lilypadWidth,
                                height: this.state.gridSize / 2,
                                speed: speed,
                                asset: secondLilypadAsset
                            });
                        }

                        const gapWidth = minGapWidth + Math.floor(Math.random() * (maxGapWidth - minGapWidth + 1));
                        currentX += lilypadWidth + gapWidth;
                    }
                }
            }
        }
    },

    checkCollision: function(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y;
    },

handleCorrectAnswer: function() {
        console.log("Correct! You win!");
        this.state.assets.audio.correct.play();
        this.state.hasWon = true;

        // Reset the confetti timers and counters for a clean start
        this.state.confettiTimer = 0;
        this.state.confettiBurstCount = 0;

        // Find the correct banana's position and save it for continuous bursts
        const winningBanana = this.state.wordPositions.find(pos => pos.isBananaSpot);
        if (winningBanana) {
            this.state.winningBananaX = winningBanana.x;
            this.state.winningBananaY = winningBanana.y;
        }

        // Increment the question index for the next round
        this.state.currentQuestionIndex++;
        console.log(`Question index incremented to: ${this.state.currentQuestionIndex}`);
        
        // Loop back to the beginning if we've reached the end of the word bank
        if (this.state.currentQuestionIndex >= this.state.wordBank.length) {
            this.state.currentQuestionIndex = 0;

        }

        // 🌟 NEW: Trigger Global Win Screen
        // Set delay so the player can enjoy the confetti before the menu pops up.
        setTimeout(() => {
            if (window.parent && window.parent.triggerWin) {
                window.parent.triggerWin();
            }
        }, 0); // delay before menu appears
    },

    // Function to handle when the player lands on the wrong spot
    handleIncorrectAnswer: function() {
        console.log("Incorrect! Try again.");
        this.state.assets.audio.incorrect.play();

        const startY = this.state.canvas.height - this.state.gridSize;
        this.state.playerX = Math.floor(this.state.canvas.width / 2 / this.state.gridSize) * this.state.gridSize;
        this.state.playerY = startY;
        this.state.targetX = this.state.playerX;
        this.state.targetY = this.state.playerY;
    },

    // Handles the monkey falling in the water
    handleLoss: function() {
        if (!this.state.isSplashing) {
            console.log("You fell in! Starting splash animation.");
            this.state.assets.audio.splash.play();
            this.state.isSplashing = true;
            this.state.isJumping = false;
        }
    },

    handleKeyDown: (event) => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
            event.preventDefault();
        }

        const grid = LilypadRiver.state.gridSize;
        const player = LilypadRiver.state;

        if (player.playerX === player.targetX && player.playerY === player.targetY) {
                LilypadRiver.state.hasInteracted = true;
            let newTargetX = player.targetX;
            let newTargetY = player.targetY;

            if (event.key === 'ArrowLeft') {
                newTargetX -= grid;
                player.playerRotation = -Math.PI / 2; // 90 degrees counter-clockwise
            } else if (event.key === 'ArrowRight') {
                newTargetX += grid;
                player.playerRotation = Math.PI / 2; // 90 degrees clockwise
            } else if (event.key === 'ArrowUp') {
                newTargetY -= grid;
                player.playerRotation = 0; // Straight up
            } else if (event.key === 'ArrowDown') {
                newTargetY += grid;
                player.playerRotation = Math.PI; // Straight down
            }

            if (newTargetX >= 0 && newTargetX + player.playerSize <= player.canvas.width &&
                newTargetY >= (player.canvas.height - player.playableHeight) && newTargetY + player.playerSize <= player.canvas.height) {

                player.targetX = newTargetX;
                player.targetY = newTargetY;

                player.isJumping = true;
                player.jumpProgress = 0;

                // Logic to play a random bongo sound
                const bongoSounds = [
                    LilypadRiver.state.assets.audio.bongo_1,
                    LilypadRiver.state.assets.audio.bongo_2,
                    LilypadRiver.state.assets.audio.bongo_3,
                    LilypadRiver.state.assets.audio.bongo_4,
                ];
                const randomBongo = bongoSounds[Math.floor(Math.random() * bongoSounds.length)];
                randomBongo.play();
            }
        }
    },

    handleKeyUp: (event) => {
        // No action needed for key up
    },

    update: function() {
        const state = this.state;

        // This check prevents movement if the player is splashing
        // It allows movement for both the main game and the winning screen
        if (!state.isSplashing) {
            state.obstacles.forEach(obstacle => {
                obstacle.x += obstacle.speed;

                const patternWidth = state.canvas.width * 4;

                // Obstacles moving right (from the left side)
                if (obstacle.speed > 0 && obstacle.x > patternWidth) {
                    obstacle.x -= patternWidth + obstacle.width + state.gridSize;
                }
                // Obstacles moving left (from the right side)
                else if (obstacle.speed < 0 && (obstacle.x + obstacle.width) < 0) {
                    obstacle.x += patternWidth + obstacle.width + state.gridSize;
                }
            });
        }

        // Update confetti positions and monkey win animation only if the game has been won
        if (state.hasWon) {
            state.confetti.forEach(particle => {
                particle.x += particle.velocity.x;
                particle.y += particle.velocity.y;
                particle.velocity.y += 0.1; // Gravity
            });

            // Handles continuous confetti bursts
            state.confettiTimer++;
            if (state.confettiTimer > 60 && state.confettiBurstCount < state.maxConfettiBursts) {
                // NEW: Add a random jitter to the burst origin
                const burstJitter = 30; // Maximum jitter in pixels
                const jitteredX = state.winningBananaX + (Math.random() - 0.5) * burstJitter;
                const jitteredY = state.winningBananaY + (Math.random() - 0.5) * burstJitter;
                
                this.createConfetti(jitteredX, jitteredY);
                state.confettiBurstCount++;
                state.confettiTimer = 0;
            }

            // The new, simple pause and animation logic starts here
            if (state.monkeyWinFrame === 1 && state.monkeyWinFrameCounter < 180) { // 180 ticks = 3 seconds
                state.monkeyWinFrameCounter++;
            } else {
                state.monkeyWinFrameCounter++;
                if (state.monkeyWinFrameCounter >= state.monkeyWinAnimationSpeed) {
                    state.monkeyWinFrame++;
                    if (state.monkeyWinFrame > 4) {
                        state.monkeyWinFrame = 1;
                    }
                    state.monkeyWinFrameCounter = 0;
                }
            }

            return;
        }

        // The rest of the game logic
        if (!state.hasWon) {
            // Update idle animation frame
            if (!state.isJumping) {
                state.idleFrameCounter++;
                if (state.idleFrameCounter >= state.idleAnimationSpeed) {
                    state.currentIdleFrame++;
                    if (state.currentIdleFrame > 12) {
                        state.currentIdleFrame = 1; // Loop back to the first frame
                    }
                    state.idleFrameCounter = 0;
                }
            }

            // Handles the banana animation
            state.bananaFrameCounter++;
            if (state.bananaFrameCounter >= state.bananaAnimationSpeed) {
                state.bananaFrame += state.bananaAnimationDirection; // Move in the current direction

                // Reverse direction at the end of the loop
                if (state.bananaFrame > 4) {
                    state.bananaFrame = 3;
                    state.bananaAnimationDirection = -1; // Reverse direction
                }
                // Reverse direction at the start of the loop
                if (state.bananaFrame < 1) {
                    state.bananaFrame = 2;
                    state.bananaAnimationDirection = 1; // Reverse direction
                }

                state.bananaFrameCounter = 0;
            }

            // Handles the splash animation
            if (state.isSplashing) {
                state.splashFrameCounter++;
                if (state.splashFrameCounter >= state.splashAnimationSpeed) {
                    state.currentSplashFrame++;
                    state.splashFrameCounter = 0;
                }
                // Reset the game once the animation is done
                if (state.currentSplashFrame > 4) {
                    const startY = state.canvas.height - state.gridSize;
                    state.playerX = Math.floor(state.canvas.width / 2 / state.gridSize) * state.gridSize;
                    state.playerY = startY;
                    state.targetX = state.playerX;
                    state.targetY = state.playerY;

                    // Reset splash variables
                    state.isSplashing = false;
                    state.currentSplashFrame = 1;
                }
                return; // IMPORTANT: This stops the rest of the update loop
            }

            const dx = state.targetX - state.playerX;
            const dy = state.targetY - state.playerY;

            if (state.isJumping) {
                state.jumpProgress++;
                if (state.jumpProgress >= state.jumpDuration) {
                    state.isJumping = false;
                    state.jumpProgress = 0;
                }
            }

            if (dx !== 0) {
                state.playerX += Math.sign(dx) * state.moveSpeed;
                if (Math.abs(state.targetX - state.playerX) < state.moveSpeed) {
                    state.playerX = state.targetX;
                }
            }
            if (dy !== 0) {
                state.playerY += Math.sign(dy) * state.moveSpeed;
                if (Math.abs(state.targetY - state.playerY) < state.moveSpeed) {
                    state.playerY = state.targetY;
                }
            }

            const playerRowY = Math.floor((state.playerY - (state.canvas.height - state.playableHeight)) / state.gridSize) * state.gridSize + (this.state.canvas.height - this.state.playableHeight);
            const playerRow = this.state.level.find(row => row.y === playerRowY);

            const monkeyHitboxWidth = 25;
            const monkeyHitboxHeight = 25;
            const monkeyRect = {
                x: state.playerX + (state.playerSize / 2) - (monkeyHitboxWidth / 2),
                y: state.playerY + (state.playerSize / 2) - (monkeyHitboxHeight / 2),
                width: monkeyHitboxWidth,
                height: monkeyHitboxHeight
            };

            if (state.playerX === state.targetX && state.playerY === state.targetY) {
                if (playerRow && playerRow.type === 'safe') {
                    let collisionWithBanana = false;
                    state.wordPositions.forEach(wordPos => {
                        if (wordPos.isBananaSpot) {
                            const bananaRect = {
                                x: wordPos.x - this.state.gridSize / 2,
                                y: wordPos.y,
                                width: this.state.gridSize,
                                height: this.state.gridSize
                            };
                            if (this.checkCollision(monkeyRect, bananaRect)) {
                                collisionWithBanana = true;
                                this.handleCorrectAnswer();
                            }
                        }
                    });

                    const topRowY = this.state.canvas.height - this.state.playableHeight;
                    if (state.playerY === topRowY && !collisionWithBanana) {
                        this.handleIncorrectAnswer();
                    }

                } else if (playerRow && playerRow.type === 'water') {
                    let onSafeObject = false;
                    let currentObstacleSpeed = 0;
                    state.obstacles.forEach(obstacle => {
                        const obstacleRect = {
                            x: obstacle.x,
                            y: obstacle.y - (obstacle.height / 2),
                            width: obstacle.width,
                            height: obstacle.height
                        };
                        if (this.checkCollision(monkeyRect, obstacleRect)) {
                            onSafeObject = true;
                            currentObstacleSpeed = obstacle.speed;
                        }
                    });

                    if (onSafeObject) {
                        state.playerX += currentObstacleSpeed;
                        state.targetX += currentObstacleSpeed;
                    } else {
                        this.handleLoss();
                    }
                }
            }
            // Final corrected logic for horizontal game over
            if (state.playerX < -state.playerSize || state.playerX > state.canvas.width) {
                this.handleLoss();
            }
        }
    },

    draw: function() {
        this.state.ctx.clearRect(0, 0, this.state.canvas.width, this.state.canvas.height);

        // Draw the background image
        this.state.ctx.drawImage(this.state.assets.images.background, 0, 0, this.state.canvas.width, this.state.canvas.height);

        // Draw water and obstacles
        this.state.level.forEach(row => {
            if (row.type === 'water') {
                this.state.ctx.fillStyle = 'rgba(41, 128, 185, 0.2)';
                this.state.ctx.fillRect(0, row.y, this.state.canvas.width, this.state.gridSize);
            }
        });

        // Draw obstacles with original behavior
        this.state.obstacles.forEach(obstacle => {
            const asset = this.state.assets.images[obstacle.asset];
            if (obstacle.type === 'log') {
                this.state.ctx.drawImage(asset, obstacle.x, obstacle.y - (this.state.gridSize / 2), this.state.gridSize, this.state.gridSize);
            } else if (obstacle.type === 'lilypad') {
                this.state.ctx.drawImage(asset, obstacle.x, obstacle.y - (this.state.gridSize / 2), this.state.gridSize, this.state.gridSize);
            }
        });

        // Draw the bananas first, so the words appear on top
        this.state.wordPositions.forEach(pos => {
            // We'll use the current animation frame to select the image
            const bananaFrameName = `banana_anim_${this.state.bananaFrame}`;
            const bananaAsset = this.state.assets.images[bananaFrameName];
            const bananaSize = this.state.gridSize + 10;
            const bananaX = pos.x - bananaSize / 2;
            const bananaY = pos.y - 5;

            this.state.ctx.drawImage(bananaAsset, bananaX, bananaY - bananaSize / 2, bananaSize, bananaSize);
        });

        // Draw words with yellow background and dotted black border
        this.state.ctx.font = 'bold 22px Arial';
        this.state.ctx.textAlign = 'center';
        this.state.ctx.textBaseline = 'middle';

        this.state.wordPositions.forEach(pos => {
            const wordBoxWidth = 100;
            const wordBoxHeight = 40;
            const x = pos.x;
            const y = pos.y - 100;

            // Yellow background
            this.state.ctx.fillStyle = '#F0DA60';
            this.state.ctx.fillRect(x - wordBoxWidth / 2, y - wordBoxHeight / 2, wordBoxWidth, wordBoxHeight);

            // Dotted black border simulation
            this.state.ctx.strokeStyle = '#000000';
            this.state.ctx.lineWidth = 3;
            this.state.ctx.setLineDash([5, 4]);

            this.state.ctx.beginPath();
            this.state.ctx.moveTo(x - wordBoxWidth / 2, y - wordBoxHeight / 2);
            this.state.ctx.lineTo(x + wordBoxWidth / 2, y - wordBoxHeight / 2);
            this.state.ctx.lineTo(x + wordBoxWidth / 2, y + wordBoxHeight / 2);
            this.state.ctx.lineTo(x - wordBoxWidth / 2, y + wordBoxHeight / 2);
            this.state.ctx.closePath();
            this.state.ctx.stroke();

            this.state.ctx.setLineDash([]);

            this.state.ctx.fillStyle = '#000000';
            this.state.ctx.fillText(pos.word, x, y);
        });

        this.state.ctx.textAlign = 'start';
        this.state.ctx.textBaseline = 'alphabetic';

        // Logic to handle splash animation with rotation
        if (this.state.isSplashing) {
            const splashFrameName = `monkey_splash_${this.state.currentSplashFrame}`;
            const splashImage = this.state.assets.images[splashFrameName];
            if (splashImage) {
                this.state.ctx.save();
                this.state.ctx.translate(this.state.playerX + this.state.playerSize / 2, this.state.playerY + this.state.playerSize / 2);
                this.state.ctx.rotate(this.state.playerRotation);
                this.state.ctx.drawImage(splashImage, -this.state.playerSize / 2, -this.state.playerSize / 2, this.state.playerSize, this.state.playerSize);
                this.state.ctx.restore();
            }
            return; // Skip drawing the monkey while splashing
        }

        // Only draw the monkey if the game has not been won
        if (!this.state.hasWon) {
            // Draw the monkey with rotation
            let currentMonkeyImage = null;
            if (this.state.isJumping) {
                if (this.state.jumpProgress < this.state.jumpDuration / 5) {
                    currentMonkeyImage = this.state.assets.images.monkey_jump_1;
                } else if (this.state.jumpProgress < this.state.jumpDuration * 2 / 5) {
                    currentMonkeyImage = this.state.assets.images.monkey_jump_2;
                } else if (this.state.jumpProgress < this.state.jumpDuration * 3 / 5) {
                    currentMonkeyImage = this.state.assets.images.monkey_jump_3;
                } else if (this.state.jumpProgress < this.state.jumpDuration * 4 / 5) {
                    currentMonkeyImage = this.state.assets.images.monkey_jump_4;
                } else {
                    currentMonkeyImage = this.state.assets.images.monkey_jump_5;
                }
            } else {
                const idleFrameName = `monkey_idle_${this.state.currentIdleFrame}`;
                currentMonkeyImage = this.state.assets.images[idleFrameName];
            }

            this.state.ctx.save();
            this.state.ctx.translate(this.state.playerX + this.state.playerSize / 2, this.state.playerY + this.state.playerSize / 2);
            this.state.ctx.rotate(this.state.playerRotation);
            this.state.ctx.drawImage(currentMonkeyImage, -this.state.playerSize / 2, -this.state.playerSize / 2, this.state.playerSize, this.state.playerSize);
            this.state.ctx.restore();
        }

        drawGrid();
    },

// This is the "receiver" that the Global Tray calls
    triggerNextLevel: function() {
        console.log("Tray signaled: Loading Next Level...");
        
        // 1. Run YOUR existing logic to shuffle and set the next word
        this.setNewQuestion();
        
        // 2. Run YOUR existing logic to rebuild the river rows
        this.generateLevel();

        // 3. YOUR existing logic to put the monkey back at the bottom
        const startY = this.state.canvas.height - this.state.gridSize;
        this.state.playerX = Math.floor(this.state.canvas.width / 2 / this.state.gridSize) * this.state.gridSize;
        this.state.playerY = startY;
        this.state.targetX = this.state.playerX;
        this.state.targetY = this.state.playerY;

        // 4. Clear the win flags so the game starts moving again
        this.state.hasWon = false;
        this.state.isSplashing = false; 
        
        console.log("Level Reset Complete. Good luck!");
    },

    // NEW: Function to create confetti particles
    createConfetti: function(sourceX, sourceY) {
        const state = this.state;
        const confettiColors = ['#FFC0CB', '#E6E6FA', '#FFFACD', '#C1FFC1', '#AFEEEE', '#D8BFD8'];
        const confettiCount = 75;
        const jitterAmount = 1; // The maximum amount of jitter in pixels

        for (let i = 0; i < confettiCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 5 ;

            // NEW: Add a random offset to the source position
            const jitterX = (Math.random() - 0.5) * jitterAmount * 20;
            const jitterY = (Math.random() - 2.5) * jitterAmount * 30;

            state.confetti.push({
                x: sourceX + jitterX,
                y: sourceY + jitterY,
                size: Math.random() * 8 + 2,
                color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                velocity: {
                    x: Math.cos(angle) * velocity,
                    y: Math.sin(angle) * velocity
                }
            });
        }
    },

    // Triggers win event - DISCONNECTED
    handleWinButtons: (event) => {
        // We are ignoring all clicks here because the Tray handles the buttons now!
        console.log("Internal game win buttons are now disabled. Use the Tray menu.");
    },

    destroy: function() {
        window.removeEventListener('keydown', this.handleKeyDown);
        console.log("Monkey Lilypad Game destroyed.");
    }
};

// Draw grid lines for debugging
function drawGrid() {
    const state = LilypadRiver.state;
    state.ctx.strokeStyle = 'rgba(255, 255, 255, 0.0)'; // 0.2 is semi-transparent white, 0.0 is transparent
    state.ctx.lineWidth = 1;

    // Draw vertical grid lines
    for (let x = 0; x < state.canvas.width; x += state.gridSize) {
        state.ctx.beginPath();
        state.ctx.moveTo(x, 0);
        state.ctx.lineTo(x, state.canvas.height);
        state.ctx.stroke();
    }

    // Draw horizontal grid lines
    for (let y = 0; y < state.canvas.height; y += state.gridSize) {
        state.ctx.beginPath();
        state.ctx.moveTo(0, y);
        state.ctx.lineTo(state.canvas.width, y);
        state.ctx.stroke();
    }
}

window.LilypadRiver = LilypadRiver;