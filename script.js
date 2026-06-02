const games = [
    // REAL guesser games
    { name: "Geoguessr", description: "Look at a Google Street View location and guess where in the world you are.", isReal: true, url: "https://www.geoguessr.com/" },
    { name: "Heardle", description: "Listen to the intro of a song and guess the artist and title as quickly as possible.", isReal: true, url: "https://www.spotify.com/heardle/" },
    { name: "Worldle", description: "See the silhouette of a country and guess which nation it is.", isReal: true, url: "https://worldle.teuteuf.fr/" },
    { name: "Framed", description: "View frames from a movie and try to guess the film title.", isReal: true, url: "https://framed.wtf/" },
    { name: "Actorle", description: "Guess the actor based on their filmography and career clues.", isReal: true, url: "https://actorle.com/" },
    { name: "Wordle", description: "Guess a five-letter word in six tries using color-coded feedback.", isReal: true, url: "https://www.nytimes.com/games/wordle/" },
    { name: "Flagle", description: "Identify a country based on its flag shown in progressively clearer images.", isReal: true, url: "https://www.flagle.io/" },
    { name: "Bandle", description: "Listen to a song with instruments removed one by one and guess the track.", isReal: true, url: "https://bandle.app/" },
    { name: "Moviedle", description: "Watch a movie played in fast-forward and guess the title.", isReal: true, url: "https://moviedle.app/" },
    { name: "Cloudle", description: "Guess the five-day weather forecast for a random city.", isReal: true, url: "https://cloudle.app/" },
    { name: "Tradle", description: "Guess a country based on its exports and trade data visualizations.", isReal: true, url: "https://oec.world/en/tradle/" },
    { name: "WhereTaken", description: "Look at a photograph and guess where in the world it was taken.", isReal: true, url: "https://wheretaken.teuteuf.fr/" },
    { name: "Spotle", description: "Guess the Spotify artist based on clues about their music and popularity.", isReal: true, url: "https://spotle.io/" },
    { name: "Semantle", description: "Guess a secret word where hints are based on semantic similarity.", isReal: true, url: "https://semantle.com/" },
    { name: "Angle", description: "Guess a country based on proximity angles from other countries.", isReal: true, url: "https://angle.wtf/" },
    { name: "Globle", description: "Guess the mystery country with a globe that shows hot and cold proximity.", isReal: true, url: "https://globle-game.com/" },
    { name: "Posterdle", description: "Identify movies from pixelated or obscured movie posters.", isReal: true, url: "https://posterdle.com/" },
    { name: "Numble", description: "Solve math equations to guess the hidden number.", isReal: true, url: "https://numble.wtf/" },
    { name: "Redactle", description: "Guess a Wikipedia article with most words redacted except common terms.", isReal: true, url: "https://redactle.com/" },
    { name: "Foodle", description: "Guess food-related words with Wordle-style mechanics.", isReal: true, url: "https://foodle.co/" },

    // FAKE guesser games
    { name: "Smeldle", description: "Smell virtual scents through your device and guess the fragrance or food item.", isReal: false },
    { name: "Touchle", description: "Feel haptic vibrations on your phone and guess what texture is being simulated.", isReal: false },
    { name: "Sockle", description: "View close-up photos of socks and guess the brand and style.", isReal: false },
    { name: "Yawndle", description: "Watch videos of people yawning and guess their age within 5 years.", isReal: false },
    { name: "Cloudshape", description: "Look at cloud formations and guess what object or animal they resemble from a list.", isReal: false },
    { name: "Buttonle", description: "See extreme close-ups of buttons and guess if they're shirt, pants, or coat buttons.", isReal: false },
    { name: "Sneezle", description: "Listen to audio of sneezes and guess the person's nationality.", isReal: false },
    { name: "Pendle", description: "View writing samples and guess which hand the person writes with.", isReal: false },
    { name: "Barkle", description: "Hear dog barks and guess the breed of dog within six tries.", isReal: false },
    { name: "Keygle", description: "See shadows of keys and guess which type of lock they open.", isReal: false },
    { name: "Crumble", description: "View cookie crumbs and reconstruct which type of cookie they came from.", isReal: false },
    { name: "Stepple", description: "Count footsteps in an audio clip and guess how many stairs the person climbed.", isReal: false },
    { name: "Elbowle", description: "See close-up photos of elbows and guess the person's age range.", isReal: false },
    { name: "Puddlex", description: "Look at puddles and guess how many millimeters of rain fell.", isReal: false },
    { name: "Noodlr", description: "Identify pasta shapes from microscope images magnified 100x.", isReal: false },
    { name: "Cracklr", description: "Listen to breakfast cereals in milk and guess which cereal it is.", isReal: false },
    { name: "Toastle", description: "View toast from above and guess the toaster's wattage.", isReal: false },
    { name: "Wrinkle", description: "Examine wrinkled clothing and guess how many days it's been in the laundry basket.", isReal: false },
    { name: "Moldex", description: "See time-lapse videos of food rotting and guess what the food originally was.", isReal: false },
    { name: "Creasle", description: "Look at book spine creases and guess how many times the book has been read.", isReal: false },
    { name: "Dustle", description: "View dust patterns on furniture and guess when it was last cleaned.", isReal: false },
    { name: "Bubblr", description: "Watch bubble wrap being popped and guess how many bubbles remain.", isReal: false },
    { name: "Crunchle", description: "Listen to leaves being stepped on and guess what type of tree they fell from.", isReal: false },
    { name: "Shadowfax", description: "See shadows cast by objects and guess the time of day within 30 minutes.", isReal: false },
    { name: "Dripple", description: "Watch water drops fall and guess the viscosity of the liquid.", isReal: false },
    { name: "Foldle", description: "View origami at different stages and guess what it will become.", isReal: false },
    { name: "Staple", description: "See staple patterns in documents and guess what type of stapler was used.", isReal: false },
    { name: "Naildle", description: "Examine nail clippings and guess which finger they came from.", isReal: false },
    { name: "Scribblr", description: "View doodles made during phone calls and guess the caller's profession.", isReal: false },
    { name: "Rumple", description: "Look at unmade beds and guess the sleeper's dominant sleeping position.", isReal: false },
    { name: "Lintler", description: "See dryer lint compositions and guess the fabric blend that created it.", isReal: false },
    { name: "Smudgex", description: "View smudges on smartphone screens and guess the most-used app.", isReal: false },
    { name: "Peelr", description: "Watch fruit being peeled and guess the optimal ripeness on a scale of 1-10.", isReal: false },
    { name: "Rustlr", description: "Listen to paper rustling and guess the paper's weight in GSM.", isReal: false },
    { name: "Stainly", description: "See coffee stains on mugs and guess how many cups ago the stain formed.", isReal: false },
    { name: "Flickrz", description: "Watch lightbulbs flickering and guess how many hours until they burn out.", isReal: false },
    { name: "Fuzzle", description: "View static TV noise patterns and guess the channel number.", isReal: false },
    { name: "Grainix", description: "Examine wood grain and guess which hemisphere the tree grew in.", isReal: false },
    { name: "Echole", description: "Listen to echoes in rooms and guess the room's square footage.", isReal: false },
    { name: "Blurrix", description: "View increasingly blurry images of text and guess the font typeface.", isReal: false }
];

let currentGameIndex = 0;
let score = 0;
let currentStreak = 0;
let bestStreak = 0;
let shuffledGames = [];

const gameScreen = document.getElementById('game-screen');
const resultsScreen = document.getElementById('results-screen');
const gameName = document.getElementById('game-name');
const gameDescription = document.getElementById('game-description');
const scoreDisplay = document.getElementById('score');
const questionNumber = document.getElementById('question-number');
const streakDisplay = document.getElementById('streak');
const feedback = document.getElementById('feedback');
const realBtn = document.getElementById('real-btn');
const fakeBtn = document.getElementById('fake-btn');
const playAgainBtn = document.getElementById('play-again-btn');

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function startGame() {
    shuffledGames = shuffleArray(games);
    currentGameIndex = 0;
    score = 0;
    currentStreak = 0;
    bestStreak = 0;

    updateDisplay();
    showGame();

    gameScreen.classList.add('active');
    resultsScreen.classList.remove('active');
}

function showGame() {
    if (currentGameIndex >= shuffledGames.length) {
        showResults();
        return;
    }

    const game = shuffledGames[currentGameIndex];
    gameName.textContent = game.name;
    gameDescription.textContent = game.description;
    feedback.classList.add('hidden');

    realBtn.disabled = false;
    fakeBtn.disabled = false;
}

function updateDisplay() {
    scoreDisplay.textContent = score;
    questionNumber.textContent = `${currentGameIndex + 1}/${shuffledGames.length}`;
    streakDisplay.textContent = currentStreak;
}

function makeGuess(guessedReal) {
    const game = shuffledGames[currentGameIndex];
    const correct = guessedReal === game.isReal;

    realBtn.disabled = true;
    fakeBtn.disabled = true;

    feedback.classList.remove('hidden', 'correct', 'wrong');

    if (correct) {
        score++;
        currentStreak++;
        if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
        }
        feedback.classList.add('correct');
        if (game.isReal && game.url) {
            feedback.innerHTML = `✓ Correct! ${game.name} is REAL! <a href="${game.url}" target="_blank" style="color: #0d5f0d; text-decoration: underline;">Play it here</a>`;
        } else {
            feedback.textContent = `✓ Correct! ${game.name} is ${game.isReal ? 'REAL' : 'FAKE'}!`;
        }
    } else {
        currentStreak = 0;
        feedback.classList.add('wrong');
        if (game.isReal && game.url) {
            feedback.innerHTML = `✗ Wrong! ${game.name} is actually REAL. <a href="${game.url}" target="_blank" style="color: #721c24; text-decoration: underline;">Check it out</a>`;
        } else {
            feedback.textContent = `✗ Wrong! ${game.name} is actually ${game.isReal ? 'REAL' : 'FAKE'}.`;
        }
    }

    updateDisplay();

    setTimeout(() => {
        currentGameIndex++;
        updateDisplay();
        showGame();
    }, 2500);
}

function showResults() {
    gameScreen.classList.remove('active');
    resultsScreen.classList.add('active');

    const percentage = Math.round((score / shuffledGames.length) * 100);

    document.getElementById('final-score').textContent = `${score}/${shuffledGames.length}`;
    document.getElementById('percentage').textContent = `${percentage}%`;
    document.getElementById('correct-count').textContent = score;
    document.getElementById('wrong-count').textContent = shuffledGames.length - score;
    document.getElementById('best-streak').textContent = bestStreak;
}

realBtn.addEventListener('click', () => makeGuess(true));
fakeBtn.addEventListener('click', () => makeGuess(false));
playAgainBtn.addEventListener('click', startGame);

startGame();
