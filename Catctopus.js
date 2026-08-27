const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const pipePosition = { x: canvas.width / 2, y: canvas.height - 50 };

let blinkStartTime = null;
const blinkDuration = 2000; // blinkcykel 
// Initial game state
let isGameStarted = false; // Spelstartstatus
let isCactopusVisible = false; 
// Easing-funktion: easeInOutQuad (för mjuk in- och utfasning)
function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// Funktion för att rita "Game Over"-text med easing-baserad blinking
function drawGameOverText(timestamp) {
    if (!blinkStartTime) blinkStartTime = timestamp; 
    const elapsed = timestamp - blinkStartTime; 

    // Normalisera tiden till ett värde mellan 0 och 1 inom blinkDuration
    const progress = (elapsed % blinkDuration) / blinkDuration;

    // Använd easing för att beräkna textens opacitet
    const opacity = easeInOutQuad(progress);

    // Rensa canvas och rita texten med varierande opacitet
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = '50px Arial';
    ctx.fillStyle = `rgba(255, 0, 0, ${opacity})`; // Röd färg med animerad transparens
    ctx.fillText('Game Over', canvas.width / 2 - 150, canvas.height / 2);

    // Fortsätt animationen
    requestAnimationFrame(drawGameOverText);
}

// Starta blinkanimationen
requestAnimationFrame(drawGameOverText);
// Ladda bilden
const background = new Image();
background.src = './png.png';

// Rita bakgrunden när bilden har laddats
background.onload = function() {
    ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
};

let backgroundX = 0; // Startposition
let backgroundSpeed = 2; // Pixlar per frame

function drawAnimatedBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(background, backgroundX, 0, canvas.width, canvas.height);
    ctx.drawImage(background, backgroundX - canvas.width, 0, canvas.width, canvas.height);

    backgroundX += backgroundSpeed;

    if (backgroundX >= canvas.width) {
        backgroundX = 0;
    }

    requestAnimationFrame(drawAnimatedBackground);
}

// Starta animationen
background.onload = function() {
    drawAnimatedBackground();
};

let bubbles = []; // Array för att lagra bubblorna

// Skapa några initiala bubblor
for (let i = 0; i < 5; i++) {
    createBubble();
}

let feedbackTimer = 0;

function updateFeedback() {
    if (feedbackTimer > 0) {
        feedbackTimer--;
    }
}

// Game state
let catctopus = { x: 350, y: 200, width: 150, height: 20 }; // Öka bredden till 150
let lives = 10; // Starta med 10 liv
let whiskerSwingAngle = 0; // Variabel för att hålla svängvinkeln för morrhåren
let scaleFactor = 1.0; // Börja med standardstorlek
let scaleDecreaseRate = 0.001; // Hur snabbt Catctopus blir mindre

let score = 0;
let gameOver = false;

// Bubble creation
function createBubble() {
    
    const bubble = {
        x: Math.random() * canvas.width,        
        y: canvas.height + 20,                 
        radius: Math.random() * 20 + 10,       
        speed: Math.random() * 1 + 0.5         
    };
    bubbles.push(bubble);
}

function drawCatctopus(){
    ctx.globalAlpha = 1.0;
    ctx.fillStyle = '#AF824F';

    ctx.save();
    ctx.translate(catctopus.x, catctopus.y);
    ctx.scale(scaleFactor, scaleFactor); // Skala för att matcha resten av kroppen om det behövs

    ctx.fill();
    ctx.fillStyle='#6F533A';
    ctx.beginPath();
    ctx.moveTo(36,120);
    ctx.bezierCurveTo(36,120,20,131,25,138);
    ctx.bezierCurveTo(28,142,38,130,38,130);
    ctx.lineTo(36,120);
    ctx.lineTo(36,120);
    ctx.fill();
       ctx.fillStyle='#E7AE79';
       ctx.beginPath();
       ctx.moveTo(34,105);
       ctx.bezierCurveTo(26,104,15,109,14,120);
       ctx.bezierCurveTo(14,122,14,125,14,127);
       ctx.bezierCurveTo(17,117,29,112,36,110);
       ctx.bezierCurveTo(35,107,34,105,34,105);
       ctx.lineTo(34,105);
       ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(41,132);
    ctx.bezierCurveTo(38,135,22,146,21,144);
    ctx.bezierCurveTo(13,130,13,130,14,120);
    ctx.bezierCurveTo(26,104,26,104,34,105);
    ctx.bezierCurveTo(34,105,43,130,41,132);
    ctx.lineTo(41,132);
    ctx.stroke();
    ctx.fillStyle='#6F533A';
    ctx.beginPath();
    ctx.moveTo(47,131);
    ctx.bezierCurveTo(35,129,25,127,19,143);
    ctx.bezierCurveTo(17,150,18,158,21,165);
    ctx.bezierCurveTo(26,173,34,180,44,182);
    ctx.bezierCurveTo(62,187,47,131,47,131);
    ctx.lineTo(47,131);
    ctx.fill();
    ctx.fillStyle='#AF824F';
    ctx.beginPath();
    ctx.moveTo(35,149);
    ctx.bezierCurveTo(35,149,35,176,19,161);
    ctx.bezierCurveTo(17,159,20,142,20,141);
    ctx.bezierCurveTo(25,127,25,127,38,133);
    ctx.bezierCurveTo(41,134,35,149,35,149);
    ctx.lineTo(35,149);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(46,131);
    ctx.bezierCurveTo(35,129,24,127,19,143);
    ctx.bezierCurveTo(16,150,17,158,21,165);
    ctx.bezierCurveTo(25,173,33,180,43,183);
    ctx.bezierCurveTo(61,187,46,131,46,131);
    ctx.lineTo(46,131);
    ctx.stroke();
    ctx.fillStyle='#E7AE79';
    ctx.beginPath();
    ctx.moveTo(155,106);
    ctx.bezierCurveTo(155,106,156,105,159,105);
    ctx.bezierCurveTo(163,104,171,106,176,122);
    ctx.bezierCurveTo(180,134,170,141,162,135);
    ctx.bezierCurveTo(159,133,151,127,151,127);
    ctx.lineTo(155,106);
    ctx.lineTo(155,106);
    ctx.fill();
    ctx.fillStyle='#AF824F';
    ctx.beginPath();
    ctx.moveTo(159,118);
    ctx.bezierCurveTo(159,118,158,124,156,126);
    ctx.bezierCurveTo(162,127,162,127,164,128);
    ctx.bezierCurveTo(162,119,162,119,159,118);
    ctx.lineTo(159,118);
    ctx.fill();
    ctx.fillStyle='#FFE1B0';
    ctx.beginPath();
    ctx.moveTo(157,112);
    ctx.bezierCurveTo(157,112,170,110,173,117);
    ctx.bezierCurveTo(170,104,170,104,159,104);
    ctx.lineTo(157,112);
    ctx.lineTo(157,112);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(155,106);
    ctx.bezierCurveTo(155,106,168,98,176,122);
    ctx.bezierCurveTo(180,134,170,141,162,135);
    ctx.bezierCurveTo(159,133,151,127,151,127);
    ctx.lineTo(155,106);
    ctx.lineTo(155,106);
    ctx.stroke();
    ctx.fillStyle='#E7AE79';
    ctx.beginPath();
    ctx.moveTo(151,126);
    ctx.bezierCurveTo(160,127,176,129,177,150);
    ctx.bezierCurveTo(144,191,144,191,149,183);
    ctx.bezierCurveTo(169,155,145,147,145,147);
    ctx.lineTo(140,133);
    ctx.lineTo(151,126);
    ctx.lineTo(151,126);
    ctx.fill();
    ctx.fillStyle='#FFE1B0';
    ctx.beginPath();
    ctx.moveTo(158,128);
    ctx.bezierCurveTo(155,128,161,136,167,137);
    ctx.bezierCurveTo(175,139,175,139,175,141);
    ctx.bezierCurveTo(172,130,172,130,158,128);
    ctx.lineTo(158,128);
    ctx.fill();
    ctx.fillStyle='#AF824F';
    ctx.beginPath();
    ctx.moveTo(154,130);
    ctx.lineTo(144,147);
    ctx.bezierCurveTo(144,147,157,151,157,164);
    ctx.bezierCurveTo(158,148,158,148,155,144);
    ctx.bezierCurveTo(158,133,158,133,154,130);
    ctx.lineTo(154,130);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(151,126);
    ctx.bezierCurveTo(160,127,176,129,177,150);
    ctx.bezierCurveTo(144,191,144,191,149,183);
    ctx.bezierCurveTo(169,155,145,147,145,147);
    ctx.lineTo(140,133);
    ctx.lineTo(151,126);
    ctx.lineTo(151,126);
    ctx.stroke();
    ctx.fillStyle='#AF824F';
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(120,174);
    ctx.bezierCurveTo(120,174,112,182,110,186);
    ctx.bezierCurveTo(108,198,108,198,108,199);
    ctx.bezierCurveTo(108,192,108,192,117,191);
    ctx.bezierCurveTo(120,174,120,174,120,174);
    ctx.lineTo(120,174);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#E7AE79';
    ctx.beginPath();
    ctx.moveTo(120,178);
    ctx.bezierCurveTo(120,178,115,182,114,185);
    ctx.bezierCurveTo(120,181,120,181,120,181);
    ctx.lineTo(120,178);
    ctx.lineTo(120,178);
    ctx.fill();
    ctx.fillStyle='#AF824F';
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(71,173);
    ctx.lineTo(71,193);
    ctx.bezierCurveTo(71,193,85,179,89,197);
    ctx.bezierCurveTo(91,207,92,175,71,173);
    ctx.lineTo(71,173);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#E7AE79';
    ctx.beginPath();
    ctx.moveTo(72,176);
    ctx.bezierCurveTo(72,176,72,181,76,181);
    ctx.bezierCurveTo(81,181,81,181,81,181);
    ctx.bezierCurveTo(80,177,80,177,72,176);
    ctx.lineTo(72,176);
    ctx.fill();
    ctx.fillStyle='#E7AE79';
    ctx.beginPath();
    ctx.moveTo(145,147);
    ctx.bezierCurveTo(155,135,161,120,161,103);
    ctx.bezierCurveTo(161,66,131,36,95,36);
    ctx.bezierCurveTo(59,36,30,66,30,103);
    ctx.bezierCurveTo(30,121,36,136,46,148);
    ctx.bezierCurveTo(44,149,42,150,41,152);
    ctx.bezierCurveTo(35,160,34,167,34,172);
    ctx.bezierCurveTo(35,180,36,183,45,192);
    ctx.bezierCurveTo(68,202,68,202,77,209);
    ctx.bezierCurveTo(83,215,75,218,79,218);
    ctx.bezierCurveTo(87,221,87,221,85,207);
    ctx.bezierCurveTo(75,195,75,195,74,185);
    ctx.bezierCurveTo(71,171,71,171,76,170);
    ctx.bezierCurveTo(81,172,81,172,91,171);
    ctx.bezierCurveTo(92,171,93,170,93,170);
    ctx.bezierCurveTo(94,170,94,170,95,170);
    ctx.bezierCurveTo(102,170,109,169,115,167);
    ctx.bezierCurveTo(118,169,120,172,120,177);
    ctx.bezierCurveTo(122,193,110,202,112,211);
    ctx.bezierCurveTo(117,216,117,216,118,217);
    ctx.bezierCurveTo(116,215,116,215,118,210);
    ctx.bezierCurveTo(127,204,127,204,133,199);
    ctx.bezierCurveTo(140,195,153,191,158,170);
    ctx.bezierCurveTo(162,157,152,150,145,147);
    ctx.lineTo(145,147);
    ctx.fill();
    ctx.fillStyle='#FFE1B0';
    ctx.beginPath();
    ctx.moveTo(145,65);
    ctx.bezierCurveTo(140,61,158,80,153,90);
    ctx.bezierCurveTo(158,87,158,87,158,109);
    ctx.bezierCurveTo(161,112,161,112,161,104);
    ctx.bezierCurveTo(155,73,155,73,145,65);
    ctx.lineTo(145,65);
    ctx.fill();
    ctx.fillStyle='#FFE1B0';
    ctx.beginPath();
    ctx.moveTo(139,132);
    ctx.bezierCurveTo(133,133,131,133,133,136);
    ctx.bezierCurveTo(134,137,134,137,139,138);
    ctx.bezierCurveTo(143,132,143,132,139,132);
    ctx.lineTo(139,132);
    ctx.fill();
    ctx.fillStyle='#FFE1B0';
    ctx.beginPath();
    ctx.moveTo(50,160);
    ctx.bezierCurveTo(50,160,49,165,55,165);
    ctx.bezierCurveTo(60,162,60,162,60,160);
    ctx.bezierCurveTo(58,154,58,154,55,154);
    ctx.bezierCurveTo(50,155,50,155,50,160);
    ctx.lineTo(50,160);
    ctx.fill();
    ctx.fillStyle='#FFE1B0';
    ctx.beginPath();
    ctx.moveTo(141,159);
    ctx.bezierCurveTo(139,157,142,151,143,150);
    ctx.bezierCurveTo(149,146,161,159,158,170);
    ctx.bezierCurveTo(158,172,154,159,151,160);
    ctx.bezierCurveTo(146,160,143,161,141,159);
    ctx.lineTo(141,159);
    ctx.fill();
    ctx.fillStyle='#AF824F';
    ctx.beginPath();
    ctx.moveTo(66,188);
    ctx.bezierCurveTo(54,182,43,183,38,172);
    ctx.bezierCurveTo(37,170,36,167,35,164);
    ctx.bezierCurveTo(34,167,34,170,35,172);
    ctx.bezierCurveTo(35,180,36,183,46,192);
    ctx.bezierCurveTo(69,201,69,201,77,209);
    ctx.bezierCurveTo(81,213,80,215,79,217);
    ctx.bezierCurveTo(88,211,78,194,66,188);
    ctx.lineTo(66,188);
    ctx.fill();
    ctx.fillStyle='#D74760';
    ctx.beginPath();
    ctx.moveTo(50,106);
    ctx.fill();
    ctx.fillStyle='#AF824F';
    ctx.beginPath();
    ctx.moveTo(147,86);
    ctx.bezierCurveTo(143,85,128,84,123,84);
    ctx.bezierCurveTo(98,76,98,76,87,70);
    ctx.bezierCurveTo(39,49,32,80,31,93);
    ctx.bezierCurveTo(31,93,31,92,30,92);
    ctx.bezierCurveTo(30,95,30,98,30,101);
    ctx.bezierCurveTo(30,106,30,111,31,117);
    ctx.bezierCurveTo(33,129,39,139,46,148);
    ctx.bezierCurveTo(46,148,46,148,46,148);
    ctx.bezierCurveTo(47,149,48,149,50,149);
    ctx.bezierCurveTo(67,149,76,163,75,166);
    ctx.bezierCurveTo(75,168,74,170,74,171);
    ctx.bezierCurveTo(74,170,75,170,76,170);
    ctx.bezierCurveTo(81,169,81,171,91,170);
    ctx.bezierCurveTo(92,170,93,170,93,170);
    ctx.bezierCurveTo(94,170,94,170,95,170);
    ctx.bezierCurveTo(102,170,109,169,115,167);
    ctx.bezierCurveTo(118,169,120,172,120,176);
    ctx.bezierCurveTo(121,186,117,193,115,199);
    ctx.bezierCurveTo(115,198,116,198,117,197);
    ctx.bezierCurveTo(117,197,118,197,118,197);
    ctx.bezierCurveTo(128,189,146,160,124,161);
    ctx.bezierCurveTo(123,161,122,163,122,159);
    ctx.bezierCurveTo(123,154,105,129,90,134);
    ctx.bezierCurveTo(75,139,63,143,57,139);
    ctx.bezierCurveTo(50,136,49,114,49,114);
    ctx.bezierCurveTo(49,113,37,107,32,97);
    ctx.bezierCurveTo(34,94,38,90,40,92);
    ctx.bezierCurveTo(46,99,51,98,57,102);
    ctx.bezierCurveTo(63,106,82,107,85,103);
    ctx.bezierCurveTo(91,95,101,104,108,97);
    ctx.bezierCurveTo(111,94,106,95,108,91);
    ctx.bezierCurveTo(131,90,131,90,135,89);
    ctx.bezierCurveTo(153,87,153,87,147,86);
    ctx.lineTo(147,86);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(145,147);
    ctx.bezierCurveTo(155,135,161,120,161,103);
    ctx.bezierCurveTo(161,88,156,74,147,63);
    ctx.bezierCurveTo(135,47,116,36,95,36);
    ctx.bezierCurveTo(68,36,45,53,35,77);
    ctx.bezierCurveTo(31,85,30,94,30,103);
    ctx.bezierCurveTo(30,121,36,136,46,148);
    ctx.bezierCurveTo(44,149,42,150,41,152);
    ctx.bezierCurveTo(35,160,34,167,34,172);
    ctx.bezierCurveTo(35,180,36,183,45,192);
    ctx.bezierCurveTo(68,202,68,202,77,209);
    ctx.bezierCurveTo(83,215,75,218,79,218);
    ctx.bezierCurveTo(87,221,87,221,85,207);
    ctx.bezierCurveTo(75,195,75,195,74,185);
    ctx.bezierCurveTo(71,171,71,171,76,170);
    ctx.bezierCurveTo(81,172,81,172,91,171);
    ctx.bezierCurveTo(92,171,93,170,93,170);
    ctx.bezierCurveTo(94,170,94,170,95,170);
    ctx.bezierCurveTo(102,170,109,169,115,167);
    ctx.bezierCurveTo(118,169,120,172,120,177);
    ctx.bezierCurveTo(122,193,110,202,112,211);
    ctx.bezierCurveTo(117,216,117,216,118,217);
    ctx.bezierCurveTo(116,215,116,215,118,210);
    ctx.bezierCurveTo(127,204,127,204,133,199);
    ctx.bezierCurveTo(140,195,153,191,158,170);
    ctx.bezierCurveTo(162,157,152,150,145,147);
    ctx.lineTo(145,147);
    ctx.stroke();

    ctx.restore();
 }
 function Nose(){

    ctx.save();
    ctx.translate(catctopus.x, catctopus.y);
    ctx.scale(scaleFactor, scaleFactor); // Skala för att matcha resten av kroppen om det behövs

    ctx.fillStyle='#6F533A';
    ctx.beginPath();
    ctx.moveTo(95,127);
    ctx.bezierCurveTo(81,127,70,134,70,143);
    ctx.bezierCurveTo(70,151,81,158,95,158);
    ctx.bezierCurveTo(109,158,121,151,121,143);
    ctx.bezierCurveTo(121,134,109,127,95,127);
    ctx.fill();
    ctx.fillStyle='#E7AE79';
    ctx.beginPath();
    ctx.moveTo(94,124);
    ctx.bezierCurveTo(68,124,61,133,61,133);
    ctx.bezierCurveTo(62,139,62,149,77,148);
    ctx.bezierCurveTo(92,147,93,140,94,139);
    ctx.bezierCurveTo(94,138,95,137,95,137);
    ctx.bezierCurveTo(96,138,96,138,96,139);
    ctx.bezierCurveTo(97,140,97,147,113,148);
    ctx.bezierCurveTo(128,149,127,139,128,133);
    ctx.bezierCurveTo(128,133,119,124,94,124);
    ctx.lineTo(94,124);
    ctx.fill();
       ctx.fillStyle='#AF824F';
       ctx.beginPath();
       ctx.moveTo(71,148);
       ctx.bezierCurveTo(68,144,67,138,69,135);
       ctx.bezierCurveTo(76,126,84,140,91,135);
       ctx.bezierCurveTo(94,133,97,129,99,124);
       ctx.bezierCurveTo(97,124,96,124,94,124);
       ctx.bezierCurveTo(68,124,61,133,61,133);
       ctx.bezierCurveTo(62,138,62,146,71,148);
       ctx.lineTo(71,148);
       ctx.fill();
       ctx.fillStyle='#AF824F';
       ctx.beginPath();
       ctx.moveTo(98,133);
       ctx.bezierCurveTo(97,135,96,134,95,138);
       ctx.bezierCurveTo(96,138,96,139,97,139);
       ctx.bezierCurveTo(97,140,98,145,107,148);
       ctx.bezierCurveTo(97,139,102,129,98,133);
       ctx.lineTo(98,133);
       ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(94,124);
    ctx.bezierCurveTo(68,124,61,133,61,133);
    ctx.bezierCurveTo(62,139,62,149,77,148);
    ctx.bezierCurveTo(92,147,93,140,94,139);
    ctx.bezierCurveTo(94,138,95,137,95,137);
    ctx.bezierCurveTo(96,138,96,138,96,139);
    ctx.bezierCurveTo(97,140,97,147,113,148);
    ctx.bezierCurveTo(128,149,127,139,128,133);
    ctx.bezierCurveTo(128,133,119,124,94,124);
    ctx.lineTo(94,124);
    ctx.stroke();
    ctx.fillStyle='#D74760';
    ctx.beginPath();
    ctx.moveTo(103,123);
    ctx.bezierCurveTo(103,127,99,131,94,131);
    ctx.bezierCurveTo(89,131,85,127,85,123);
    ctx.bezierCurveTo(85,119,89,113,94,113);
    ctx.bezierCurveTo(99,113,103,119,103,123);
    ctx.lineTo(103,123);
    ctx.fill();
    ctx.fillStyle='#9C1E13';
    ctx.beginPath();
    ctx.moveTo(98,128);
    ctx.bezierCurveTo(93,128,89,122,89,118);
    ctx.bezierCurveTo(89,117,89,116,90,115);
    ctx.bezierCurveTo(87,116,85,121,85,124);
    ctx.bezierCurveTo(85,128,89,131,94,131);
    ctx.bezierCurveTo(98,131,101,130,102,127);
    ctx.bezierCurveTo(101,128,99,128,98,128);
    ctx.lineTo(98,128);
    ctx.fill();
    ctx.fillStyle='#E498A7';
    ctx.beginPath();
    ctx.moveTo(98,117);
    ctx.bezierCurveTo(95,118,93,118,95,120);
    ctx.bezierCurveTo(96,121,95,120,98,121);
    ctx.bezierCurveTo(101,122,101,117,98,117);
    ctx.lineTo(98,117);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(103,123);
    ctx.bezierCurveTo(103,127,99,131,94,131);
    ctx.bezierCurveTo(89,131,85,127,85,123);
    ctx.bezierCurveTo(85,119,89,113,94,113);
    ctx.bezierCurveTo(99,113,103,119,103,123);
    ctx.lineTo(103,123);
    ctx.stroke();

    ctx.restore();
 }
 function Eyes(){
    
    ctx.save();
    ctx.translate(catctopus.x, catctopus.y);
    ctx.scale(scaleFactor, scaleFactor); // Skala för att matcha resten av kroppen om det behövs

    ctx.fillStyle='#C1D7D0';
    ctx.beginPath();
    ctx.moveTo(134,97);
    ctx.bezierCurveTo(118,94,111,102,107,109);
    ctx.bezierCurveTo(106,110,106,110,106,110);
    ctx.bezierCurveTo(106,109,107,108,109,104);
    ctx.bezierCurveTo(114,96,121,88,136,91);
    ctx.bezierCurveTo(140,92,150,102,147,113);
    ctx.bezierCurveTo(147,114,146,115,145,117);
    ctx.bezierCurveTo(147,107,138,98,134,97);
    ctx.lineTo(134,97);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(147,113);
    ctx.bezierCurveTo(150,102,140,92,136,91);
    ctx.bezierCurveTo(121,88,114,96,109,104);
    ctx.bezierCurveTo(104,111,105,110,109,115);
    ctx.bezierCurveTo(114,122,120,121,130,122);
    ctx.bezierCurveTo(140,122,146,116,147,113);
    ctx.lineTo(147,113);
    ctx.stroke();
    ctx.fillStyle='#42C3D2';
    ctx.beginPath();
    ctx.moveTo(133,108);
    ctx.bezierCurveTo(133,111,132,118,124,119);
    ctx.bezierCurveTo(117,119,116,114,116,110);
    ctx.bezierCurveTo(115,94,115,94,123,94);
    ctx.bezierCurveTo(131,93,133,95,133,108);
    ctx.lineTo(133,108);
    ctx.fill();
    ctx.fillStyle='#A9D9C4';
    ctx.beginPath();
    ctx.moveTo(125,119);
    ctx.bezierCurveTo(122,119,120,118,119,117);
    ctx.lineTo(123,112);
    ctx.bezierCurveTo(123,113,124,113,124,113);
    ctx.bezierCurveTo(125,113,126,112,126,111);
    ctx.lineTo(130,116);
    ctx.bezierCurveTo(129,117,127,119,125,119);
    ctx.lineTo(125,119);
    ctx.fill();
    ctx.fillStyle='#188CB8';
    ctx.beginPath();
    ctx.moveTo(125,97);
    ctx.bezierCurveTo(130,97,133,100,133,103);
    ctx.bezierCurveTo(132,106,128,110,123,110);
    ctx.bezierCurveTo(117,110,116,107,116,103);
    ctx.bezierCurveTo(117,101,121,97,125,97);
    ctx.fill();
    ctx.fillStyle='#000';
    ctx.beginPath();
    ctx.moveTo(127,108);
    ctx.bezierCurveTo(127,110,127,113,125,113);
    ctx.bezierCurveTo(122,113,122,111,122,109);
    ctx.bezierCurveTo(122,107,122,102,124,102);
    ctx.bezierCurveTo(127,102,127,102,127,108);
    ctx.lineTo(127,108);
    ctx.fill();
    ctx.fillStyle='#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(125,94);
    ctx.bezierCurveTo(130,94,132,97,132,100);
    ctx.bezierCurveTo(132,103,128,107,124,107);
    ctx.bezierCurveTo(118,107,117,104,117,100);
    ctx.bezierCurveTo(117,95,122,94,125,94);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(133,108);
    ctx.bezierCurveTo(133,111,132,118,124,119);
    ctx.bezierCurveTo(117,119,116,114,116,110);
    ctx.bezierCurveTo(115,94,115,94,123,94);
    ctx.bezierCurveTo(131,93,133,95,133,108);
    ctx.lineTo(133,108);
    ctx.stroke();
    ctx.fillStyle='#D0EEF7';
    ctx.beginPath();
    ctx.moveTo(42,113);
    ctx.bezierCurveTo(39,102,49,92,53,91);
    ctx.bezierCurveTo(69,88,75,96,80,104);
    ctx.bezierCurveTo(85,111,84,109,80,115);
    ctx.bezierCurveTo(69,121,69,121,59,122);
    ctx.bezierCurveTo(50,122,43,116,42,113);
    ctx.lineTo(42,113);
    ctx.fill();
    ctx.fillStyle='#C1D7D0';
    ctx.beginPath();
    ctx.moveTo(56,97);
    ctx.bezierCurveTo(72,94,78,102,83,109);
    ctx.bezierCurveTo(83,110,83,110,84,110);
    ctx.bezierCurveTo(84,109,83,108,80,104);
    ctx.bezierCurveTo(75,96,69,88,53,91);
    ctx.bezierCurveTo(49,92,39,102,42,113);
    ctx.bezierCurveTo(43,114,43,115,45,117);
    ctx.bezierCurveTo(43,107,52,98,56,97);
    ctx.lineTo(56,97);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(42,113);
    ctx.bezierCurveTo(39,102,49,92,53,91);
    ctx.bezierCurveTo(69,88,75,96,80,104);
    ctx.bezierCurveTo(85,111,85,110,80,115);
    ctx.bezierCurveTo(75,122,69,121,59,122);
    ctx.bezierCurveTo(50,122,43,116,42,113);
    ctx.lineTo(42,113);
    ctx.stroke();
    ctx.fillStyle='#42C3D2';
    ctx.beginPath();
    ctx.moveTo(57,108);
    ctx.bezierCurveTo(57,111,58,118,65,119);
    ctx.bezierCurveTo(73,119,73,114,73,110);
    ctx.bezierCurveTo(75,94,75,94,67,94);
    ctx.bezierCurveTo(58,93,57,95,57,108);
    ctx.lineTo(57,108);
    ctx.fill();
    ctx.fillStyle='#A9D9C4';
    ctx.beginPath();
    ctx.moveTo(65,119);
    ctx.bezierCurveTo(67,119,69,118,70,117);
    ctx.lineTo(67,112);
    ctx.bezierCurveTo(67,113,66,113,65,113);
    ctx.bezierCurveTo(64,113,64,112,63,111);
    ctx.lineTo(59,116);
    ctx.bezierCurveTo(61,117,62,119,65,119);
    ctx.lineTo(65,119);
    ctx.fill();
    ctx.fillStyle='#188CB8';
    ctx.beginPath();
    ctx.moveTo(64,97);
    ctx.bezierCurveTo(59,97,57,100,57,103);
    ctx.bezierCurveTo(58,106,61,110,66,110);
    ctx.bezierCurveTo(72,110,74,107,73,103);
    ctx.bezierCurveTo(73,101,68,97,64,97);
    ctx.fill();
    ctx.fillStyle='#000';
    ctx.beginPath();
    ctx.moveTo(62,108);
    ctx.bezierCurveTo(62,110,63,113,65,113);
    ctx.bezierCurveTo(67,113,67,111,68,109);
    ctx.bezierCurveTo(68,107,68,102,65,102);
    ctx.bezierCurveTo(62,102,62,102,62,108);
    ctx.lineTo(62,108);
    ctx.fill();
    ctx.fillStyle='#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(64,94);
    ctx.bezierCurveTo(60,94,57,97,58,100);
    ctx.bezierCurveTo(58,103,62,107,66,107);
    ctx.bezierCurveTo(72,107,73,104,73,100);
    ctx.bezierCurveTo(72,95,68,94,64,94);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(57,108);
    ctx.bezierCurveTo(57,111,58,118,65,119);
    ctx.bezierCurveTo(73,119,73,114,73,110);
    ctx.bezierCurveTo(75,94,75,94,67,94);
    ctx.bezierCurveTo(58,93,57,95,57,108);
    ctx.lineTo(57,108);
    ctx.stroke();

    ctx.restore();
 }
 function Whiskers() {
    // Spara kontextens tillstånd och översätt till cactopus' position
    ctx.save();
    ctx.translate(catctopus.x, catctopus.y);
    ctx.scale(scaleFactor, scaleFactor); // Skala för att matcha resten av kroppen om det behövs

    // Uppdatera morrhåren baserat sinusfunktion för att få en svängande rörelse
    whiskerSwingAngle += 0.2; // Ändra detta värde för att justera hastigheten
    const swingOffset = Math.sin(whiskerSwingAngle) * 10; // Justera värdet för hur mycket morrhåren ska svänga

    ctx.strokeStyle = '#000000';

    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(71,140);
    ctx.bezierCurveTo(74+swingOffset,136,25+swingOffset,126,31+swingOffset,127);
    ctx.stroke();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(46,153);
    ctx.bezierCurveTo(60+swingOffset,145,65+swingOffset,141,71+swingOffset,143);
    ctx.stroke();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(116,133);
    ctx.bezierCurveTo(116+swingOffset,133,156+swingOffset,102,186+swingOffset,106);
    ctx.stroke();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(119,140);
    ctx.bezierCurveTo(115+swingOffset,136,165+swingOffset,126,159+swingOffset,127);
    ctx.stroke();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(145,153);
    ctx.bezierCurveTo(130+swingOffset,144,126+swingOffset,141,120+swingOffset,143);
    ctx.stroke();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(74,133);
    ctx.bezierCurveTo(74+swingOffset,133,34+swingOffset,102,4+swingOffset,106);
    ctx.stroke();
    // Återställ kontextens tillstånd
    ctx.restore();
}
 function Cap(){

    ctx.save();
    ctx.translate(catctopus.x, catctopus.y);
    ctx.scale(scaleFactor, scaleFactor); // Skala för att matcha resten av kroppen om det behövs

    ctx.fillStyle='#18322C';
    ctx.beginPath();
    ctx.moveTo(38,71);
    ctx.bezierCurveTo(38,74,43,74,50,72);
    ctx.bezierCurveTo(57,71,88,67,97,66);
    ctx.bezierCurveTo(106,66,151,75,152,75);
    ctx.bezierCurveTo(154,74,157,75,157,70);
    ctx.bezierCurveTo(158,67,157,36,137,18);
    ctx.bezierCurveTo(128,10,116,5,99,5);
    ctx.bezierCurveTo(81,5,68,10,59,17);
    ctx.bezierCurveTo(40,31,38,54,37,65);
    ctx.bezierCurveTo(37,69,38,71,38,71);
    ctx.lineTo(38,71);
    ctx.fill(); 
    ctx.fillStyle='#23503B';
    ctx.beginPath();
    ctx.moveTo(40,75);
    ctx.bezierCurveTo(40,68,41,26,73,16);
    ctx.bezierCurveTo(81,14,83,16,81,18);
    ctx.bezierCurveTo(66,41,66,41,66,71);
    ctx.bezierCurveTo(66,76,40,75,40,75);
    ctx.lineTo(40,75);
    ctx.fill();
    ctx.fillStyle='#1F7153';
    ctx.beginPath();
    ctx.moveTo(154,75);
    ctx.bezierCurveTo(154,68,153,26,121,16);
    ctx.bezierCurveTo(113,13,111,15,113,18);
    ctx.bezierCurveTo(114,20,128,41,128,71);
    ctx.bezierCurveTo(128,76,154,75,154,75);
    ctx.lineTo(154,75);
    ctx.fill();
    ctx.fillStyle='#23503B';
    ctx.beginPath();
    ctx.moveTo(70,65);
    ctx.bezierCurveTo(70,65,65,72,74,70);
    ctx.bezierCurveTo(83,68,87,68,96,68);
    ctx.bezierCurveTo(104,68,121,71,124,71);
    ctx.bezierCurveTo(128,70,126,70,125,64);
    ctx.bezierCurveTo(125,57,118,30,110,24);
    ctx.bezierCurveTo(103,19,102,20,100,22);
    ctx.bezierCurveTo(98,24,99,20,94,20);
    ctx.bezierCurveTo(90,20,91,21,88,20);
    ctx.bezierCurveTo(84,19,83,19,82,22);
    ctx.bezierCurveTo(74,47,70,61,70,65);
    ctx.lineTo(70,65);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(38,71);
    ctx.bezierCurveTo(38,74,43,74,50,72);
    ctx.bezierCurveTo(88,67,88,67,97,66);
    ctx.bezierCurveTo(106,66,151,75,152,75);
    ctx.bezierCurveTo(154,74,157,75,158,70);
    ctx.bezierCurveTo(158,67,158,46,146,29);
    ctx.bezierCurveTo(138,16,124,5,99,5);
    ctx.bezierCurveTo(75,5,60,13,52,23);
    ctx.bezierCurveTo(40,37,38,56,37,65);
    ctx.bezierCurveTo(37,69,38,71,38,71);
    ctx.lineTo(38,71);
    ctx.stroke();
    ctx.fillStyle='#1F7153';
    ctx.beginPath();
    ctx.moveTo(155,72);
    ctx.bezierCurveTo(155,72,155,72,155,72);
    ctx.bezierCurveTo(154,71,152,69,149,68);
    ctx.bezierCurveTo(141,63,131,59,119,56);
    ctx.bezierCurveTo(112,54,104,53,97,52);
    ctx.bezierCurveTo(85,52,77,54,66,59);
    ctx.bezierCurveTo(61,62,56,65,49,68);
    ctx.bezierCurveTo(49,68,49,68,49,68);
    ctx.bezierCurveTo(49,68,49,68,48,69);
    ctx.bezierCurveTo(47,69,47,70,46,70);
    ctx.bezierCurveTo(44,71,42,72,41,72);
    ctx.bezierCurveTo(41,72,41,72,41,72);
    ctx.bezierCurveTo(40,73,39,72,38,72);
    ctx.bezierCurveTo(38,76,38,80,40,83);
    ctx.bezierCurveTo(40,83,43,92,58,86);
    ctx.bezierCurveTo(72,80,88,77,96,77);
    ctx.bezierCurveTo(128,82,128,82,135,83);
    ctx.bezierCurveTo(142,84,153,91,157,74);
    ctx.bezierCurveTo(157,73,157,73,157,72);
    ctx.lineTo(155,72);
    ctx.lineTo(155,72);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(155,72);
    ctx.bezierCurveTo(155,72,155,72,155,72);
    ctx.bezierCurveTo(154,71,152,69,149,68);
    ctx.bezierCurveTo(141,63,131,59,119,56);
    ctx.bezierCurveTo(112,54,104,53,97,52);
    ctx.bezierCurveTo(85,52,77,54,66,59);
    ctx.bezierCurveTo(61,62,56,65,49,68);
    ctx.bezierCurveTo(49,68,49,68,49,68);
    ctx.bezierCurveTo(49,68,49,68,48,69);
    ctx.bezierCurveTo(47,69,47,70,46,70);
    ctx.bezierCurveTo(44,71,42,72,41,72);
    ctx.bezierCurveTo(41,72,41,72,41,72);
    ctx.bezierCurveTo(40,73,39,72,38,72);
    ctx.bezierCurveTo(38,76,38,80,40,83);
    ctx.bezierCurveTo(40,83,43,92,58,86);
    ctx.bezierCurveTo(72,80,88,77,96,77);
    ctx.bezierCurveTo(128,82,128,82,135,83);
    ctx.bezierCurveTo(142,84,153,91,157,74);
    ctx.bezierCurveTo(157,73,157,73,157,72);
    ctx.lineTo(155,72);
    ctx.lineTo(155,72);
    ctx.stroke();
    ctx.fillStyle='#6FC5B4';
    ctx.beginPath();
    ctx.moveTo(139,76);
    ctx.bezierCurveTo(139,76,139,76,139,76);
    ctx.bezierCurveTo(139,76,140,76,140,76);
    ctx.bezierCurveTo(142,77,146,78,145,79);
    ctx.bezierCurveTo(144,81,141,79,131,79);
    ctx.bezierCurveTo(129,79,128,79,127,79);
    ctx.bezierCurveTo(121,78,117,75,114,73);
    ctx.bezierCurveTo(111,72,94,71,90,70);
    ctx.bezierCurveTo(103,69,119,72,131,74);
    ctx.bezierCurveTo(131,74,132,75,132,75);
    ctx.bezierCurveTo(133,75,135,75,137,76);
    ctx.bezierCurveTo(137,76,138,76,138,76);
    ctx.bezierCurveTo(138,76,138,76,138,76);
    ctx.bezierCurveTo(138,76,138,76,138,76);
    ctx.bezierCurveTo(139,76,139,76,139,76);
    ctx.lineTo(139,76);
    ctx.fill();
    ctx.fillStyle='#6FC5B4';
    ctx.beginPath();
    ctx.moveTo(129,61);
    ctx.bezierCurveTo(135,61,133,66,133,66);
    ctx.bezierCurveTo(132,67,134,72,129,71);
    ctx.bezierCurveTo(127,71,126,71,125,71);
    ctx.bezierCurveTo(121,70,119,68,116,68);
    ctx.bezierCurveTo(111,68,118,64,114,61);
    ctx.bezierCurveTo(111,57,109,57,116,57);
    ctx.bezierCurveTo(118,57,119,57,120,57);
    ctx.bezierCurveTo(123,58,124,60,129,61);
    ctx.lineTo(129,61);
    ctx.fill();
    ctx.fillStyle='#23503B';
    ctx.beginPath();
    ctx.moveTo(81,77);
    ctx.bezierCurveTo(74,78,73,77,60,83);
    ctx.bezierCurveTo(47,89,45,85,44,83);
    ctx.bezierCurveTo(44,83,43,81,47,81);
    ctx.bezierCurveTo(50,81,53,81,62,77);
    ctx.bezierCurveTo(72,74,92,76,92,76);
    ctx.bezierCurveTo(87,76,87,76,81,77);
    ctx.lineTo(81,77);
    ctx.fill();
    ctx.fillStyle='#23503B';
    ctx.beginPath();
    ctx.moveTo(48,71);
    ctx.bezierCurveTo(48,76,50,76,50,77);
    ctx.bezierCurveTo(50,79,48,79,47,78);
    ctx.bezierCurveTo(45,77,45,76,45,72);
    ctx.bezierCurveTo(46,71,47,71,48,70);
    ctx.bezierCurveTo(48,71,48,71,48,71);
    ctx.lineTo(48,71);
    ctx.fill();
    ctx.fillStyle='#23503B';
    ctx.beginPath();
    ctx.moveTo(61,67);
    ctx.bezierCurveTo(62,70,66,72,68,72);
    ctx.bezierCurveTo(70,71,53,78,49,75);
    ctx.bezierCurveTo(48,74,48,71,48,69);
    ctx.bezierCurveTo(54,65,60,62,65,60);
    ctx.bezierCurveTo(65,60,64,60,64,60);
    ctx.bezierCurveTo(64,61,61,64,61,67);
    ctx.lineTo(61,67);
    ctx.fill();
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(119,56);
    ctx.bezierCurveTo(111,54,104,53,97,52);
    ctx.bezierCurveTo(84,52,76,54,66,59);
    ctx.bezierCurveTo(61,62,55,65,49,68);
    ctx.bezierCurveTo(49,68,48,68,48,68);
    ctx.bezierCurveTo(48,68,48,68,48,69);
    ctx.bezierCurveTo(48,69,47,69,47,69);
    ctx.bezierCurveTo(47,70,47,71,47,71);
    ctx.bezierCurveTo(48,80,58,75,77,70);
    ctx.bezierCurveTo(79,69,82,69,84,68);
    ctx.bezierCurveTo(98,67,113,70,126,73);
    ctx.bezierCurveTo(126,73,126,73,127,73);
    ctx.bezierCurveTo(128,73,130,74,132,74);
    ctx.bezierCurveTo(132,74,132,74,133,74);
    ctx.bezierCurveTo(133,74,133,74,133,74);
    ctx.bezierCurveTo(133,74,133,74,133,74);
    ctx.bezierCurveTo(133,74,133,74,134,74);
    ctx.bezierCurveTo(134,74,134,74,134,75);
    ctx.bezierCurveTo(134,75,134,75,134,75);
    ctx.bezierCurveTo(145,77,147,73,147,68);
    ctx.bezierCurveTo(147,68,147,68,147,67);
    ctx.bezierCurveTo(140,63,130,59,119,56);
    ctx.lineTo(119,56);
    ctx.stroke();
    ctx.fillStyle='#192528';
    ctx.beginPath();
    ctx.moveTo(85,14);
    ctx.bezierCurveTo(85,14,81,11,86,13);
    ctx.bezierCurveTo(90,14,103,10,108,8);
    ctx.bezierCurveTo(114,6,115,12,113,13);
    ctx.bezierCurveTo(107,17,104,17,102,17);
    ctx.bezierCurveTo(99,17,85,14,85,14);
    ctx.lineTo(85,14);
    ctx.fill();
    ctx.fillStyle='#23503B';
    ctx.strokeStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(110,10);
    ctx.bezierCurveTo(110,12,104,13,96,13);
    ctx.bezierCurveTo(88,13,82,12,82,10);
    ctx.bezierCurveTo(82,7,88,2,96,2);
    ctx.bezierCurveTo(104,2,110,7,110,10);
    ctx.lineTo(110,10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#6FC5B4';
    ctx.beginPath();
    ctx.moveTo(98,7);
    ctx.bezierCurveTo(98,7,97,10,101,10);
    ctx.bezierCurveTo(106,9,105,9,105,7);
    ctx.bezierCurveTo(105,6,103,5,101,5);
    ctx.bezierCurveTo(99,5,98,5,98,7);
    ctx.lineTo(98,7);
    ctx.fill();
    ctx.fillStyle='#23503B';
    ctx.beginPath();
    ctx.moveTo(130,55);
    ctx.bezierCurveTo(130,55,128,60,141,51);
    ctx.bezierCurveTo(144,49,144,45,141,39);
    ctx.bezierCurveTo(135,24,131,23,116,16);
    ctx.bezierCurveTo(110,14,124,29,126,37);
    ctx.bezierCurveTo(128,46,130,55,130,55);
    ctx.lineTo(130,55);
    ctx.fill();
    ctx.fillStyle='#1F7153';
    ctx.beginPath();
    ctx.moveTo(106,39);
    ctx.bezierCurveTo(109,35,105,33,106,26);
    ctx.bezierCurveTo(107,20,115,36,115,40);
    ctx.bezierCurveTo(116,43,119,45,117,47);
    ctx.bezierCurveTo(116,49,112,52,105,51);
    ctx.bezierCurveTo(99,50,104,51,104,48);
    ctx.bezierCurveTo(105,45,104,43,106,39);
    ctx.lineTo(106,39);
    ctx.fill();
    ctx.fillStyle='#18322C';
    ctx.beginPath();
    ctx.moveTo(54,52);
    ctx.bezierCurveTo(50,49,57,41,56,34);
    ctx.bezierCurveTo(55,28,47,44,46,47);
    ctx.bezierCurveTo(45,51,41,65,43,67);
    ctx.bezierCurveTo(46,69,53,61,61,58);
    ctx.bezierCurveTo(61,58,64,58,63,56);
    ctx.bezierCurveTo(62,53,57,56,54,52);
    ctx.lineTo(54,52);
    ctx.fill();

    ctx.restore();
 }
 function drawPipe(){

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height - 50); // Justera placering
    ctx.fillStyle = '#000';

    ctx.fillStyle='#000';
    ctx.beginPath();
    ctx.moveTo(-93,-102);
    ctx.lineTo(-93,-102);
    ctx.bezierCurveTo(-95,-102,-98,-101,-99,-99);
    ctx.bezierCurveTo(-101,-98,-102,-95,-102,-92);
    ctx.bezierCurveTo(-102,-79,-102,-65,-102,-54);
    ctx.bezierCurveTo(-102,-51,-101,-48,-99,-47);
    ctx.bezierCurveTo(-98,-45,-95,-44,-92,-44);
    ctx.bezierCurveTo(-90,-44,-88,-44,-87,-44);
    ctx.bezierCurveTo(-87,-43,-87,-41,-87,-38);
    ctx.bezierCurveTo(-87,-38,-87,50,-87,94);
    ctx.lineTo(-87,94);
    ctx.bezierCurveTo(-87,96,-87,98,-85,100);
    ctx.bezierCurveTo(-84,101,-82,102,-80,102);
    ctx.bezierCurveTo(-80,102,-80,102,-80,102);
    ctx.bezierCurveTo(-66,102,39,102,59,102);
    ctx.bezierCurveTo(65,102,69,102,72,102);
    ctx.lineTo(81,102);
    ctx.bezierCurveTo(82,102,82,102,82,102);
    ctx.bezierCurveTo(83,102,83,102,83,102);
    ctx.lineTo(83,102);
    ctx.lineTo(83,102);
    ctx.bezierCurveTo(85,101,85,101,86,100);
    ctx.bezierCurveTo(87,98,87,96,87,95);
    ctx.bezierCurveTo(87,95,87,95,87,95);
    ctx.bezierCurveTo(87,50,87,-41,87,-41);
    ctx.bezierCurveTo(87,-43,87,-44,87,-44);
    ctx.bezierCurveTo(88,-44,88,-44,88,-44);
    ctx.lineTo(88,-44);
    ctx.lineTo(88,-44);
    ctx.bezierCurveTo(89,-44,89,-44,89,-44);
    ctx.bezierCurveTo(89,-44,89,-44,89,-44);
    ctx.bezierCurveTo(90,-44,90,-44,91,-44);
    ctx.bezierCurveTo(91,-44,92,-44,93,-44);
    ctx.bezierCurveTo(95,-44,98,-44,99,-46);
    ctx.bezierCurveTo(100,-47,101,-48,101,-51);
    ctx.lineTo(101,-51);
    ctx.bezierCurveTo(101,-52,101,-53,101,-55);
    ctx.bezierCurveTo(101,-58,101,-62,101,-67);
    ctx.bezierCurveTo(102,-77,102,-87,102,-93);
    ctx.bezierCurveTo(102,-98,98,-102,92,-102);
    ctx.bezierCurveTo(92,-102,-91,-102,-93,-102);
    ctx.lineTo(-93,-102);
    ctx.lineTo(-93,-102);
    ctx.fill();
    ctx.fillStyle='#262262';
    ctx.beginPath();
    ctx.moveTo(99,-93);
    ctx.bezierCurveTo(99,-97,96,-99,92,-99);
    ctx.bezierCurveTo(92,-99,-91,-99,-93,-99);
    ctx.bezierCurveTo(-97,-99,-99,-97,-99,-92);
    ctx.bezierCurveTo(-99,-79,-99,-67,-99,-54);
    ctx.bezierCurveTo(-99,-49,-97,-47,-92,-47);
    ctx.bezierCurveTo(-84,-47,-84,-47,-84,-38);
    ctx.bezierCurveTo(-84,-38,-84,51,-84,94);
    ctx.bezierCurveTo(-84,97,-84,99,-80,99);
    ctx.bezierCurveTo(-65,99,46,99,72,99);
    ctx.bezierCurveTo(75,99,78,99,81,99);
    ctx.lineTo(81,99);
    ctx.bezierCurveTo(81,99,81,99,81,99);
    ctx.bezierCurveTo(85,99,84,96,84,95);
    ctx.bezierCurveTo(84,50,84,-41,84,-41);
    ctx.bezierCurveTo(84,-48,87,-47,89,-47);
    ctx.bezierCurveTo(92,-47,98,-46,98,-51);
    ctx.bezierCurveTo(98,-51,98,-51,98,-51);
    ctx.bezierCurveTo(98,-51,99,-79,99,-93);
    ctx.lineTo(99,-93);
    ctx.fill();
    ctx.fillStyle='#1C75BC';
    ctx.beginPath();
    ctx.moveTo(99,-64);
    ctx.bezierCurveTo(99,-74,99,-83,99,-93);
    ctx.bezierCurveTo(99,-97,96,-99,92,-99);
    ctx.bezierCurveTo(91,-99,-52,-99,-52,-99);
    ctx.bezierCurveTo(-58,-99,-63,-99,-69,-99);
    ctx.bezierCurveTo(-68,-95,-64,-94,-61,-94);
    ctx.bezierCurveTo(-58,-95,-57,-93,-57,-90);
    ctx.bezierCurveTo(-58,-78,-54,-67,-53,-56);
    ctx.bezierCurveTo(-53,-52,-51,-51,-47,-51);
    ctx.bezierCurveTo(-47,-51,-47,-51,-46,-51);
    ctx.lineTo(98,-52);
    ctx.lineTo(99,-64);
    ctx.lineTo(99,-64);
    ctx.fill();
    ctx.fillStyle='#1C75BC';
    ctx.beginPath();
    ctx.moveTo(79,-14);
    ctx.bezierCurveTo(79,-18,79,-22,77,-25);
    ctx.bezierCurveTo(72,-35,54,-37,43,-39);
    ctx.bezierCurveTo(30,-40,30,-40,14,-38);
    ctx.bezierCurveTo(-14,-34,-14,-34,-28,-24);
    ctx.bezierCurveTo(-33,-21,-39,-14,-40,-8);
    ctx.bezierCurveTo(-41,-2,-40,4,-40,10);
    ctx.bezierCurveTo(-40,40,-38,69,-39,99);
    ctx.bezierCurveTo(-30,99,-20,99,-11,99);
    ctx.bezierCurveTo(16,99,43,99,69,99);
    ctx.bezierCurveTo(72,99,75,99,78,99);
    ctx.bezierCurveTo(79,97,79,96,79,94);
    ctx.bezierCurveTo(79,58,79,22,79,-14);
    ctx.lineTo(79,-14);
    ctx.fill();
    ctx.fillStyle='#27AAE1';
    ctx.beginPath();
    ctx.moveTo(32,-39);
    ctx.bezierCurveTo(39,-39,55,-37,60,-31);
    ctx.bezierCurveTo(66,-22,70,-13,70,-1);
    ctx.bezierCurveTo(69,29,70,60,70,90);
    ctx.bezierCurveTo(70,93,70,96,68,98);
    ctx.bezierCurveTo(41,98,15,98,-12,98);
    ctx.bezierCurveTo(-14,97,-14,94,-14,92);
    ctx.bezierCurveTo(-15,60,-15,28,-15,-4);
    ctx.bezierCurveTo(-15,-15,-10,-23,-4,-31);
    ctx.bezierCurveTo(4,-40,15,-38,32,-39);
    ctx.lineTo(32,-39);
    ctx.fill();
    ctx.fillStyle='#27AAE1';
    ctx.beginPath();
    ctx.moveTo(85,-97);
    ctx.bezierCurveTo(84,-99,82,-99,80,-99);
    ctx.bezierCurveTo(80,-99,78,-99,78,-99);
    ctx.lineTo(-26,-99);
    ctx.bezierCurveTo(-27,-99,-28,-99,-29,-98);
    ctx.bezierCurveTo(-31,-96,-30,-95,-28,-94);
    ctx.bezierCurveTo(-26,-93,-25,-93,-24,-93);
    ctx.bezierCurveTo(-18,-92,-17,-92,-17,-86);
    ctx.bezierCurveTo(-17,-77,-16,-68,-16,-59);
    ctx.bezierCurveTo(-16,-56,-16,-54,-13,-53);
    ctx.bezierCurveTo(-12,-53,47,-52,73,-52);
    ctx.bezierCurveTo(80,-52,80,-53,80,-60);
    ctx.bezierCurveTo(81,-69,80,-78,81,-87);
    ctx.bezierCurveTo(81,-89,80,-91,82,-93);
    ctx.bezierCurveTo(83,-94,86,-94,85,-97);
    ctx.lineTo(85,-97);
    ctx.fill();
       ctx.fillStyle='#000';
       ctx.beginPath();
       ctx.moveTo(-86,-47);
       ctx.lineTo(86,-47);
       ctx.lineTo(86,-44);
       ctx.lineTo(-86,-44);
       ctx.lineTo(-86,-47);
       ctx.fill();
       ctx.restore();
 }
 
// Lägg till ett event för att hantera klick
canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    // Rörets dimensioner och position
    const pipeWidth = 100; // Bredden på röret
    const pipeHeight = 200; // Höjden på röret
    const pipeOffsetX = pipePosition.x - pipeWidth / 2 - 5; // Justerat X-baserat på pipePosition
    const pipeOffsetY = pipePosition.y - pipeHeight + 30; // Justerat Y-baserat på pipePosition
    // Kontrollera om klicket är inom rörets område
    if (
        clickX >= pipeOffsetX &&
        clickX <= pipeOffsetX + pipeWidth &&
        clickY >= pipeOffsetY &&
        clickY <= pipeOffsetY + pipeHeight
    ) {
        clipCactopusInPipe();
    } else {
    }
});
// Render Catctopus inside the pipe clipping region
function clipCactopusInPipe() {
    // Spara den aktuella kontexten
    ctx.save();

    // Flytta kontexten till rörets position
    ctx.translate(pipePosition.x, pipePosition.y);

    // Justera klippområdet för röret
    const pipeWidth = 100; // Rörets bredd
    const pipeHeight = 150; // Rörets höjd
    const pipeOffsetX = -pipeWidth / 2 - 5;
    const pipeOffsetY = -pipeHeight + 30;

    // Skapa klippområdet
    ctx.beginPath();
    ctx.rect(pipeOffsetX, pipeOffsetY-300, pipeWidth, pipeHeight);
    ctx.clip();

    // Rita Cactopus inom klippområdet
    ctx.save();
    ctx.translate(pipeOffsetX + pipeWidth / 2, pipeOffsetY + pipeHeight - 75); // Anpassa till mitten av röret
    drawCatctopus(); // Funktion för att rita Cactopus
    ctx.restore();

    // Återställ klippområdet
    ctx.restore();
}
function renderCanvas() {
    // Rensa hela canvasen
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rita bakgrund
    ctx.fillStyle = '#87CEEB'; // Ljusblå bakgrund
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Rita röret
    drawPipe();

    // Rita Cactopus om det behövs
    if (!gameOver) {
        drawCatctopus();
    }
}
// Start button
document.getElementById('startButton').addEventListener('click', () => {
    if (!isGameStarted) {
        isGameStarted = true;
        liftCactopus(); // Börja med att lyfta Cactopus 
    }
});

// Animate Catctopus into the play area
function liftCactopus() {
    const liftInterval = setInterval(() => {
        if (catctopus.y > 150) { // Sluta animera vid önskad position
            catctopus.y -= 5; // Ändra y-koordinaten gradvis
        } else {
            clearInterval(liftInterval);
            isCactopusVisible = true; // Gör Cactopus synlig
            gameLoop(); // Starta spelet
        }
    }, 30); // Animationens hastighet
}

canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    bubbles.forEach((bubble, index) => {
        const distance = Math.sqrt((bubble.x - clickX) ** 2 + (bubble.y - clickY) ** 2);
        if (distance <= bubble.radius) {
            score += 10; // Öka poängen
            bubbles.splice(index, 1); // Ta bort träffad bubbla
        }
    });
});


function drawBubble(bubble) {
    // Skapa en gradient för bubblan
    const gradient = ctx.createRadialGradient(
        bubble.x, bubble.y, bubble.radius / 4, // Inre cirkel
        bubble.x, bubble.y, bubble.radius      // Yttre cirkel
    );

    // Dynamisk färg baserad på liv
    if (lives === 1) {
        gradient.addColorStop(0, 'rgba(255, 0, 0, 1)'); // Röd inre
        gradient.addColorStop(1, 'rgba(255, 100, 100, 0.5)'); // Ljusare röd
    } else if (lives === 5) {
        gradient.addColorStop(0, 'rgba(255, 165, 0, 1)'); // Orange
        gradient.addColorStop(1, 'rgba(255, 200, 100, 0.5)'); // Ljusare orange
    } else {
        gradient.addColorStop(0, 'rgba(0, 255, 255, 1)'); // Blå
        gradient.addColorStop(1, 'rgba(100, 200, 255, 0.5)'); // Ljusare blå
    }

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.stroke(); // Lägg till en tunn kant runt bubblan
}

function drawBubbles() {
    bubbles.forEach(bubble => {
        const hue = (bubble.y / canvas.height) * 360; // Färg baserat på höjd
        const gradient = ctx.createRadialGradient(
            bubble.x, bubble.y, 0,
            bubble.x, bubble.y, bubble.radius
        );
        gradient.addColorStop(0, `hsl(${hue}, 100%, 70%)`); // Inre färg
        gradient.addColorStop(1, `hsl(${hue + 60}, 100%, 50%)`); // Yttre färg

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fill();
    });
} 
  
function updateBubbles() {
    if (gameOver) return;
    bubbles.forEach((bubble, index) => {
        bubble.y -= bubble.speed; // Flytta bubblorna uppåt

        // Kontrollera kollision med catctopus
        if (isColliding(bubble)) {
            score += 20; // Öka poängen
            bubbles.splice(index, 1); // Ta bort fångad bubbla
        }

        // Ta bort bubblor som lämnar skärmen
        if (bubble.y + bubble.radius < 0) {
            bubbles.splice(index, 1); // Ta bort bubblan
            lives--; // Minska liv
            if (lives <= 0) {
                gameOver = true; // Avsluta spelet om inga liv kvar
            }
        }
    });

    // Skapa fler bubblor om det behövs
    if (bubbles.length < 10) {
        createBubble();
    }
}


function updateScaleFactor() {
    scaleFactor = 1.0 + score * 0.1; // Ökar storleken med poängen
}
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        catctopus.x -= 30; // Öka från 20 till 30 för snabbare rörelse
        if (catctopus.x < 0) catctopus.x = 0;
    } else if (event.key === 'ArrowRight') {
        catctopus.x += 30; // Öka från 20 till 30
        if (catctopus.x + catctopus.width > canvas.width) catctopus.x = canvas.width - catctopus.width;

    }
});

function isColliding(bubble) {
    const dx = bubble.x - catctopus.x;
    const dy = bubble.y - catctopus.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Kontrollera om avståndet är mindre än summan av radierna
    return distance < bubble.radius + catctopus.width / 2;
}

let objects = [
    { x: 100, y: 100, width: 50, height: 50, color: 'red' },
    { x: 200, y: 200, width: 50, height: 50, color: 'blue' }
];

function drawDiamond(ctx, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - size / 2); // Övre spets
    ctx.lineTo(x + size / 2, y); // Höger spets
    ctx.lineTo(x, y + size / 2); // Nedre spets
    ctx.lineTo(x - size / 2, y); // Vänster spets
    ctx.closePath();
    ctx.fill();
}

function drawObjects() {
    objects.forEach(obj => {
        drawDiamond(ctx, obj.x + obj.width / 2, obj.y + obj.height / 2, obj.width, obj.color);
    });
}

function updateObjects() {
    objects.forEach(obj => {
        obj.x += Math.random() * 4 - 2; // Slumpmässig rörelse
        obj.y += Math.random() * 4 - 2;

        // Håll objekten inom canvas
        obj.x = Math.max(0, Math.min(canvas.width - obj.width, obj.x));
        obj.y = Math.max(0, Math.min(canvas.height - obj.height, obj.y));
    });
}

canvas.addEventListener('mousedown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    objects.forEach(obj => {
        const centerX = obj.x + obj.width / 2;
        const centerY = obj.y + obj.height / 2;
        const size = obj.width;

        if (Math.abs(mouseX - centerX) + Math.abs(mouseY - centerY) <= size / 2) {
            obj.color = obj.color === 'green' ? 'red' : 'green'; // Ändra färg vid klick
        }
    });
});

    var zoom=400;

    function gameLoop(timestamp) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    
        // Kontrollera om gameOver är aktivt för att hantera klippning
        if (gameOver) {
            if (zoom > 0) zoom = zoom - 1;
            ctx.save();
            ctx.beginPath();
            ctx.rect(400 - zoom, 300 - zoom, zoom, zoom); // Klipp rektangeln
            ctx.clip();
        }
    
        // Rita bakgrunden EFTER att klippningen har aktiverats
        ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
    
        // Uppdatera och rita objekt
        updateObjects();
        drawObjects();
        drawPipe();
        drawCatctopus();
        Nose();
        Eyes();
        Whiskers();
        Cap();
        drawBubbles();
        updateBubbles();
        updateFeedback();
    
        // Återställ klippning
        if (gameOver) {
            ctx.restore();
        }
    
        if (scaleFactor > 0.5) {
            scaleFactor -= scaleDecreaseRate;
        }
    
        if (score >= 300) {
            gameOver = true;
            alert("Grattis! Du har vunnit!");
            return;
            
        } 
                 
    
        // Visa poäng och liv
        ctx.fillStyle = 'black';
        ctx.font = '20px Arial';
        ctx.fillText(`Poäng: ${score}`, 10, 20);
        ctx.fillText(`Liv: ${lives}`, 10, 40);
    
        if (gameOver) {
            // Initiera blinkanimationens starttid om inte redan gjort
            if (!blinkStartTime) blinkStartTime = timestamp;
    
            // Beräkna blink-progress 
            const elapsed = (timestamp - blinkStartTime) % blinkDuration;
            const progress = elapsed / blinkDuration;
    
            // Använd easing för att beräkna opaciteten
            const opacity = easeInOutQuad(progress);
    
            // Rita "Game Over"-texten med varierande opacitet
            ctx.fillStyle = `rgba(255, 0, 0, ${opacity})`;
            ctx.font = '40px Algerian';
            ctx.fillText('Game Over', canvas.width / 2 - 100, canvas.height / 2);
        }
    
        // Anropa loopen igen
        requestAnimationFrame(gameLoop); 
    }
          
// Starta spelet
setInterval(createBubble, 1000); // Skapa en bubbla varje sekund
gameLoop();
