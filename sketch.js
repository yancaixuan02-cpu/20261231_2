const GAME_WIDTH = 1200;
const GAME_HEIGHT = 675;
const GROUND_FAR_Y = 470;
const GROUND_NEAR_Y = 651;
const STREET_CENTER_X = GAME_WIDTH / 2;
const TRASH_SENSOR = { left: 950, right: 1195, top: 510, bottom: 665 };
const NPC_SENSOR = { left: 220, right: 380, top: 520, bottom: 635 };
const STAGE_SENSOR = { left: 500, right: 700, top: 455, bottom: 525 };
const RECYCLE_MODAL = { left: 42, top: 28, width: 1116, height: 619 };
const RHYTHM_KEYS = ["d", "f", "j", "k"];
const RHYTHM_NOTE_NAMES = ["Do", "Re", "Mi", "Sol"];
const RHYTHM_NOTE_FREQUENCIES = [523.25, 587.33, 659.25, 783.99];
const RHYTHM_MELODY = [
  0, 1, 2, 1, 0, 2, 3, 2,
  1, 2, 3, 2, 1, 0, 1, 2,
  3, 3, 2, 1, 2, 3, 2, 0,
  1, 2, 1, 0, 2, 3, 2, 0
];
const RHYTHM_COLORS = ["#ff5fa2", "#42d5ed", "#ffd15a", "#9d8aff"];
const RHYTHM_DURATION = 18.5;
const RHYTHM_HIT_LINE_Y = 490;
const RHYTHM_NOTE_SPEED = 250;
const FINALE_BANNER = { left: 56, top: 18, width: 1088, height: 74 };
const FINALE_RESTART_BUTTON = { left: 24, top: 602, width: 292, height: 52 };
const FINALE_TEXT_BUTTON = { left: 884, top: 602, width: 292, height: 52 };
const FINALE_COLORS = ["#ffd34e", "#ff4f9a", "#42e6ff", "#ba73ff", "#ff873b", "#9dff75"];
const MUSIC_TRACKS = {
  intro: {
    tempo: 72,
    chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]],
    melody: [69, null, 72, null, 76, 72, null, 67],
    voice: "sine",
    pad: 0.012,
    lead: 0.025
  },
  selection: {
    tempo: 106,
    chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]],
    melody: [72, 76, null, 79, 76, 74, 72, null],
    voice: "triangle",
    pad: 0.014,
    lead: 0.032
  },
  street: {
    tempo: 88,
    chords: [[55, 59, 62], [52, 55, 59], [48, 52, 55], [53, 57, 60]],
    melody: [74, null, 71, 69, null, 67, 71, null],
    voice: "sine",
    pad: 0.016,
    lead: 0.027
  },
  recycle: {
    tempo: 116,
    chords: [[60, 64, 67], [62, 65, 69], [55, 59, 62], [57, 60, 64]],
    melody: [76, 79, 76, null, 72, 74, 79, null],
    voice: "triangle",
    pad: 0.012,
    lead: 0.035
  },
  recycleSuccess: {
    tempo: 104,
    chords: [[60, 64, 67], [55, 60, 64], [57, 60, 64], [60, 64, 67]],
    melody: [79, 76, 72, null, 76, 79, 84, null],
    voice: "sine",
    pad: 0.017,
    lead: 0.04
  },
  pier2: {
    tempo: 82,
    chords: [[57, 60, 64], [53, 57, 60], [50, 53, 57], [55, 59, 62]],
    melody: [69, null, 72, 76, null, 74, 72, null],
    voice: "sine",
    pad: 0.019,
    lead: 0.024
  },
  pier2Success: {
    tempo: 98,
    chords: [[60, 64, 67], [57, 60, 64], [55, 60, 64], [60, 64, 67]],
    melody: [72, 76, 79, null, 84, 79, 76, null],
    voice: "triangle",
    pad: 0.016,
    lead: 0.038
  },
  locked: {
    tempo: 82,
    chords: [[55, 59, 62], [53, 57, 60], [55, 59, 62], [52, 55, 59]],
    melody: [71, null, 69, null, 67, null, 69, null],
    voice: "sine",
    pad: 0.012,
    lead: 0.018
  },
  rhythm: { silent: true },
  finale: {
    tempo: 104,
    chords: [[60, 64, 67], [55, 60, 64], [57, 60, 64], [60, 64, 67]],
    melody: [84, null, 79, 76, 79, 84, 88, null],
    voice: "sine",
    pad: 0.022,
    lead: 0.04
  }
};
const PIER2_QUESTIONS = [
  {
    question: "駁二藝術特區位於哪個城市？",
    answer: "高雄市",
    choices: ["台南市", "基隆市", "台中市"],
    praise: "答對了！駁二是高雄港邊的重要藝文據點！"
  },
  {
    question: "「駁二」名稱中的「二」最初指的是什麼？",
    answer: "高雄港第二號碼頭",
    choices: ["第二座美術館", "二號倉庫的樓層", "第二任港務局長"],
    praise: "答對了！「駁二」名稱源自高雄港第二號碼頭！"
  },
  {
    question: "駁二早期的建築主要是用來做什麼？",
    answer: "港口倉庫",
    choices: ["火車站", "軍營", "學校"],
    praise: "答對了！駁二保留了港口倉庫的歷史記憶！"
  },
  {
    question: "駁二倉庫群轉型後，主要成為哪一類空間？",
    answer: "藝文展覽與表演空間",
    choices: ["行政辦公中心", "大型購物百貨", "住宅社區"],
    praise: "答對了！老倉庫如今充滿展覽、表演與文創活動！"
  },
  {
    question: "駁二旁跨越港灣、可供行人通行的橋是？",
    answer: "大港橋",
    choices: ["西子灣大橋", "愛河橋", "中正橋"],
    praise: "答對了！大港橋是港邊醒目的步行橋地標！"
  }
];

const characters = [
  { name: "聽團少年", file: "角1.png" },
  { name: "嘻哈酷哥", file: "角2.png" },
  { name: "搖滾少女", file: "角3.png" },
  { name: "文青女孩", file: "角4.png" }
];

const selectionZones = [
  { left: 48, right: 301 },
  { left: 314, right: 588 },
  { left: 602, right: 876 },
  { left: 889, right: 1153 }
];

const recycleItems = [
  { name: "寶特瓶", emoji: "🧴", bin: 0 },
  { name: "鋁罐啤酒瓶", emoji: "🍺", bin: 1 },
  { name: "紙餐盒", emoji: "🥡", bin: 2 },
  { name: "玻璃飲料瓶", emoji: "🍾", bin: 3 },
  { name: "塑膠手搖杯", emoji: "🥤", bin: 0 },
  { name: "報紙／傳單", emoji: "📰", bin: 2 }
];

const recycleBins = [
  { name: "塑膠類", color: "#3785b8", icon: "♻" },
  { name: "鐵鋁罐", color: "#43a574", icon: "♻" },
  { name: "紙類", color: "#d4a638", icon: "▤" },
  { name: "玻璃類", color: "#bd5350", icon: "♻" }
];

let selectionImage;
let streetImage;
let selectedIndex = -1;
let playerX = GAME_WIDTH / 2;
let playerY = 610;
let facing = 1;
let walkTime = 0;
let isWalking = false;
let recycleModalOpen = false;
let recycleComplete = false;
let isTrashDone = false;
let recycledItems = recycleItems.map(() => false);
let draggingItemIndex = -1;
let recycleHint = "";
let recycleHintUntil = 0;
let recycleHintIsCorrect = false;
let binFeedback = recycleBins.map(() => 0);
let celebrationStartedAt = 0;
let celebrationParticles = [];
let trashCanArmed = true;
let historyModalOpen = false;
let historyComplete = false;
let isPier2Done = false;
let historyChallengeStarted = false;
let historyQuestions = [];
let historyQuestionIndex = 0;
let historySelectedOption = -1;
let historyWaitingUntil = 0;
let historyFeedback = "";
let historyFeedbackCorrect = false;
let historyFeedbackUntil = 0;
let historyCelebrationStartedAt = 0;
let historyCelebrationParticles = [];
let npcInteractionArmed = true;
let stageModalOpen = false;
let stageLockedModal = false;
let stageChallengeComplete = false;
let stageInteractionArmed = true;
let rhythmChallengeComplete = false;
let rhythmGameStarted = false;
let rhythmCountdownStartedAt = 0;
let rhythmStartedAt = 0;
let rhythmNotes = [];
let rhythmCombo = 0;
let rhythmScore = 0;
let rhythmHeat = 0;
let rhythmMessage = "";
let rhythmMessageUntil = 0;
let rhythmFireworks = [];
let rhythmLaneFlashUntil = RHYTHM_KEYS.map(() => 0);
let rhythmLastInputAt = RHYTHM_KEYS.map(() => 0);
let rhythmAudioContext;
let rhythmNoiseBuffer;
let musicMasterGain;
let musicTrackGain;
let musicEnabled = true;
let musicUnlocked = false;
let musicUnavailable = false;
let musicSchedulerTimer;
let musicScene = "";
let musicStep = 0;
let musicNextNoteTime = 0;
let lastAnswerSoundAt = 0;
let grandFinaleActive = false;
let finaleTextHidden = false;
let finaleRockets = [];
let finaleSparks = [];
let finaleLastLaunchAt = 0;
let finaleLastFrameAt = 0;
let fireworksCanvas;
let fireworksContext;
let introActive = true;
let introPhaseTimers = [];
const characterImages = [];
const characterBounds = [];

function preload() {
  selectionImage = loadImage("角色.jpg");
  streetImage = loadImage("背景.jpg");
  characters.forEach((character) => {
    characterImages.push(loadImage(character.file));
  });
}

function setup() {
  const frame = document.querySelector(".game-frame");
  const canvas = createCanvas(frame.clientWidth, frame.clientHeight);
  canvas.parent("game");
  fireworksCanvas = document.querySelector("#fireworks-layer");
  fireworksCanvas.width = GAME_WIDTH;
  fireworksCanvas.height = GAME_HEIGHT;
  fireworksContext = fireworksCanvas.getContext("2d");
  if (!fireworksContext) throw new Error("無法建立煙火動畫畫布");
  pixelDensity(1);
  characterImages.forEach((imageAsset) => {
    characterBounds.push(findOpaqueBounds(imageAsset));
  });
  imageMode(CORNER);
  textFont("sans-serif");
  setupMusicControl();
}

function draw() {
  const scaleX = width / GAME_WIDTH;
  const scaleY = height / GAME_HEIGHT;
  const pointerX = mouseX / scaleX;
  const pointerY = mouseY / scaleY;

  push();
  scale(scaleX, scaleY);
  if (selectedIndex < 0) {
    drawSelection(pointerX, pointerY);
  } else {
    if (!recycleModalOpen && !historyModalOpen && !stageModalOpen && !stageLockedModal) updatePlayer();
    if (!grandFinaleActive) {
      updateHistoryGame();
      updateRhythmGame();
      checkTrashCanCollision();
      checkNpcCollision();
      checkStageCollision();
    }
    drawGame();
  }
  pop();
  updateCursor(pointerX, pointerY);
  renderFinaleCanvas();
}

function drawSelection(pointerX, pointerY) {
  drawCover(selectionImage);
  const hovered = getHoveredCharacter(pointerX, pointerY);
  if (hovered < 0) return;

  const zone = selectionZones[hovered];
  drawingContext.save();
  drawingContext.shadowColor = "rgba(255, 218, 112, 0.95)";
  drawingContext.shadowBlur = 24;
  noFill();
  stroke(255, 224, 142, 235);
  strokeWeight(4);
  rect(zone.left + 5, 135, zone.right - zone.left - 10, 438, 22);
  drawingContext.restore();
  noStroke();
  fill(255, 218, 112, 24);
  rect(zone.left + 5, 135, zone.right - zone.left - 10, 438, 22);
}

function setupMapIntro() {
  const introScreen = document.querySelector("#intro-screen");
  if (!introScreen) throw new Error("找不到地圖空拍開場畫面");

  setMapIntroPhase(introScreen, "taiwan");
  introPhaseTimers = [
    window.setTimeout(() => setMapIntroPhase(introScreen, "kaohsiung"), 2000),
    window.setTimeout(() => setMapIntroPhase(introScreen, "pier2"), 4000),
    window.setTimeout(() => introScreen.classList.add("is-fading"), 5500)
  ];
  introScreen.addEventListener("animationend", (event) => {
    if (event.target !== introScreen || event.animationName !== "map-intro-fade") return;
    introPhaseTimers.forEach((timer) => window.clearTimeout(timer));
    introPhaseTimers = [];
    introScreen.hidden = true;
    introActive = false;
  });
}

function setMapIntroPhase(introScreen, phase) {
  ["taiwan", "kaohsiung", "pier2"].forEach((name) => {
    introScreen.classList.toggle(`phase-${name}`, name === phase);
    const caption = introScreen.querySelector(`.caption-${name}`);
    if (caption) caption.hidden = name !== phase;
  });
}

function drawGame() {
  drawStreetBackground();
  if (grandFinaleActive) {
    noStroke();
    fill(5, 9, 24, 50);
    rect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  } else {
    drawNpcMarker();
    if (!stageChallengeComplete) drawStageMarker();
  }
  drawPlayer();
  if (!grandFinaleActive) drawGameHud();
  if (recycleModalOpen) drawRecycleModal();
  if (historyModalOpen) drawHistoryModal();
  if (stageModalOpen) drawRhythmModal();
  if (stageLockedModal) drawStageLockedModal();
}

function drawStreetBackground() {
  const zoom = getStreetZoom();

  push();
  translate(GAME_WIDTH / 2, 425);
  scale(zoom);
  translate(-GAME_WIDTH / 2, -425);
  drawCover(streetImage);
  pop();
}

function getStreetZoom() {
  return map(playerY, GROUND_FAR_Y, GROUND_NEAR_Y, 1.24, 1, true);
}

function projectStreetPoint(x, y) {
  const zoom = getStreetZoom();
  return {
    x: GAME_WIDTH / 2 + (x - GAME_WIDTH / 2) * zoom,
    y: 425 + (y - 425) * zoom
  };
}

function drawNpcMarker() {
  const marker = projectStreetPoint(300, 490);
  const sensor = getNpcSensor();
  const centerX = (sensor.left + sensor.right) / 2;
  const centerY = (sensor.top + sensor.bottom) / 2;
  const nearby = Math.hypot(playerX - centerX, playerY - centerY) < 280;
  const pulse = 1 + Math.sin(millis() / 260) * 0.1;

  push();
  noFill();
  stroke(255, 222, 125, nearby ? 230 : 160);
  strokeWeight(3);
  ellipse(marker.x, marker.y + 48, 34 * pulse, 34 * pulse);
  noStroke();
  fill(255, 241, 200);
  ellipse(marker.x, marker.y + 48, 24, 24);
  textAlign(CENTER, CENTER);
  textSize(17);
  text("💬", marker.x, marker.y + 48);

  if (nearby) {
    fill(34, 30, 25, 225);
    rect(marker.x - 112, marker.y - 2, 224, 36, 12);
    fill(255, 242, 207);
    drawFittedText("💬 與文創達人對話", marker.x - 104, marker.y - 1, 208, 34, 17, 15);
  }
  pop();
}

function drawStageMarker() {
  const marker = projectStreetPoint(STREET_CENTER_X, 455);
  const sensor = getStageSensor();
  const nearby = Math.hypot(
    playerX - (sensor.left + sensor.right) / 2,
    playerY - (sensor.top + sensor.bottom) / 2
  ) < 190;
  const pulse = 1 + Math.sin(millis() / 220) * 0.1;

  push();
  noFill();
  stroke(255, 202, 105, nearby ? 230 : 140);
  strokeWeight(3);
  ellipse(marker.x, marker.y + 38, 118 * pulse, 30 * pulse);
  fill(255, 194, 92, nearby ? 46 : 24);
  noStroke();
  ellipse(marker.x, marker.y + 38, 102 * pulse, 24 * pulse);
  if (nearby) {
    fill(23, 24, 42, 225);
    rect(marker.x - 132, marker.y - 37, 264, 36, 12);
    fill(255, 231, 173);
    drawFittedText(
      isTrashDone && isPier2Done ? "🎸 進入主舞台演奏" : "🔒 主舞台待解鎖",
      marker.x - 124,
      marker.y - 36,
      248,
      34,
      18,
      15
    );
  }
  pop();
}

function drawStageLockedModal() {
  const missing = [];
  if (!isTrashDone) missing.push("垃圾分類");
  if (!isPier2Done) missing.push("駁二文創");

  noStroke();
  fill(8, 12, 20, 185);
  rect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  fill(250, 247, 235);
  stroke(255, 215, 132);
  strokeWeight(3);
  rect(188, 206, 824, 270, 24);
  noStroke();
  fill(91, 67, 38);
  drawFittedText("🎸 主舞台尚未開放！", 212, 231, 776, 54, 33, 28);
  fill(79, 69, 55);
  drawFittedText(`請先完成【${missing.join("】與【")}】任務`, 212, 294, 776, 44, 23, 19);
  drawFittedText("完成後再回來登台演奏喔！", 212, 339, 776, 36, 20, 17);
  drawButton(getStageLockedConfirmButton(), "知道了，先去完成任務", "#ad6541", "#ffffff");
}

function getStageLockedConfirmButton() {
  return { left: 414, top: 395, width: 372, height: 54 };
}

function drawCover(imageAsset) {
  const imageRatio = imageAsset.width / imageAsset.height;
  const canvasRatio = GAME_WIDTH / GAME_HEIGHT;
  let sourceX = 0;
  let sourceY = 0;
  let sourceWidth = imageAsset.width;
  let sourceHeight = imageAsset.height;

  if (imageRatio > canvasRatio) {
    sourceWidth = imageAsset.height * canvasRatio;
    sourceX = (imageAsset.width - sourceWidth) / 2;
  } else {
    sourceHeight = imageAsset.width / canvasRatio;
    sourceY = (imageAsset.height - sourceHeight) / 2;
  }

  image(imageAsset, 0, 0, GAME_WIDTH, GAME_HEIGHT, sourceX, sourceY, sourceWidth, sourceHeight);
}

function updatePlayer() {
  const horizontal = Number(keyIsDown(68) || keyIsDown(RIGHT_ARROW)) -
    Number(keyIsDown(65) || keyIsDown(LEFT_ARROW));
  const vertical = Number(keyIsDown(83) || keyIsDown(DOWN_ARROW)) -
    Number(keyIsDown(87) || keyIsDown(UP_ARROW));
  isWalking = horizontal !== 0 || vertical !== 0;
  const frameTime = min(deltaTime / 1000, 0.05);

  if (!isWalking) return;

  const directionLength = Math.hypot(horizontal, vertical);
  const speed = 250 * frameTime / directionLength;
  playerX += horizontal * speed;
  playerY += vertical * speed;
  constrainPlayerToGround();

  if (horizontal !== 0) facing = horizontal < 0 ? -1 : 1;
  walkTime += frameTime;
}

function constrainPlayerToGround() {
  playerY = constrain(playerY, GROUND_FAR_Y, GROUND_NEAR_Y);
  const characterWidth = getCharacterSize().width * getDepthScale();
  const groundHalfWidth = map(playerY, GROUND_FAR_Y, GROUND_NEAR_Y, 140, 570, true);
  playerX = constrain(
    playerX,
    STREET_CENTER_X - groundHalfWidth + characterWidth / 2,
    STREET_CENTER_X + groundHalfWidth - characterWidth / 2
  );
}

function getTrashSensor() {
  const zoom = getStreetZoom();
  const vanishingPointX = GAME_WIDTH / 2;
  const vanishingPointY = 425;
  return {
    left: vanishingPointX + (TRASH_SENSOR.left - vanishingPointX) * zoom,
    right: vanishingPointX + (TRASH_SENSOR.right - vanishingPointX) * zoom,
    top: vanishingPointY + (TRASH_SENSOR.top - vanishingPointY) * zoom,
    bottom: vanishingPointY + (TRASH_SENSOR.bottom - vanishingPointY) * zoom
  };
}

function checkTrashCanCollision() {
  if (recycleModalOpen || historyModalOpen || stageModalOpen || stageLockedModal || recycleComplete) return;

  const sensor = getTrashSensor();
  const playerHalfWidth = getCharacterSize().width * getDepthScale() * 0.35;
  const overlaps = playerX + playerHalfWidth >= sensor.left &&
    playerX - playerHalfWidth <= sensor.right &&
    playerY >= sensor.top && playerY <= sensor.bottom;

  if (!overlaps) {
    trashCanArmed = true;
    return;
  }
  if (!trashCanArmed) return;

  recycleModalOpen = true;
  trashCanArmed = false;
  isWalking = false;
  draggingItemIndex = -1;
}

function getNpcSensor() {
  const topLeft = projectStreetPoint(NPC_SENSOR.left, NPC_SENSOR.top);
  const bottomRight = projectStreetPoint(NPC_SENSOR.right, NPC_SENSOR.bottom);
  return {
    left: topLeft.x,
    right: bottomRight.x,
    top: topLeft.y,
    bottom: bottomRight.y
  };
}

function checkNpcCollision() {
  if (recycleModalOpen || historyModalOpen || stageModalOpen || stageLockedModal || historyComplete) return;

  const sensor = getNpcSensor();
  const playerHalfWidth = getCharacterSize().width * getDepthScale() * 0.35;
  const overlaps = playerX + playerHalfWidth >= sensor.left &&
    playerX - playerHalfWidth <= sensor.right &&
    playerY >= sensor.top && playerY <= sensor.bottom;

  if (!overlaps) {
    npcInteractionArmed = true;
    return;
  }
  if (!npcInteractionArmed) return;

  if (!historyChallengeStarted) resetHistoryChallenge();
  historyModalOpen = true;
  npcInteractionArmed = false;
  isWalking = false;
}

function getStageSensor() {
  const topLeft = projectStreetPoint(STAGE_SENSOR.left, STAGE_SENSOR.top);
  const bottomRight = projectStreetPoint(STAGE_SENSOR.right, STAGE_SENSOR.bottom);
  return {
    left: topLeft.x,
    right: bottomRight.x,
    top: topLeft.y,
    bottom: bottomRight.y
  };
}

function checkStageCollision() {
  if (recycleModalOpen || historyModalOpen || stageModalOpen || stageLockedModal || stageChallengeComplete) return;

  const sensor = getStageSensor();
  const playerHalfWidth = getCharacterSize().width * getDepthScale() * 0.35;
  const overlaps = playerX + playerHalfWidth >= sensor.left &&
    playerX - playerHalfWidth <= sensor.right &&
    playerY >= sensor.top && playerY <= sensor.bottom;

  if (!overlaps) {
    stageInteractionArmed = true;
    return;
  }
  if (!stageInteractionArmed) return;

  stageInteractionArmed = false;
  isWalking = false;
  if (isTrashDone && isPier2Done) {
    stageModalOpen = true;
    resetRhythmChallenge();
  } else {
    stageLockedModal = true;
  }
}

function closeStageLockedModal() {
  stageLockedModal = false;
  playerY += 95;
  constrainPlayerToGround();
}

function resetRhythmChallenge() {
  rhythmNotes = RHYTHM_MELODY.map((lane, index) => ({
    lane,
    hitAt: 1.8 + index * 0.52,
    judged: false,
    result: ""
  }));
  rhythmGameStarted = false;
  rhythmCountdownStartedAt = millis();
  rhythmStartedAt = 0;
  rhythmCombo = 0;
  rhythmScore = 0;
  rhythmHeat = 0;
  rhythmMessage = "";
  rhythmMessageUntil = 0;
  rhythmLaneFlashUntil = RHYTHM_KEYS.map(() => 0);
  rhythmLastInputAt = RHYTHM_KEYS.map(() => 0);
  rhythmChallengeComplete = false;
  stageChallengeComplete = false;
  rhythmFireworks = [];
}

function updateRhythmGame() {
  if (!stageModalOpen || rhythmChallengeComplete) return;

  if (!rhythmGameStarted) {
    if (millis() - rhythmCountdownStartedAt >= 3000) {
      rhythmGameStarted = true;
      rhythmStartedAt = millis();
      rhythmMessage = "演奏開始！";
      rhythmMessageUntil = millis() + 900;
    }
    return;
  }

  const elapsed = (millis() - rhythmStartedAt) / 1000;
  rhythmNotes.forEach((note) => {
    if (!note.judged && elapsed > note.hitAt + 0.26) {
      note.judged = true;
      recordRhythmMiss();
    }
  });

  if (rhythmHeat >= 100 || elapsed >= RHYTHM_DURATION) {
    finishRhythmChallenge();
  }
}

function handleRhythmInput(lane) {
  if (!stageModalOpen || !rhythmGameStarted || rhythmChallengeComplete) return;

  const now = millis();
  if (now - rhythmLastInputAt[lane] < 90) return;
  rhythmLastInputAt[lane] = now;
  rhythmLaneFlashUntil[lane] = now + 150;
  playRhythmSound(lane);

  const elapsed = (now - rhythmStartedAt) / 1000;
  const candidates = rhythmNotes
    .filter((note) => !note.judged && note.lane === lane)
    .map((note) => ({ note, offset: Math.abs(note.hitAt - elapsed) }))
    .sort((a, b) => a.offset - b.offset);
  const match = candidates[0];

  if (match && match.offset <= 0.26) {
    match.note.judged = true;
    rhythmCombo += 1;
    if (match.offset <= 0.11) {
      rhythmScore += 100;
      rhythmHeat = min(100, rhythmHeat + 3.2);
      rhythmMessage = "PERFECT!";
    } else {
      rhythmScore += 60;
      rhythmHeat = min(100, rhythmHeat + 2.4);
      rhythmMessage = "GREAT!";
    }
    rhythmMessageUntil = now + 720;
    return;
  }

  const nearbyNote = rhythmNotes
    .filter((note) => !note.judged)
    .map((note) => ({ note, offset: Math.abs(note.hitAt - elapsed) }))
    .sort((a, b) => a.offset - b.offset)[0];
  if (nearbyNote && nearbyNote.offset <= 0.26) nearbyNote.note.judged = true;
  recordRhythmMiss();
}

function recordRhythmMiss() {
  rhythmCombo = 0;
  rhythmHeat = max(0, rhythmHeat - 0.8);
  rhythmMessage = "MISS";
  rhythmMessageUntil = millis() + 680;
}

function finishRhythmChallenge() {
  rhythmChallengeComplete = true;
  stageChallengeComplete = true;
  const colors = RHYTHM_COLORS.concat(["#ffffff", "#ffcc66"]);
  rhythmFireworks = Array.from({ length: 96 }, (_, index) => {
    const burst = index % 3;
    const angle = random(TWO_PI);
    const speed = random(70, 230);
    return {
      x: 345 + burst * 255,
      y: random(210, 385),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: random(3, 8),
      color: random(colors)
    };
  });
  rhythmStartedAt = millis();
}

function playRhythmSound(lane) {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    rhythmMessage = "目前瀏覽器不支援 Web Audio 音效";
    rhythmMessageUntil = millis() + 1800;
    return;
  }

  if (!rhythmAudioContext) rhythmAudioContext = new AudioContextConstructor();
  if (rhythmAudioContext.state === "suspended") rhythmAudioContext.resume();

  const context = rhythmAudioContext;
  const time = context.currentTime;
  const oscillator = context.createOscillator();
  const overtone = context.createOscillator();
  const envelope = context.createGain();
  const overtoneEnvelope = context.createGain();
  const frequency = RHYTHM_NOTE_FREQUENCIES[lane];
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, time);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.985, time + 0.28);
  overtone.type = "sine";
  overtone.frequency.setValueAtTime(frequency * 2, time);
  envelope.gain.setValueAtTime(0.0001, time);
  envelope.gain.linearRampToValueAtTime(0.24, time + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.0001, time + 0.34);
  overtoneEnvelope.gain.setValueAtTime(0.0001, time);
  overtoneEnvelope.gain.linearRampToValueAtTime(0.055, time + 0.01);
  overtoneEnvelope.gain.exponentialRampToValueAtTime(0.0001, time + 0.19);
  oscillator.connect(envelope);
  overtone.connect(overtoneEnvelope);
  envelope.connect(context.destination);
  overtoneEnvelope.connect(context.destination);
  oscillator.start(time);
  overtone.start(time);
  oscillator.stop(time + 0.35);
  overtone.stop(time + 0.2);
}

function setupMusicControl() {
  const musicButton = document.querySelector("#music-toggle");
  if (!musicButton) throw new Error("找不到背景音樂控制按鈕");
  musicButton.addEventListener("click", toggleBackgroundMusic);
  refreshMusicControl();
  startBackgroundMusic();
}

function toggleBackgroundMusic() {
  if (musicUnavailable) return;
  if (musicEnabled && musicUnlocked) {
    musicEnabled = false;
    if (musicMasterGain && rhythmAudioContext) {
      musicMasterGain.gain.cancelScheduledValues(rhythmAudioContext.currentTime);
      musicMasterGain.gain.setTargetAtTime(0.0001, rhythmAudioContext.currentTime, 0.12);
    }
    stopMusicScheduler();
  } else {
    musicEnabled = true;
    startBackgroundMusic();
  }
  refreshMusicControl();
}

function startBackgroundMusic() {
  if (!musicEnabled) return;
  const context = getSharedAudioContext();
  if (!context) {
    musicUnavailable = true;
    refreshMusicControl();
    return;
  }
  if (context.state === "running") {
    activateBackgroundMusic(context);
    return;
  }

  const resumeRequest = context.resume();
  if (resumeRequest && typeof resumeRequest.then === "function") {
    resumeRequest
      .then(() => activateBackgroundMusic(context))
      .catch(() => {
        musicUnlocked = false;
        refreshMusicControl();
      });
  }
}

function getSharedAudioContext() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return null;
  if (!rhythmAudioContext) rhythmAudioContext = new AudioContextConstructor();
  if (!musicMasterGain) {
    musicMasterGain = rhythmAudioContext.createGain();
    musicMasterGain.gain.value = 0.0001;
    musicMasterGain.connect(rhythmAudioContext.destination);
  }
  return rhythmAudioContext;
}

function activateBackgroundMusic(context) {
  if (!musicEnabled || context.state !== "running") return;
  musicUnlocked = true;
  musicMasterGain.gain.cancelScheduledValues(context.currentTime);
  musicMasterGain.gain.setTargetAtTime(0.17, context.currentTime, 0.32);
  if (musicSchedulerTimer) return;
  musicScene = "";
  musicStep = 0;
  musicNextNoteTime = context.currentTime + 0.08;
  musicSchedulerTimer = window.setInterval(scheduleBackgroundMusic, 30);
  refreshMusicControl();
}

function stopMusicScheduler() {
  if (musicSchedulerTimer) window.clearInterval(musicSchedulerTimer);
  musicSchedulerTimer = undefined;
  musicScene = "";
  musicStep = 0;
  if (musicTrackGain && rhythmAudioContext) {
    musicTrackGain.gain.cancelScheduledValues(rhythmAudioContext.currentTime);
    musicTrackGain.gain.value = 0;
    musicTrackGain.disconnect();
    musicTrackGain = undefined;
  }
}

function refreshMusicControl() {
  const musicButton = document.querySelector("#music-toggle");
  if (!musicButton) return;
  const isPlaying = musicEnabled && musicUnlocked && !musicUnavailable;
  musicButton.textContent = musicUnavailable ? "×" : isPlaying ? "🔊" : musicEnabled ? "♫" : "🔇";
  musicButton.setAttribute("aria-pressed", String(isPlaying));
  const label = musicUnavailable
    ? "此瀏覽器不支援背景音樂"
    : isPlaying
      ? "關閉背景音樂"
      : musicEnabled
        ? "點擊啟用背景音樂"
        : "開啟背景音樂";
  musicButton.setAttribute("aria-label", label);
  musicButton.title = label;
  musicButton.disabled = musicUnavailable;
}

function getMusicScene() {
  if (introActive) return "intro";
  if (grandFinaleActive) return "finale";
  if (stageModalOpen) return "rhythm";
  if (recycleModalOpen) return recycleComplete ? "recycleSuccess" : "recycle";
  if (historyModalOpen) return historyComplete ? "pier2Success" : "pier2";
  if (stageLockedModal) return "locked";
  return selectedIndex < 0 ? "selection" : "street";
}

function scheduleBackgroundMusic() {
  const context = rhythmAudioContext;
  if (!musicEnabled || !musicUnlocked || !context || context.state !== "running") return;

  const nextScene = getMusicScene();
  if (nextScene !== musicScene) {
    switchMusicTrack(context, nextScene);
    musicScene = nextScene;
    musicStep = 0;
    musicNextNoteTime = context.currentTime + 0.06;
  }
  const track = MUSIC_TRACKS[musicScene];
  if (!track || track.silent) return;
  if (musicNextNoteTime < context.currentTime - 0.2) {
    musicNextNoteTime = context.currentTime + 0.04;
  }

  const stepDuration = 30 / track.tempo;
  while (musicNextNoteTime < context.currentTime + 0.16) {
    playMusicStep(context, track, musicStep, musicNextNoteTime);
    musicStep += 1;
    musicNextNoteTime += stepDuration;
  }
}

function switchMusicTrack(context, nextScene) {
  const now = context.currentTime;
  if (musicTrackGain) {
    musicTrackGain.gain.cancelScheduledValues(now);
    musicTrackGain.gain.value = 0;
    musicTrackGain.disconnect();
    musicTrackGain = undefined;
  }
  if (MUSIC_TRACKS[nextScene]?.silent) return;
  musicTrackGain = context.createGain();
  musicTrackGain.gain.value = 0;
  musicTrackGain.gain.setValueAtTime(0, now);
  musicTrackGain.gain.linearRampToValueAtTime(1, now + 0.08);
  musicTrackGain.connect(musicMasterGain);
}

function playMusicStep(context, track, step, when) {
  const beat = step % 8;
  const chord = track.chords[Math.floor(step / 8) % track.chords.length];
  if (beat === 0) playMusicChord(context, chord, when, track.pad);
  if (beat === 0 || beat === 4) playMusicBass(context, chord[0] - 12, when);

  const melodyNote = track.melody[beat];
  if (melodyNote !== null) playMusicTone(context, melodyNote, when, track.lead, track.voice, 0.38);

  if (track.drums) {
    if (beat === 0 || beat === 4) playMusicKick(context, when);
    if (beat === 2 || beat === 6) playMusicNoise(context, when, 1500, 0.055, 0.14);
    if (beat % 2 === 1) playMusicNoise(context, when, 6200, 0.018, 0.055);
  }
}

function playMusicChord(context, notes, when, volume) {
  notes.forEach((note, index) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(midiToFrequency(note), when);
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.linearRampToValueAtTime(volume / (index === 0 ? 1 : 1.3), when + 0.16);
    envelope.gain.setTargetAtTime(0.0001, when + 1.35, 0.45);
    oscillator.connect(envelope);
    envelope.connect(musicTrackGain);
    oscillator.start(when);
    oscillator.stop(when + 2.8);
  });
}

function playMusicBass(context, note, when) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(midiToFrequency(note), when);
  oscillator.frequency.exponentialRampToValueAtTime(midiToFrequency(note - 5), when + 0.24);
  envelope.gain.setValueAtTime(0.0001, when);
  envelope.gain.linearRampToValueAtTime(0.052, when + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + 0.48);
  oscillator.connect(envelope);
  envelope.connect(musicTrackGain);
  oscillator.start(when);
  oscillator.stop(when + 0.5);
}

function playMusicTone(context, note, when, volume, voice, duration) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = voice;
  oscillator.frequency.setValueAtTime(midiToFrequency(note), when);
  envelope.gain.setValueAtTime(0.0001, when);
  envelope.gain.linearRampToValueAtTime(volume, when + 0.018);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  oscillator.connect(envelope);
  envelope.connect(musicTrackGain);
  oscillator.start(when);
  oscillator.stop(when + duration + 0.03);
}

function playMusicKick(context, when) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(120, when);
  oscillator.frequency.exponentialRampToValueAtTime(44, when + 0.18);
  envelope.gain.setValueAtTime(0.15, when);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + 0.22);
  oscillator.connect(envelope);
  envelope.connect(musicTrackGain);
  oscillator.start(when);
  oscillator.stop(when + 0.24);
}

function playMusicNoise(context, when, cutoff, volume, duration) {
  if (!rhythmNoiseBuffer) {
    rhythmNoiseBuffer = context.createBuffer(1, context.sampleRate * 0.28, context.sampleRate);
    const samples = rhythmNoiseBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) {
      samples[index] = Math.random() * 2 - 1;
    }
  }
  const noise = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();
  noise.buffer = rhythmNoiseBuffer;
  filter.type = "highpass";
  filter.frequency.setValueAtTime(cutoff, when);
  envelope.gain.setValueAtTime(volume, when);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  noise.connect(filter);
  filter.connect(envelope);
  envelope.connect(musicTrackGain);
  noise.start(when);
  noise.stop(when + duration + 0.01);
}

function midiToFrequency(note) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

function playAnswerSound(isCorrect) {
  const now = millis();
  if (now - lastAnswerSoundAt < 120) return;
  lastAnswerSoundAt = now;

  const context = getSharedAudioContext();
  if (!context) return;
  if (context.state !== "running") {
    const resumeRequest = context.resume();
    if (resumeRequest && typeof resumeRequest.then === "function") {
      resumeRequest
        .then(() => playAnswerTones(context, isCorrect))
        .catch((error) => console.warn("無法播放答題回饋音效", error));
      return;
    }
    return;
  }
  playAnswerTones(context, isCorrect);
}

function playAnswerTones(context, isCorrect) {
  const notes = isCorrect
    ? [{ frequency: 660, delay: 0 }, { frequency: 784, delay: 0.075 }, { frequency: 988, delay: 0.15 }]
    : [{ frequency: 330, delay: 0 }, { frequency: 247, delay: 0.1 }];
  const volume = isCorrect ? 0.13 : 0.085;
  notes.forEach((note) => {
    const startAt = context.currentTime + note.delay;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = isCorrect ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(note.frequency, startAt);
    envelope.gain.setValueAtTime(0.0001, startAt);
    envelope.gain.linearRampToValueAtTime(volume, startAt + 0.018);
    envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + (isCorrect ? 0.28 : 0.22));
    oscillator.connect(envelope);
    envelope.connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + (isCorrect ? 0.3 : 0.24));
  });
}

function closeRhythmModal() {
  stageModalOpen = false;
  playerY += 80;
  constrainPlayerToGround();
}

function beginGrandFinale() {
  stageModalOpen = false;
  stageChallengeComplete = true;
  grandFinaleActive = true;
  finaleTextHidden = false;
  finaleRockets = [];
  finaleSparks = [];
  finaleLastLaunchAt = millis() - 700;
  finaleLastFrameAt = millis();
}

function restartGameFromBeginning() {
  grandFinaleActive = false;
  finaleTextHidden = false;
  finaleRockets = [];
  finaleSparks = [];
  selectedIndex = -1;
  playerX = STREET_CENTER_X;
  playerY = 610;
  facing = 1;
  walkTime = 0;
  isWalking = false;

  recycleModalOpen = false;
  recycleComplete = false;
  isTrashDone = false;
  recycledItems = recycleItems.map(() => false);
  draggingItemIndex = -1;
  recycleHint = "";
  recycleHintUntil = 0;
  recycleHintIsCorrect = false;
  binFeedback = recycleBins.map(() => 0);
  celebrationParticles = [];
  trashCanArmed = true;

  historyModalOpen = false;
  historyComplete = false;
  isPier2Done = false;
  historyChallengeStarted = false;
  historyQuestions = [];
  historyQuestionIndex = 0;
  historySelectedOption = -1;
  historyWaitingUntil = 0;
  historyFeedback = "";
  historyFeedbackCorrect = false;
  historyFeedbackUntil = 0;
  historyCelebrationStartedAt = 0;
  historyCelebrationParticles = [];
  npcInteractionArmed = true;

  stageModalOpen = false;
  stageLockedModal = false;
  stageChallengeComplete = false;
  stageInteractionArmed = true;
  rhythmChallengeComplete = false;
  rhythmGameStarted = false;
  rhythmCountdownStartedAt = 0;
  rhythmStartedAt = 0;
  rhythmNotes = [];
  rhythmCombo = 0;
  rhythmScore = 0;
  rhythmHeat = 0;
  rhythmMessage = "";
  rhythmMessageUntil = 0;
  rhythmFireworks = [];
  rhythmLaneFlashUntil = RHYTHM_KEYS.map(() => 0);
  rhythmLastInputAt = RHYTHM_KEYS.map(() => 0);
}

function handleFinalePointer(pointerX, pointerY) {
  if (pointInRect(pointerX, pointerY, FINALE_RESTART_BUTTON)) {
    restartGameFromBeginning();
  } else if (pointInRect(pointerX, pointerY, FINALE_TEXT_BUTTON)) {
    finaleTextHidden = !finaleTextHidden;
  }
}

function renderFinaleCanvas() {
  if (!fireworksContext) return;
  const context = fireworksContext;
  context.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  if (!grandFinaleActive) return;

  const now = millis();
  const elapsed = constrain((now - finaleLastFrameAt) / 1000, 0, 0.05);
  finaleLastFrameAt = now;
  if (now - finaleLastLaunchAt >= 620) {
    launchFinaleRocket();
    finaleLastLaunchAt = now;
  }

  updateFinaleRockets(elapsed);
  updateFinaleSparks(elapsed);
  if (!finaleTextHidden) drawFinaleBanner(context);
  drawFinaleCanvasButton(context, FINALE_RESTART_BUTTON, "🔄 重新開始全新遊戲", "#4b395e");
  drawFinaleCanvasButton(
    context,
    FINALE_TEXT_BUTTON,
    finaleTextHidden ? "顯示慶祝文字" : "隱藏文字・純賞煙火",
    "#3b4a65"
  );
}

function launchFinaleRocket() {
  const x = 90 + Math.random() * (GAME_WIDTH - 180);
  finaleRockets.push({
    x,
    y: GAME_HEIGHT + 10,
    vx: (Math.random() - 0.5) * 55,
    vy: -(470 + Math.random() * 130),
    targetY: 72 + Math.random() * 235,
    color: FINALE_COLORS[Math.floor(Math.random() * FINALE_COLORS.length)],
    trail: []
  });
}

function updateFinaleRockets(deltaSeconds) {
  const context = fireworksContext;
  const stillFlying = [];
  finaleRockets.forEach((rocket) => {
    rocket.trail.push({ x: rocket.x, y: rocket.y });
    if (rocket.trail.length > 8) rocket.trail.shift();
    rocket.x += rocket.vx * deltaSeconds;
    rocket.y += rocket.vy * deltaSeconds;
    rocket.vy += 90 * deltaSeconds;

    if (rocket.y <= rocket.targetY || rocket.vy >= -25) {
      burstFinaleRocket(rocket);
      return;
    }

    context.save();
    context.globalCompositeOperation = "lighter";
    context.shadowColor = rocket.color;
    context.shadowBlur = 14;
    context.strokeStyle = rocket.color;
    context.lineWidth = 3;
    context.beginPath();
    rocket.trail.forEach((point, index) => {
      if (index === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    });
    context.lineTo(rocket.x, rocket.y);
    context.stroke();
    context.fillStyle = "#fff8d5";
    context.beginPath();
    context.arc(rocket.x, rocket.y, 3.5, 0, Math.PI * 2);
    context.fill();
    context.restore();
    stillFlying.push(rocket);
  });
  finaleRockets = stillFlying;
}

function burstFinaleRocket(rocket) {
  playFireworkExplosionSound();
  const count = 92;
  for (let index = 0; index < count; index += 1) {
    const angle = Math.PI * 2 * index / count + (Math.random() - 0.5) * 0.11;
    const speed = 80 + Math.random() * 245;
    const life = 1.15 + Math.random() * 1.3;
    finaleSparks.push({
      x: rocket.x,
      y: rocket.y,
      previousX: rocket.x,
      previousY: rocket.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 80 + Math.random() * 85,
      life,
      maxLife: life,
      size: 2 + Math.random() * 3.5,
      color: Math.random() < 0.72
        ? rocket.color
        : FINALE_COLORS[Math.floor(Math.random() * FINALE_COLORS.length)]
    });
  }
}

function playFireworkExplosionSound() {
  const context = getSharedAudioContext();
  if (!context) return;
  if (context.state !== "running") {
    const resumeRequest = context.resume();
    if (resumeRequest && typeof resumeRequest.then === "function") {
      resumeRequest
        .then(() => scheduleFireworkExplosionSound(context))
        .catch((error) => console.warn("無法播放煙火音效", error));
    }
    return;
  }
  scheduleFireworkExplosionSound(context);
}

function scheduleFireworkExplosionSound(context) {
  const when = context.currentTime;
  const boom = context.createOscillator();
  const boomEnvelope = context.createGain();
  boom.type = "sine";
  boom.frequency.setValueAtTime(105, when);
  boom.frequency.exponentialRampToValueAtTime(38, when + 0.42);
  boomEnvelope.gain.setValueAtTime(0.0001, when);
  boomEnvelope.gain.linearRampToValueAtTime(0.2, when + 0.012);
  boomEnvelope.gain.exponentialRampToValueAtTime(0.0001, when + 0.52);
  boom.connect(boomEnvelope);
  boomEnvelope.connect(context.destination);
  boom.start(when);
  boom.stop(when + 0.54);

  if (!rhythmNoiseBuffer) {
    rhythmNoiseBuffer = context.createBuffer(1, context.sampleRate * 0.28, context.sampleRate);
    const samples = rhythmNoiseBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) {
      samples[index] = Math.random() * 2 - 1;
    }
  }
  const crackle = context.createBufferSource();
  const crackleFilter = context.createBiquadFilter();
  const crackleEnvelope = context.createGain();
  crackle.buffer = rhythmNoiseBuffer;
  crackleFilter.type = "highpass";
  crackleFilter.frequency.setValueAtTime(700, when);
  crackleEnvelope.gain.setValueAtTime(0.0001, when);
  crackleEnvelope.gain.linearRampToValueAtTime(0.11, when + 0.015);
  crackleEnvelope.gain.exponentialRampToValueAtTime(0.0001, when + 0.28);
  crackle.connect(crackleFilter);
  crackleFilter.connect(crackleEnvelope);
  crackleEnvelope.connect(context.destination);
  crackle.start(when);
  crackle.stop(when + 0.29);

  const shimmer = context.createOscillator();
  const shimmerEnvelope = context.createGain();
  shimmer.type = "sine";
  shimmer.frequency.setValueAtTime(1320 + Math.random() * 500, when + 0.035);
  shimmer.frequency.exponentialRampToValueAtTime(640, when + 0.42);
  shimmerEnvelope.gain.setValueAtTime(0.0001, when + 0.035);
  shimmerEnvelope.gain.linearRampToValueAtTime(0.035, when + 0.07);
  shimmerEnvelope.gain.exponentialRampToValueAtTime(0.0001, when + 0.44);
  shimmer.connect(shimmerEnvelope);
  shimmerEnvelope.connect(context.destination);
  shimmer.start(when + 0.035);
  shimmer.stop(when + 0.46);
}

function updateFinaleSparks(deltaSeconds) {
  const context = fireworksContext;
  const stillAlive = [];
  context.save();
  context.globalCompositeOperation = "lighter";
  finaleSparks.forEach((spark) => {
    spark.previousX = spark.x;
    spark.previousY = spark.y;
    spark.x += spark.vx * deltaSeconds;
    spark.y += spark.vy * deltaSeconds;
    spark.vy += spark.gravity * deltaSeconds;
    spark.vx *= 1 - deltaSeconds * 0.2;
    spark.life -= deltaSeconds;

    if (spark.life <= 0) return;
    const alpha = spark.life / spark.maxLife;
    context.globalAlpha = alpha;
    context.shadowColor = spark.color;
    context.shadowBlur = 12 * alpha;
    context.strokeStyle = spark.color;
    context.lineWidth = spark.size * alpha;
    context.beginPath();
    context.moveTo(spark.previousX, spark.previousY);
    context.lineTo(spark.x, spark.y);
    context.stroke();
    context.fillStyle = "#fff9e8";
    context.beginPath();
    context.arc(spark.x, spark.y, Math.max(0.8, spark.size * alpha * 0.55), 0, Math.PI * 2);
    context.fill();
    if (Math.random() < 0.18) {
      context.globalAlpha = alpha * 0.7;
      context.beginPath();
      context.arc(spark.x, spark.y, spark.size * (1.3 + Math.random()), 0, Math.PI * 2);
      context.fill();
    }
    stillAlive.push(spark);
  });
  context.restore();
  finaleSparks = stillAlive;
}

function drawFinaleBanner(context) {
  const banner = FINALE_BANNER;
  context.save();
  context.shadowColor = "rgba(255, 207, 100, 0.9)";
  context.shadowBlur = 22;
  context.fillStyle = "rgba(14, 18, 38, 0.72)";
  context.strokeStyle = "rgba(255, 220, 137, 0.9)";
  context.lineWidth = 2;
  roundRectPath(context, banner.left, banner.top, banner.width, banner.height, 18);
  context.fill();
  context.stroke();
  context.shadowBlur = 0;
  context.fillStyle = "#fff2c2";
  context.font = "bold 26px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(
    "🎆 恭喜全破關！大港音樂祭完美落幕！你是超級音樂祭達人！ 🎆",
    GAME_WIDTH / 2,
    banner.top + banner.height / 2,
    banner.width - 26
  );
  context.restore();
}

function drawFinaleCanvasButton(context, button, label, color) {
  context.save();
  context.shadowColor = "rgba(0, 0, 0, 0.4)";
  context.shadowBlur = 12;
  context.fillStyle = "rgba(20, 25, 45, 0.84)";
  context.strokeStyle = "rgba(255, 255, 255, 0.68)";
  context.lineWidth = 1.5;
  roundRectPath(context, button.left, button.top, button.width, button.height, 14);
  context.fill();
  context.stroke();
  context.shadowBlur = 0;
  context.fillStyle = color;
  context.font = "bold 18px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, button.left + button.width / 2, button.top + button.height / 2, button.width - 18);
  context.restore();
}

function roundRectPath(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function resetHistoryChallenge() {
  historyQuestions = PIER2_QUESTIONS.map((question) => {
    const options = [question.answer, ...question.choices];
    for (let index = options.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [options[index], options[swapIndex]] = [options[swapIndex], options[index]];
    }
    return { ...question, options, correctIndex: options.indexOf(question.answer) };
  });
  historyChallengeStarted = true;
  historyQuestionIndex = 0;
  historySelectedOption = -1;
  historyWaitingUntil = 0;
  historyFeedback = "準備好回答 5 題駁二小百科了嗎？";
  historyFeedbackCorrect = false;
  historyFeedbackUntil = 0;
  historyComplete = false;
  historyCelebrationParticles = [];
}

function updateHistoryGame() {
  if (!historyModalOpen || historyWaitingUntil === 0 || millis() < historyWaitingUntil) return;

  historyWaitingUntil = 0;
  if (historyFeedbackCorrect) {
    historyQuestionIndex += 1;
    historySelectedOption = -1;
    historyFeedbackCorrect = false;
    if (historyQuestionIndex >= historyQuestions.length) {
      startHistoryCelebration();
      return;
    }
    historyFeedback = `答對了！繼續挑戰第 ${historyQuestionIndex + 1} 題。`;
  } else {
    historySelectedOption = -1;
    historyFeedback = "沒關係，再試一次！選出你認為正確的答案。";
  }
  historyFeedbackCorrect = false;
  historyFeedbackUntil = 0;
}

function closeHistoryModal() {
  historyModalOpen = false;
  historySelectedOption = -1;
  historyWaitingUntil = 0;
  historyFeedbackUntil = 0;
  playerX += 180;
  constrainPlayerToGround();
}

function startHistoryCelebration() {
  historyComplete = true;
  isPier2Done = true;
  historyCelebrationStartedAt = millis();
  const colors = ["#f5c451", "#5cae80", "#58a4d3", "#e47765", "#b58bd1"];
  historyCelebrationParticles = Array.from({ length: 64 }, () => ({
    x: random(GAME_WIDTH),
    y: random(GAME_HEIGHT),
    speed: random(35, 115),
    phase: random(TWO_PI),
    spin: random(-3, 3),
    size: random(5, 12),
    color: random(colors)
  }));
}

function drawPlayer() {
  const size = getCharacterSize();
  const depthScale = getDepthScale();
  const walkWobble = isWalking ? Math.sin(walkTime * 14) * 3 * depthScale : 0;
  const finaleBounce = grandFinaleActive ? Math.abs(Math.sin(millis() / 190)) * 10 : 0;
  const bounds = characterBounds[selectedIndex];
  const imageAsset = characterImages[selectedIndex];

  push();
  translate(playerX, playerY + walkWobble - finaleBounce);
  scale(facing * depthScale, depthScale);
  image(
    imageAsset,
    -size.width / 2,
    -size.height,
    size.width,
    size.height,
    bounds.left,
    bounds.top,
    bounds.width,
    bounds.height
  );
  pop();
}

function getCharacterSize() {
  const bounds = characterBounds[selectedIndex];
  const height = 205;
  return { height, width: height * bounds.width / bounds.height };
}

function getDepthScale() {
  return map(playerY, GROUND_FAR_Y, GROUND_NEAR_Y, 0.48, 1.08, true);
}

function findOpaqueBounds(imageAsset) {
  imageAsset.loadPixels();
  const pixelWidth = imageAsset.width;
  const pixelHeight = imageAsset.height;
  const stride = imageAsset.pixels.length / (pixelWidth * pixelHeight);
  let left = pixelWidth;
  let top = pixelHeight;
  let right = -1;
  let bottom = -1;

  for (let y = 0; y < pixelHeight; y += 1) {
    for (let x = 0; x < pixelWidth; x += 1) {
      const alphaIndex = (y * pixelWidth + x) * stride + 3;
      if (imageAsset.pixels[alphaIndex] > 8) {
        left = min(left, x);
        top = min(top, y);
        right = max(right, x);
        bottom = max(bottom, y);
      }
    }
  }

  if (right < left || bottom < top) {
    throw new Error("角色 PNG 沒有可見內容");
  }
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

function drawGameHud() {
  noStroke();
  fill(20, 19, 28, 205);
  rect(24, 22, 355, 88, 14);
  fill(255, 228, 166);
  drawFittedText(characters[selectedIndex].name, 44, 31, 315, 34, 27, 22, LEFT);
  fill(255, 255, 255, 225);
  drawFittedText("WASD／方向鍵移動", 44, 67, 315, 28, 18, 16, LEFT);

  const stageUnlocked = isTrashDone && isPier2Done;
  fill(20, 19, 28, 205);
  rect(398, 22, 540, 88, 14);
  fill(255, 228, 166);
  drawFittedText("任務進度", 418, 26, 500, 25, 18, 16, LEFT);
  fill(255, 255, 255, 230);
  drawFittedText(
    `♻ 垃圾分類 ${isTrashDone ? "✅" : "未完成"}　🏛 駁二文創 ${isPier2Done ? "✅" : "未完成"}`,
    418,
    49,
    500,
    24,
    15,
    13,
    LEFT
  );
  fill(stageUnlocked ? "#a8f0b5" : "#ffd98a");
  drawFittedText(`🎸 主舞台 ${stageUnlocked ? "🔓已解鎖" : "🔒未解鎖"}`, 418, 74, 500, 25, 16, 14, LEFT);

  const button = getReselectButton();
  fill(20, 19, 28, 220);
  stroke(255, 228, 166, 190);
  strokeWeight(1.5);
  rect(button.left, button.top, button.width, button.height, 12);
  noStroke();
  fill(255, 245, 220);
  drawFittedText("重新選擇角色", button.left + 8, button.top + 6, button.width - 16, button.height - 12, 19, 16);
}

function drawHistoryModal() {
  noStroke();
  fill(8, 12, 20, 190);
  rect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  fill(250, 247, 235);
  stroke(255, 226, 164);
  strokeWeight(3);
  rect(RECYCLE_MODAL.left, RECYCLE_MODAL.top, RECYCLE_MODAL.width, RECYCLE_MODAL.height, 24);
  noStroke();

  fill(64, 51, 37);
  drawFittedText(historyComplete ? "駁二文創挑戰完成！" : "駁二歷史與文創選擇題", 72, 43, 850, 40, 30, 25, LEFT);
  fill(109, 96, 79);
  drawFittedText("完成 5 題、每題 4 個選項的駁二知識挑戰。", 74, 78, 875, 26, 17, 15, LEFT);
  drawButton(getRecycleCloseButton(), "✕ 返回街道", "#594b3d", "#fff9ec");

  if (historyComplete) {
    drawHistorySuccess();
    return;
  }

  fill(255, 252, 240);
  stroke(226, 210, 176);
  strokeWeight(1.5);
  rect(72, 101, 1056, 58, 15);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(31);
  text("💬", 101, 130);
  fill(83, 69, 51);
  drawFittedText(
    "文創達人：歡迎來到駁二！回答 5 題，看看你對港邊歷史與文創了解多少。",
    130,
    107,
    970,
    46,
    18,
    16,
    LEFT
  );

  fill(78, 70, 58);
  drawFittedText(
    `第 ${Math.min(historyQuestionIndex + 1, PIER2_QUESTIONS.length)}/${PIER2_QUESTIONS.length} 題`,
    952,
    166,
    168,
    28,
    19,
    16,
    RIGHT
  );

  const question = historyQuestions[historyQuestionIndex];
  if (!question) return;
  fill("#fff8e3");
  stroke("#e2c071");
  strokeWeight(1.5);
  rect(72, 170, 1056, 66, 15);
  noStroke();
  fill("#5b4326");
  textAlign(CENTER, CENTER);
  textSize(25);
  text(question.question, 72, 170, 1056, 66);

  question.options.forEach((option, index) => {
    drawHistoryOption(option, index, question);
  });

  const feedbackActive = millis() < historyFeedbackUntil;
  const feedbackBackground = !feedbackActive
    ? "#fff8e3"
    : historyFeedbackCorrect ? "#e4f7d8" : "#ffe2df";
  const feedbackBorder = !feedbackActive
    ? "#e2c071"
    : historyFeedbackCorrect ? "#72aa65" : "#d77b72";
  const feedbackTextColor = !feedbackActive
    ? "#5b4326"
    : historyFeedbackCorrect ? "#356b3b" : "#8a403b";
  fill(feedbackBackground);
  stroke(feedbackBorder);
  strokeWeight(1.5);
  rect(72, 455, 1056, 86, 16);
  noStroke();
  fill(feedbackTextColor);
  const feedbackPrefix = !feedbackActive ? "" : historyFeedbackCorrect ? "✅ " : "💡 ";
  drawFittedText(`${feedbackPrefix}${historyFeedback}`, 88, 463, 1024, 70, 21, 17);
}

function drawHistoryOption(option, index, question) {
  const optionRect = getHistoryOptionRect(index);
  const hasSelection = historySelectedOption >= 0;
  const isCorrectOption = hasSelection && index === question.correctIndex;
  const isWrongSelection = hasSelection && index === historySelectedOption && !historyFeedbackCorrect;
  const background = isWrongSelection
    ? "#ffe2df"
    : isCorrectOption
      ? "#e4f7d8"
      : "#fffdf7";
  const border = isWrongSelection
    ? "#d77b72"
    : isCorrectOption
      ? "#72aa65"
      : "#d4b273";

  drawingContext.save();
  drawingContext.shadowColor = isCorrectOption ? "rgba(95, 173, 93, 0.45)" : "rgba(46, 34, 20, 0.12)";
  drawingContext.shadowBlur = isCorrectOption ? 15 : 5;
  fill(background);
  stroke(border);
  strokeWeight(isCorrectOption || isWrongSelection ? 3 : 1.5);
  rect(optionRect.left, optionRect.top, optionRect.width, optionRect.height, 16);
  drawingContext.restore();

  noStroke();
  fill(isWrongSelection ? "#8a403b" : isCorrectOption ? "#356b3b" : "#755b32");
  textAlign(CENTER, CENTER);
  textSize(23);
  text(String.fromCharCode(65 + index), optionRect.left + 30, optionRect.top + optionRect.height / 2);
  fill(isWrongSelection ? "#8a403b" : isCorrectOption ? "#356b3b" : "#433b30");
  textSize(21);
  drawWrappedText(
    option,
    optionRect.left + optionRect.width / 2 + 12,
    optionRect.top + 18,
    optionRect.width - 70,
    25
  );
}

function drawWrappedText(value, centerX, topY, maxWidth, lineHeight) {
  const lines = [];
  let line = "";
  for (const character of value) {
    if (line && textWidth(line + character) > maxWidth) {
      lines.push(line);
      line = character;
    } else {
      line += character;
    }
  }
  if (line) lines.push(line);

  textAlign(CENTER, TOP);
  lines.forEach((textLine, index) => {
    text(textLine, centerX, topY + index * lineHeight);
  });
}

function drawHistorySuccess() {
  historyCelebrationParticles.forEach((particle) => {
    const elapsed = (millis() - historyCelebrationStartedAt) / 1000;
    const y = (particle.y + elapsed * particle.speed) % GAME_HEIGHT;
    const x = particle.x + Math.sin(elapsed * 2 + particle.phase) * 24;
    noStroke();
    fill(particle.color);
    push();
    translate(x, y);
    rotate(elapsed * particle.spin);
    rect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.65, 2);
    pop();
  });

  noStroke();
  textAlign(CENTER, CENTER);
  textSize(68);
  text("🎉", 600, 201);
  fill(66, 104, 67);
  drawFittedText("挑戰成功！獲得「駁二文創通」徽章！", 90, 248, 1020, 52, 35, 29);
  fill("#e8bf58");
  stroke("#c99732");
  strokeWeight(2);
  ellipse(600, 362, 96, 96);
  noStroke();
  fill(255, 249, 226);
  textSize(46);
  text("⚓", 600, 356);
  fill(95, 74, 39);
  drawFittedText("駁二文創通", 548, 379, 104, 28, 19, 16);

  drawButton(getHistoryReplayButton(), "再玩一次", "#35845f", "#ffffff");
  drawButton(getHistoryReturnButton(), "回到音樂祭街道", "#ad6541", "#ffffff");
}

function drawRhythmModal() {
  noStroke();
  fill(5, 9, 24, 205);
  rect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  fill(13, 18, 38);
  stroke(89, 205, 246, 220);
  strokeWeight(3);
  rect(RECYCLE_MODAL.left, RECYCLE_MODAL.top, RECYCLE_MODAL.width, RECYCLE_MODAL.height, 24);
  noStroke();
  drawRhythmStageLights();

  fill(239, 247, 255);
  drawFittedText(rhythmChallengeComplete ? "舞台演出完成！" : "大港舞台節奏挑戰", 72, 43, 850, 40, 30, 25, LEFT);
  fill(171, 194, 224);
  drawFittedText("演奏一段歡樂原創旋律：按 D、F、J、K 或點擊按鈕出聲。", 74, 78, 880, 28, 18, 16, LEFT);
  drawButton(getRecycleCloseButton(), "✕ 返回街道", "#293451", "#ffffff");

  if (rhythmChallengeComplete) {
    drawRhythmSuccess();
    return;
  }

  drawRhythmStats();
  drawRhythmLanes();
  drawRhythmFeedback();
  if (!rhythmGameStarted) drawRhythmCountdown();
}

function drawRhythmStageLights() {
  const pulse = (Math.sin(millis() / 360) + 1) / 2;
  noStroke();
  for (let index = 0; index < 4; index += 1) {
    const colorValues = [
      [255, 68, 153],
      [64, 210, 255],
      [255, 196, 74],
      [154, 111, 255]
    ][index];
    fill(colorValues[0], colorValues[1], colorValues[2], 12 + pulse * 10);
    beginShape();
    vertex(170 + index * 245, 88);
    vertex(275 + index * 160, 510);
    vertex(390 + index * 125, 510);
    endShape(CLOSE);
  }
}

function drawRhythmStats() {
  fill(255, 226, 146);
  textAlign(LEFT, CENTER);
  textSize(24);
  text(`COMBO  ${rhythmCombo}`, 78, 123);
  fill(226, 237, 255);
  textSize(20);
  text(`得分  ${rhythmScore}`, 355, 123);

  fill(191, 212, 239);
  textSize(16);
  text("音樂祭熱度", 690, 123);
  const bar = { left: 790, top: 111, width: 315, height: 23 };
  noStroke();
  fill(38, 51, 77);
  rect(bar.left, bar.top, bar.width, bar.height, 12);
  drawingContext.save();
  drawingContext.shadowColor = "#ffca62";
  drawingContext.shadowBlur = 12;
  fill(255, 185, 71);
  rect(bar.left, bar.top, bar.width * rhythmHeat / 100, bar.height, 12);
  drawingContext.restore();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(15);
  text(`${Math.round(rhythmHeat)}%`, bar.left + bar.width / 2, bar.top + bar.height / 2);
}

function drawRhythmLanes() {
  const elapsed = rhythmGameStarted ? (millis() - rhythmStartedAt) / 1000 : 0;
  for (let lane = 0; lane < RHYTHM_KEYS.length; lane += 1) {
    const left = getRhythmLaneLeft(lane);
    drawingContext.save();
    drawingContext.shadowColor = RHYTHM_COLORS[lane];
    drawingContext.shadowBlur = rhythmLaneFlashUntil[lane] > millis() ? 18 : 5;
    fill(17, 26, 49, 235);
    stroke(RHYTHM_COLORS[lane]);
    strokeWeight(2);
    rect(left, 174, 150, 342, 16);
    drawingContext.restore();

    noStroke();
    fill(RHYTHM_COLORS[lane]);
    textAlign(CENTER, CENTER);
    textSize(22);
    text(`${RHYTHM_NOTE_NAMES[lane]}  ·  ${RHYTHM_KEYS[lane].toUpperCase()}`, left + 75, 191);
  }

  if (rhythmGameStarted) {
    rhythmNotes.forEach((note) => {
      if (note.judged) return;
      const timeToHit = note.hitAt - elapsed;
      const y = RHYTHM_HIT_LINE_Y - timeToHit * RHYTHM_NOTE_SPEED;
      if (y < 197 || y > 520) return;

      const centerX = getRhythmLaneLeft(note.lane) + 75;
      drawingContext.save();
      drawingContext.shadowColor = RHYTHM_COLORS[note.lane];
      drawingContext.shadowBlur = 20;
      fill(RHYTHM_COLORS[note.lane]);
      stroke(255, 255, 255, 220);
      strokeWeight(2);
      rect(centerX - 37, y - 29, 74, 58, 18);
      drawingContext.restore();
      noStroke();
      fill(255);
      textAlign(CENTER, CENTER);
      textSize(23);
      text(RHYTHM_NOTE_NAMES[note.lane], centerX, y);
    });
  }

  drawingContext.save();
  drawingContext.shadowColor = "#ffffff";
  drawingContext.shadowBlur = 17;
  stroke(255, 241, 187);
  strokeWeight(5);
  line(260, RHYTHM_HIT_LINE_Y, 940, RHYTHM_HIT_LINE_Y);
  drawingContext.restore();

  for (let lane = 0; lane < RHYTHM_KEYS.length; lane += 1) {
    const button = getRhythmLaneButton(lane);
    const pressed = rhythmLaneFlashUntil[lane] > millis();
    fill(pressed ? RHYTHM_COLORS[lane] : "#202d49");
    stroke(RHYTHM_COLORS[lane]);
    strokeWeight(2);
    rect(button.left, button.top, button.width, button.height, 14);
    noStroke();
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(21);
    text(
      `${RHYTHM_KEYS[lane].toUpperCase()} · ${RHYTHM_NOTE_NAMES[lane]}`,
      button.left + button.width / 2,
      button.top + button.height / 2
    );
  }
  fill(161, 181, 211);
  drawFittedText("跟著同一段旋律演奏；每次按鍵只發出你按下的音符", 260, 602, 680, 38, 17, 15);
}

function drawRhythmFeedback() {
  if (!rhythmMessage || millis() > rhythmMessageUntil) return;
  const isMiss = rhythmMessage === "MISS";
  const isHit = rhythmMessage === "PERFECT!" || rhythmMessage === "GREAT!";
  const background = isHit ? "#173c36" : isMiss ? "#4c2736" : "#1c3048";
  const border = isHit ? "#70e0a1" : isMiss ? "#ff7180" : "#66cce8";
  const foreground = isHit ? "#caffdc" : isMiss ? "#ffd0d5" : "#d3f3ff";
  drawingContext.save();
  drawingContext.shadowColor = border;
  drawingContext.shadowBlur = isMiss ? 18 : 13;
  fill(background);
  stroke(border);
  strokeWeight(2);
  rect(430, 132, 340, 44, 16);
  drawingContext.restore();
  noStroke();
  fill(foreground);
  drawFittedText(rhythmMessage, 442, 134, 316, 40, 26, 22);
}

function drawRhythmCountdown() {
  const elapsed = (millis() - rhythmCountdownStartedAt) / 1000;
  const count = max(1, 3 - Math.floor(elapsed));
  fill(5, 9, 24, 185);
  noStroke();
  rect(460, 254, 280, 150, 28);
  fill(255, 229, 142);
  drawFittedText("準備好了嗎？", 474, 265, 252, 50, 32, 27);
  drawFittedText(String(count), 474, 316, 252, 76, 80, 68);
}

function drawRhythmSuccess() {
  const elapsed = (millis() - rhythmStartedAt) / 1000;
  rhythmFireworks.forEach((particle) => {
    const x = particle.x + particle.vx * elapsed;
    const y = particle.y + particle.vy * elapsed + 95 * elapsed * elapsed;
    if (y < 125 || y > GAME_HEIGHT - 30) return;
    noStroke();
    fill(particle.color);
    ellipse(x, y, particle.size, particle.size);
  });

  fill(255, 230, 150);
  textAlign(CENTER, CENTER);
  textSize(70);
  text("🎆", 600, 245);
  fill(255, 239, 185);
  drawFittedText("恭喜你，演出大成功！", 180, 297, 840, 58, 38, 31);
  fill(196, 217, 244);
  drawFittedText(`最終得分 ${rhythmScore}　最高連擊 ${rhythmCombo}`, 250, 355, 700, 40, 22, 18);
  drawButton(getRhythmReplayButton(), "再演奏一次", "#c95d91", "#ffffff");
  drawButton(getRhythmReturnButton(), "🎆 結束演奏 / 領取獎勵", "#286a89", "#ffffff");
}

function getRhythmLaneLeft(lane) {
  return 282 + lane * 162;
}

function getRhythmLaneButton(lane) {
  return { left: getRhythmLaneLeft(lane) + 10, top: 548, width: 130, height: 54 };
}

function getRhythmReplayButton() {
  return { left: 344, top: 455, width: 220, height: 58 };
}

function getRhythmReturnButton() {
  return { left: 598, top: 455, width: 260, height: 58 };
}

function getHistoryOptionRect(index) {
  const column = index % 2;
  const row = Math.floor(index / 2);
  return { left: 80 + column * 536, top: 252 + row * 100, width: 520, height: 86 };
}

function getHistoryReplayButton() {
  return { left: 344, top: 455, width: 220, height: 58 };
}

function getHistoryReturnButton() {
  return { left: 598, top: 455, width: 260, height: 58 };
}

function drawRecycleModal() {
  noStroke();
  fill(8, 12, 20, 190);
  rect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  fill(250, 247, 235);
  stroke(255, 226, 164);
  strokeWeight(3);
  rect(RECYCLE_MODAL.left, RECYCLE_MODAL.top, RECYCLE_MODAL.width, RECYCLE_MODAL.height, 24);
  noStroke();

  fill(64, 51, 37);
  drawFittedText(recycleComplete ? "環保達人挑戰完成！" : "音樂祭垃圾分類挑戰", 72, 43, 850, 40, 30, 25, LEFT);
  fill(109, 96, 79);
  drawFittedText(
    recycleComplete ? "每一份分類都讓音樂祭街道更美好！" : "拖曳物品到正確的回收桶，完成分類吧！",
    74,
    78,
    875,
    28,
    18,
    16,
    LEFT
  );

  const closeButton = getRecycleCloseButton();
  drawButton(closeButton, "✕ 返回街道", "#594b3d", "#fff9ec");

  if (recycleComplete) {
    drawRecycleCelebration();
    return;
  }

  const completeCount = recycledItems.filter(Boolean).length;
  fill(78, 70, 58);
  drawFittedText(`已完成 ${completeCount}/6`, 836, 84, 174, 28, 19, 16, RIGHT);

  recycleItems.forEach((item, index) => {
    if (recycledItems[index] || draggingItemIndex === index) return;
    const card = getRecycleItemCard(index);
    drawRecycleItemCard(item, card.left, card.top, card.width, card.height, false);
  });

  drawRecycleBins();
  if (draggingItemIndex >= 0) {
    const card = getRecycleItemCard(draggingItemIndex);
    const pointerX = mouseX * GAME_WIDTH / width;
    const pointerY = mouseY * GAME_HEIGHT / height;
    drawRecycleItemCard(
      recycleItems[draggingItemIndex],
      pointerX - card.width / 2,
      pointerY - card.height / 2,
      card.width,
      card.height,
      true
    );
  }
  if (recycleHint && millis() < recycleHintUntil) {
    drawingContext.save();
    drawingContext.shadowColor = recycleHintIsCorrect
      ? "rgba(102, 179, 91, 0.55)"
      : "rgba(214, 93, 94, 0.55)";
    drawingContext.shadowBlur = 14;
    fill(recycleHintIsCorrect ? "#e5f7df" : "#ffe4e1");
    stroke(recycleHintIsCorrect ? "#78ad69" : "#d77b72");
    strokeWeight(1.5);
    rect(255, 326, 690, 48, 16);
    drawingContext.restore();
    noStroke();
    fill(recycleHintIsCorrect ? "#356b3b" : "#8a403b");
    drawFittedText(recycleHint, 270, 331, 660, 38, 21, 17);
  }
}

function drawRecycleItemCard(item, x, y, cardWidth, cardHeight, dragging) {
  drawingContext.save();
  if (dragging) {
    drawingContext.shadowColor = "rgba(36, 34, 30, 0.35)";
    drawingContext.shadowBlur = 18;
    drawingContext.shadowOffsetY = 8;
  }
  fill(255, 255, 255, 245);
  stroke(dragging ? "#d19a3a" : "#e2d9c8");
  strokeWeight(dragging ? 3 : 1.5);
  rect(x, y, cardWidth, cardHeight, 16);
  drawingContext.restore();
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(36);
  text(item.emoji, x + 47, y + cardHeight / 2);
  fill(57, 51, 43);
  drawFittedText(item.name, x + 88, y + 22, cardWidth - 180, 34, 21, 17, LEFT);
  fill(128, 113, 90);
  drawFittedText("拖曳分類", x + cardWidth - 126, y + 55, 116, 27, 15, 13);
}

function drawRecycleBins() {
  const pointerX = mouseX * GAME_WIDTH / width;
  const pointerY = mouseY * GAME_HEIGHT / height;
  recycleBins.forEach((bin, index) => {
    const binRect = getRecycleBinRect(index);
    const isHovered = draggingItemIndex >= 0 &&
      pointInRect(pointerX, pointerY, binRect);
    const feedbackTime = binFeedback[index] - millis();
    const bounce = feedbackTime > 0 ? Math.sin((700 - feedbackTime) / 700 * Math.PI) * 9 : 0;

    drawingContext.save();
    if (isHovered || feedbackTime > 0) {
      drawingContext.shadowColor = bin.color;
      drawingContext.shadowBlur = isHovered ? 20 : 16;
    }
    fill(isHovered ? "#fffdf6" : "#f3eee2");
    stroke(isHovered ? bin.color : "#ded4c2");
    strokeWeight(isHovered ? 3 : 1.5);
    rect(binRect.left, binRect.top, binRect.width, binRect.height, 18);
    drawingContext.restore();

    const bodyWidth = 128;
    const bodyLeft = binRect.left + (binRect.width - bodyWidth) / 2;
    const bodyTop = binRect.top + 29 - bounce;
    noStroke();
    fill(bin.color);
    rect(bodyLeft, bodyTop, bodyWidth, 105, 12);
    rect(bodyLeft - 7, bodyTop - 8, bodyWidth + 14, 17, 7);
    fill(255, 255, 255, 220);
    textAlign(CENTER, CENTER);
    textSize(32);
    text(bin.icon, binRect.left + binRect.width / 2, bodyTop + 43);
    fill(255);
    drawFittedText(bin.name, bodyLeft + 5, bodyTop + 64, bodyWidth - 10, 30, 20, 16);
    fill(76, 67, 55);
    drawFittedText(bin.name, binRect.left + 10, binRect.top + 150, binRect.width - 20, 30, 18, 15);
  });
}

function drawRecycleCelebration() {
  celebrationParticles.forEach((particle) => {
    const elapsed = (millis() - celebrationStartedAt) / 1000;
    const y = (particle.y + elapsed * particle.speed) % GAME_HEIGHT;
    const x = particle.x + Math.sin(elapsed * 2 + particle.phase) * 24;
    noStroke();
    fill(particle.color);
    push();
    translate(x, y);
    rotate(elapsed * particle.spin);
    rect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.65, 2);
    pop();
  });

  noStroke();
  fill(255, 238, 181);
  textAlign(CENTER, CENTER);
  textSize(70);
  text("🎉", 600, 203);
  fill(66, 104, 67);
  drawFittedText("挑戰成功！你是音樂祭環保達人！", 150, 252, 900, 52, 35, 29);
  fill(105, 91, 71);
  drawFittedText("六樣回收物都找到正確的家了，謝謝你一起守護音樂祭！", 120, 310, 960, 42, 21, 17);

  drawButton(getReplayButton(), "再玩一次", "#35845f", "#ffffff");
  drawButton(getReturnButton(), "回到音樂祭街道", "#ad6541", "#ffffff");
}

function drawButton(button, label, background, foreground) {
  noStroke();
  fill(background);
  rect(button.left, button.top, button.width, button.height, 13);
  fill(foreground);
  drawFittedText(label, button.left + 8, button.top + 5, button.width - 16, button.height - 10, 19, 14);
}

function drawFittedText(value, left, top, boxWidth, boxHeight, maxSize = 20, minSize = 14, alignment = CENTER) {
  const availableWidth = Math.max(1, boxWidth - 16);
  let fontSize = Math.min(maxSize, Math.max(minSize, boxHeight - 8));
  textAlign(alignment, CENTER);
  textSize(fontSize);
  const measuredWidth = textWidth(value);
  if (measuredWidth > availableWidth) {
    fontSize = Math.max(10, fontSize * availableWidth / measuredWidth);
    textSize(fontSize);
  }
  text(value, left, top, boxWidth, boxHeight);
}

function getRecycleItemCard(index) {
  const column = index % 3;
  const row = Math.floor(index / 3);
  return { left: 91 + column * 339, top: 120 + row * 104, width: 310, height: 88 };
}

function getRecycleBinRect(index) {
  return { left: 67 + index * 267, top: 408, width: 250, height: 190 };
}

function getRecycleCloseButton() {
  return { left: 1014, top: 44, width: 120, height: 42 };
}

function getReplayButton() {
  return { left: 344, top: 422, width: 220, height: 58 };
}

function getReturnButton() {
  return { left: 598, top: 422, width: 260, height: 58 };
}

function pointInRect(x, y, rect) {
  return x >= rect.left && x <= rect.left + rect.width &&
    y >= rect.top && y <= rect.top + rect.height;
}

function closeRecycleModal() {
  recycleModalOpen = false;
  draggingItemIndex = -1;
  recycleHint = "";
  recycleHintUntil = 0;
  recycleHintIsCorrect = false;
  playerX -= 180;
  constrainPlayerToGround();
}

function resetRecycleChallenge() {
  recycledItems = recycleItems.map(() => false);
  recycleComplete = false;
  celebrationParticles = [];
  recycleHint = "";
  recycleHintUntil = 0;
  recycleHintIsCorrect = false;
}

function startRecycleCelebration() {
  recycleComplete = true;
  isTrashDone = true;
  celebrationStartedAt = millis();
  const colors = ["#f5c451", "#5cae80", "#58a4d3", "#e47765", "#b58bd1"];
  celebrationParticles = Array.from({ length: 64 }, () => ({
    x: random(GAME_WIDTH),
    y: random(GAME_HEIGHT),
    speed: random(35, 115),
    phase: random(TWO_PI),
    spin: random(-3, 3),
    size: random(5, 12),
    color: random(colors)
  }));
}

function mousePressed() {
  handlePointerPressed();
  return false;
}

function keyPressed() {
  if (musicEnabled && !musicUnlocked) startBackgroundMusic();
  if (stageLockedModal) return false;
  if (!stageModalOpen) return;
  const lane = RHYTHM_KEYS.indexOf(key.toLowerCase());
  if (lane >= 0) handleRhythmInput(lane);
  return false;
}

function touchStarted() {
  handlePointerPressed();
  return false;
}

function handlePointerPressed() {
  if (musicEnabled && !musicUnlocked) startBackgroundMusic();
  if (introActive) return;
  const scaleX = width / GAME_WIDTH;
  const scaleY = height / GAME_HEIGHT;
  const pointerX = mouseX / scaleX;
  const pointerY = mouseY / scaleY;

  if (selectedIndex < 0) {
    const hovered = getHoveredCharacter(pointerX, pointerY);
    if (hovered >= 0) {
      selectedIndex = hovered;
      playerX = GAME_WIDTH / 2;
      playerY = 610;
      facing = 1;
      walkTime = 0;
      isWalking = false;
    }
    return;
  }

  if (grandFinaleActive) {
    handleFinalePointer(pointerX, pointerY);
    return;
  }

  if (stageLockedModal) {
    if (pointInRect(pointerX, pointerY, getStageLockedConfirmButton())) {
      closeStageLockedModal();
    }
    return;
  }

  if (stageModalOpen) {
    handleStageMousePressed(pointerX, pointerY);
    return;
  }

  if (historyModalOpen) {
    handleHistoryMousePressed(pointerX, pointerY);
    return;
  }

  if (recycleModalOpen) {
    handleRecycleMousePressed(pointerX, pointerY);
    return;
  }

  const button = getReselectButton();
  if (pointerX >= button.left && pointerX <= button.left + button.width &&
      pointerY >= button.top && pointerY <= button.top + button.height) {
    selectedIndex = -1;
  }
}

function handleStageMousePressed(pointerX, pointerY) {
  if (pointInRect(pointerX, pointerY, getRecycleCloseButton())) {
    closeRhythmModal();
    return;
  }

  if (rhythmChallengeComplete) {
    if (pointInRect(pointerX, pointerY, getRhythmReplayButton())) {
      resetRhythmChallenge();
    } else if (pointInRect(pointerX, pointerY, getRhythmReturnButton())) {
      beginGrandFinale();
    }
    return;
  }

  for (let lane = 0; lane < RHYTHM_KEYS.length; lane += 1) {
    if (pointInRect(pointerX, pointerY, getRhythmLaneButton(lane))) {
      handleRhythmInput(lane);
      return;
    }
  }
}

function handleHistoryMousePressed(pointerX, pointerY) {
  if (pointInRect(pointerX, pointerY, getRecycleCloseButton())) {
    closeHistoryModal();
    return;
  }

  if (historyComplete) {
    if (pointInRect(pointerX, pointerY, getHistoryReplayButton())) {
      resetHistoryChallenge();
    } else if (pointInRect(pointerX, pointerY, getHistoryReturnButton())) {
      closeHistoryModal();
    }
    return;
  }
  if (historyWaitingUntil > millis()) return;

  const question = historyQuestions[historyQuestionIndex];
  if (!question) return;
  const selectedIndex = question.options.findIndex((option, index) =>
    pointInRect(pointerX, pointerY, getHistoryOptionRect(index))
  );
  if (selectedIndex < 0) return;

  historySelectedOption = selectedIndex;
  historyFeedbackCorrect = selectedIndex === question.correctIndex;
  if (historyFeedbackCorrect) {
    historyFeedback = question.praise;
    historyWaitingUntil = millis() + 850;
    playAnswerSound(true);
  } else {
    historyFeedback = `差一點！正確答案是「${question.answer}」，再試一次！`;
    historyWaitingUntil = millis() + 1100;
    playAnswerSound(false);
  }
  historyFeedbackUntil = historyWaitingUntil;
}

function handleRecycleMousePressed(pointerX, pointerY) {
  if (pointInRect(pointerX, pointerY, getRecycleCloseButton())) {
    closeRecycleModal();
    return;
  }

  if (recycleComplete) {
    if (pointInRect(pointerX, pointerY, getReplayButton())) {
      resetRecycleChallenge();
    } else if (pointInRect(pointerX, pointerY, getReturnButton())) {
      closeRecycleModal();
    }
    return;
  }

  for (let index = 0; index < recycleItems.length; index += 1) {
    if (recycledItems[index]) continue;
    if (pointInRect(pointerX, pointerY, getRecycleItemCard(index))) {
      draggingItemIndex = index;
      recycleHint = "";
      recycleHintUntil = 0;
      return;
    }
  }
}

function mouseReleased() {
  finishPointerDrag();
  return false;
}

function touchEnded() {
  finishPointerDrag();
  return false;
}

function touchMoved() {
  return recycleModalOpen ? false : undefined;
}

function finishPointerDrag() {
  if (!recycleModalOpen || draggingItemIndex < 0) return false;

  const scaleX = width / GAME_WIDTH;
  const scaleY = height / GAME_HEIGHT;
  const pointerX = mouseX / scaleX;
  const pointerY = mouseY / scaleY;
  const itemIndex = draggingItemIndex;
  draggingItemIndex = -1;
  const targetBin = recycleBins.findIndex((bin, index) =>
    pointInRect(pointerX, pointerY, getRecycleBinRect(index))
  );

  if (targetBin === recycleItems[itemIndex].bin) {
    const item = recycleItems[itemIndex];
    recycledItems[itemIndex] = true;
    binFeedback[targetBin] = millis() + 700;
    recycleHint = `✅ 分類正確！${item.name} → ${recycleBins[targetBin].name}`;
    recycleHintIsCorrect = true;
    recycleHintUntil = millis() + 1100;
    playAnswerSound(true);
    if (recycledItems.every(Boolean)) startRecycleCelebration();
    return false;
  }

  const item = recycleItems[itemIndex];
  recycleHint = `❌ 哎呀！${item.name}屬於「${recycleBins[item.bin].name}」喔，請再試試看！`;
  recycleHintIsCorrect = false;
  recycleHintUntil = millis() + 2600;
  playAnswerSound(false);
}

function getHoveredCharacter(pointerX, pointerY) {
  if (pointerY < 130 || pointerY > 578) return -1;
  return selectionZones.findIndex((zone) =>
    pointerX >= zone.left && pointerX <= zone.right
  );
}

function getReselectButton() {
  return { left: 954, top: 24, width: 222, height: 52 };
}

function updateCursor(pointerX, pointerY) {
  if (introActive) {
    cursor("default");
    return;
  }

  if (grandFinaleActive) {
    cursor(
      pointInRect(pointerX, pointerY, FINALE_RESTART_BUTTON) ||
      pointInRect(pointerX, pointerY, FINALE_TEXT_BUTTON)
        ? "pointer"
        : "default"
    );
    return;
  }

  if (stageLockedModal) {
    cursor(pointInRect(pointerX, pointerY, getStageLockedConfirmButton()) ? "pointer" : "default");
    return;
  }

  if (stageModalOpen) {
    let hoveringInteractive = pointInRect(pointerX, pointerY, getRecycleCloseButton());
    if (rhythmChallengeComplete) {
      hoveringInteractive = hoveringInteractive ||
        pointInRect(pointerX, pointerY, getRhythmReplayButton()) ||
        pointInRect(pointerX, pointerY, getRhythmReturnButton());
    } else {
      hoveringInteractive = hoveringInteractive || RHYTHM_KEYS.some((key, lane) =>
        pointInRect(pointerX, pointerY, getRhythmLaneButton(lane))
      );
    }
    cursor(hoveringInteractive ? "pointer" : "default");
    return;
  }

  if (historyModalOpen) {
    let hoveringInteractive = pointInRect(pointerX, pointerY, getRecycleCloseButton());
    if (historyComplete) {
      hoveringInteractive = hoveringInteractive ||
        pointInRect(pointerX, pointerY, getHistoryReplayButton()) ||
        pointInRect(pointerX, pointerY, getHistoryReturnButton());
    } else if (historyWaitingUntil <= millis()) {
      const question = historyQuestions[historyQuestionIndex];
      hoveringInteractive = hoveringInteractive || Boolean(question?.options.some((option, index) =>
        pointInRect(pointerX, pointerY, getHistoryOptionRect(index))
      ));
    }
    cursor(hoveringInteractive ? "pointer" : "default");
    return;
  }

  if (recycleModalOpen) {
    let hoveringInteractive = pointInRect(pointerX, pointerY, getRecycleCloseButton());
    if (recycleComplete) {
      hoveringInteractive = hoveringInteractive ||
        pointInRect(pointerX, pointerY, getReplayButton()) ||
        pointInRect(pointerX, pointerY, getReturnButton());
    } else {
      hoveringInteractive = hoveringInteractive || recycleItems.some((item, index) =>
        !recycledItems[index] && pointInRect(pointerX, pointerY, getRecycleItemCard(index))
      );
    }
    cursor(draggingItemIndex >= 0 ? "grabbing" : hoveringInteractive ? "pointer" : "default");
    return;
  }

  const hoveringSelection = selectedIndex < 0 && getHoveredCharacter(pointerX, pointerY) >= 0;
  const button = getReselectButton();
  const hoveringButton = selectedIndex >= 0 &&
    pointerX >= button.left && pointerX <= button.left + button.width &&
    pointerY >= button.top && pointerY <= button.top + button.height;
  cursor(hoveringSelection || hoveringButton ? "pointer" : "default");
}

function windowResized() {
  const frame = document.querySelector(".game-frame");
  resizeCanvas(frame.clientWidth, frame.clientHeight);
}

setupMapIntro();
