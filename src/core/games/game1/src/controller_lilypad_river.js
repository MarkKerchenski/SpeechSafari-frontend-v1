// This function will load all the images and audio needed for the game.
async function loadAssets(paths) {
    const loadedAssets = { images: {}, audio: {} };
    const promises = [];

    // Load Images
    for (const key in paths.images) {
        promises.push(new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                loadedAssets.images[key] = img;
                resolve();
            };
            img.onerror = () => reject(`Failed to load image at ${paths.images[key]}`);
            img.src = paths.images[key];
        }));
    }

    // Load Audio
    for (const key in paths.audio) {
        promises.push(new Promise((resolve, reject) => {
            const audio = new Audio();
            audio.addEventListener('canplaythrough', () => {
                loadedAssets.audio[key] = audio;
                resolve();
            });
            audio.addEventListener('error', () => reject(`Failed to load audio at ${paths.audio[key]}`));
            audio.src = paths.audio[key];
        }));
    }

    await Promise.all(promises);
    return loadedAssets;
}

// This function starts the game
async function init() {
    const gameCanvas = document.getElementById('gameCanvas');
    const gameCtx = gameCanvas.getContext('2d');
    const gameState = { canvas: gameCanvas, ctx: gameCtx };
    
    // Create a combined paths object
    const allPaths = {
        images: LilypadRiver.state.imagePaths,
        audio: LilypadRiver.state.audioPaths,
    };

    // Load all the assets and pass them to the game state
    try {
        const assets = await loadAssets(allPaths);
        gameState.assets = assets;
    } catch (error) {
        console.error("Game assets failed to load:", error);
        return; // Stop the game initialization
    }
    
    // Initialize the game with the loaded assets
    await LilypadRiver.init(gameState);

    function gameLoop() {
        LilypadRiver.update();
        LilypadRiver.draw();
        requestAnimationFrame(gameLoop);
    }
    requestAnimationFrame(gameLoop);
}

// Start the game when the window loads
window.onload = init;