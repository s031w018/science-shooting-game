/* =========================
   難易度別の問題データと制限時間
   displayMode:
     "both"        -> 化学式＋物質名を表示（初級向け）
     "formulaOnly" -> 化学式だけを表示して考えさせる
     "nameOnly"    -> 物質名だけを表示して化学式を想像させる
========================= */

const gameData = {
    easy: {
        label: "初級",
        timeLimit: 60,
        questions: [
            {
                question: "水素(H)を含む物質をすべて撃て！",
                requiredAtom: "H",
                displayMode: "both",
                answers: ["H2O", "NH3", "CH4"],
                targets: [
                    { name: "H2O", label: "水", elements: ["H", "O"] },
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "O2", label: "酸素", elements: ["O"] },
                    { name: "CH4", label: "メタン", elements: ["C", "H"] },
                    { name: "NaCl", label: "食塩", elements: ["Na", "Cl"] }
                ]
            },
            {
                question: "酸素(O)を含む物質をすべて撃て！",
                requiredAtom: "O",
                displayMode: "both",
                answers: ["H2O", "CO2", "O2"],
                targets: [
                    { name: "H2O", label: "水", elements: ["H", "O"] },
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "O2", label: "酸素", elements: ["O"] },
                    { name: "CH4", label: "メタン", elements: ["C", "H"] },
                    { name: "NaCl", label: "食塩", elements: ["Na", "Cl"] }
                ]
            },
            {
                question: "炭素(C)を含む物質をすべて撃て！",
                requiredAtom: "C",
                displayMode: "both",
                answers: ["CO2", "CH4"],
                targets: [
                    { name: "H2O", label: "水", elements: ["H", "O"] },
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "O2", label: "酸素", elements: ["O"] },
                    { name: "CH4", label: "メタン", elements: ["C", "H"] },
                    { name: "NaCl", label: "食塩", elements: ["Na", "Cl"] }
                ]
            }
        ]
    },
    normal: {
        label: "中級",
        timeLimit: 60,
        questions: [
            {
                question: "【式から考えよう】炭素(C)を含む物質をすべて撃て！",
                requiredAtom: "C",
                displayMode: "formulaOnly",
                answers: ["CO2", "CH4", "C2H5OH"],
                targets: [
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "H2SO4", label: "硫酸", elements: ["H", "S", "O"] },
                    { name: "CH4", label: "メタン", elements: ["C", "H"] },
                    { name: "NO2", label: "二酸化窒素", elements: ["N", "O"] },
                    { name: "C2H5OH", label: "エタノール", elements: ["C", "H", "O"] },
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] }
                ]
            },
            {
                question: "【物質名から考えよう】水素(H)を含む物質をすべて撃て！",
                requiredAtom: "H",
                displayMode: "nameOnly",
                answers: ["アンモニア", "メタン", "エタノール"],
                targets: [
                    { name: "H2O", label: "水", elements: ["H", "O"] },
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "O2", label: "酸素", elements: ["O"] },
                    { name: "CH4", label: "メタン", elements: ["C", "H"] },
                    { name: "C2H5OH", label: "エタノール", elements: ["C", "H", "O"] }
                ]
            },
            {
                question: "【式から考えよう】窒素(N)を含む物質をすべて撃て！",
                requiredAtom: "N",
                displayMode: "formulaOnly",
                answers: ["NH3", "NO2", "HNO3"],
                targets: [
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "NO2", label: "二酸化窒素", elements: ["N", "O"] },
                    { name: "CH4", label: "メタン", elements: ["C", "H"] },
                    { name: "HNO3", label: "硝酸", elements: ["H", "N", "O"] },
                    { name: "H2O", label: "水", elements: ["H", "O"] }
                ]
            }
        ]
    },
    hard: {
        label: "上級",
        timeLimit: 60,
        questions: [
            {
                question: "【物質名から考えよう】酸素(O)を含む物質をすべて撃て！",
                requiredAtom: "O",
                displayMode: "nameOnly",
                answers: ["二酸化炭素", "硝酸", "酢酸", "過酸化水素"],
                targets: [
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "HNO3", label: "硝酸", elements: ["H", "N", "O"] },
                    { name: "CH3COOH", label: "酢酸", elements: ["C", "H", "O"] },
                    { name: "CH4", label: "メタン", elements: ["C", "H"] },
                    { name: "H2O2", label: "過酸化水素", elements: ["H", "O"] }
                ]
            },
            {
                question: "【式から考えよう】炭素(C)を含む物質をすべて撃て！",
                requiredAtom: "C",
                displayMode: "formulaOnly",
                answers: ["C6H12O6", "CH3COOH", "C2H5OH"],
                targets: [
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "C6H12O6", label: "グルコース", elements: ["C", "H", "O"] },
                    { name: "HNO3", label: "硝酸", elements: ["H", "N", "O"] },
                    { name: "CH3COOH", label: "酢酸", elements: ["C", "H", "O"] },
                    { name: "H2O2", label: "過酸化水素", elements: ["H", "O"] },
                    { name: "C2H5OH", label: "エタノール", elements: ["C", "H", "O"] }
                ]
            },
            {
                question: "【式から考えよう】水素(H)を含む物質をすべて撃て！",
                requiredAtom: "H",
                displayMode: "formulaOnly",
                answers: ["NH3", "C6H12O6", "HNO3", "CH3COOH", "H2O2"],
                targets: [
                    { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
                    { name: "C6H12O6", label: "グルコース", elements: ["C", "H", "O"] },
                    { name: "HNO3", label: "硝酸", elements: ["H", "N", "O"] },
                    { name: "CH3COOH", label: "酢酸", elements: ["C", "H", "O"] },
                    { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
                    { name: "H2O2", label: "過酸化水素", elements: ["H", "O"] }
                ]
            }
        ]
    }
};

/* =========================
   元素ごとの表示設定
========================= */

const atomConfig = {
    H: { label: "水素 (H)", className: "hydrogen", color: "#e74c3c" },
    O: { label: "酸素 (O)", className: "oxygen",   color: "#3498db" },
    C: { label: "炭素 (C)", className: "carbon",   color: "#444444" },
    N: { label: "窒素 (N)", className: "nitrogen", color: "#9b59b6" }
};

/* =========================
   ヘルパー関数
========================= */

// 化学式を縦に折り返さないよう span.formula で包んで下付き変換
function formatFormula(text) {
    const formatted = text.replace(/([A-Za-z\)])(\d+)/g, "$1<sub>$2</sub>");
    return '<span class="formula">' + formatted + "</span>";
}

function shuffleArray(array) {
    const copied = [...array];
    for (let i = copied.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copied[i], copied[j]] = [copied[j], copied[i]];
    }
    return copied;
}

function getTargetKey(target, displayMode) {
    return displayMode === "nameOnly" ? target.label : target.name;
}

function getTargetButtonHtml(target, displayMode) {
    if (displayMode === "formulaOnly") {
        return formatFormula(target.name);
    }
    if (displayMode === "nameOnly") {
        return target.label;
    }
    return formatFormula(target.name) + "<small>" + target.label + "</small>";
}

function getTargetReadableText(target) {
    return formatFormula(target.name) + "（" + target.label + "）";
}

function calcComplexityBonus(target) {
    const elementCount = target.elements ? target.elements.length : 1;
    const formulaLength = target.name ? target.name.length : 0;

    let elementBonus = 0;
    if (elementCount >= 4) {
        elementBonus = 80;
    } else if (elementCount === 3) {
        elementBonus = 50;
    } else if (elementCount === 2) {
        elementBonus = 20;
    }

    let lengthBonus = 0;
    if (formulaLength >= 6) {
        lengthBonus = 40;
    } else if (formulaLength >= 4) {
        lengthBonus = 20;
    }

    return elementBonus + lengthBonus;
}

function calcComboBonus(currentCombo) {
    if (currentCombo <= 1) return 0;
    return (currentCombo - 1) * 25;
}

/* =========================
   ゲーム変数
========================= */

let currentLevel = "easy";
let currentQuestions = [];
let currentQuestion = 0;
let score = 0;
let combo = 0;
let maxCombo = 0;
let life = 3;
let timeLeft = 60;
let timerInterval = null;

let remainingAnswers = [];
let wrongHistory = [];
let selectedAtom = null;
let isTransitioning = false;
let isGameOver = false;

/* =========================
   HTML要素
========================= */

const gameContainer = document.querySelector(".game-container");
const titleScreen = document.getElementById("title-screen");
const modeScreen = document.getElementById("mode-screen");
const difficultyScreen = document.getElementById("difficulty-screen");
const gameScreen = document.getElementById("game-screen");

const modeTitleElement = document.getElementById("mode-title");
const targetArea = document.getElementById("target-area");
const reviewArea = document.getElementById("review-area");
const questionElement = document.getElementById("question");
const messageElement = document.getElementById("message");

const scoreElement = document.getElementById("score");
const timeElement = document.getElementById("time");
const lifeElement = document.getElementById("life");
const questionNumberElement = document.getElementById("question-number");
const remainingElement = document.getElementById("remaining");
const selectedAtomElement = document.getElementById("selected-atom");
const loadedAtomBall = document.getElementById("loaded-atom-ball");

const gun = document.getElementById("gun");
const gunBarrel = document.querySelector(".gun-barrel");

/* =========================
   画面切り替え
========================= */

function showScreen(screen) {
    titleScreen.classList.add("hidden");
    modeScreen.classList.add("hidden");
    difficultyScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");

    if (screen) {
        screen.classList.remove("hidden");
    }
}

document.getElementById("start-button").addEventListener("click", function () {
    showScreen(modeScreen);
});

document.getElementById("element-button").addEventListener("click", function () {
    showScreen(difficultyScreen);
});

document.querySelectorAll(".difficulty-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        currentLevel = btn.dataset.level;
        startGame();
    });
});

document.getElementById("back-to-mode").addEventListener("click", function () {
    showScreen(modeScreen);
});

document.querySelectorAll(".back-to-title, #back-button").forEach(function (btn) {
    btn.addEventListener("click", function () {
        stopTimer();
        resetGunBarrel();
        showScreen(titleScreen);
    });
});

/* =========================
   ゲーム開始・初期化
========================= */

function startGame() {
    const levelData = gameData[currentLevel];

    currentQuestions = shuffleArray(levelData.questions);
    currentQuestion = 0;
    score = 0;
    combo = 0;
    maxCombo = 0;
    life = 3;
    timeLeft = levelData.timeLimit;
    wrongHistory = [];
    isGameOver = false;

    reviewArea.innerHTML = "";
    reviewArea.classList.add("hidden");
    targetArea.classList.remove("hidden");

    modeTitleElement.textContent = "ELEMENT MODE（" + levelData.label + "）";
    scoreElement.textContent = score;
    timeElement.textContent = timeLeft;
    updateLifeDisplay();
    resetGunBarrel();

    document.querySelector(".control-area").classList.remove("hidden");

    showScreen(gameScreen);
    loadQuestion();
    startTimer();
}

/* =========================
   タイマー処理
========================= */

function startTimer() {
    stopTimer();
    timerInterval = setInterval(function () {
        if (isGameOver) return;

        timeLeft--;
        timeElement.textContent = timeLeft;

        if (timeLeft <= 0) {
            timeLeft = 0;
            timeElement.textContent = 0;
            endGame("GAME OVER...", "時間切れ！");
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

/* =========================
   ライフ表示更新
========================= */

function updateLifeDisplay() {
    const maxLife = 3;
    const filledHearts = "♥".repeat(Math.max(0, life));
    const emptyHearts = "♡".repeat(Math.max(0, maxLife - life));
    lifeElement.textContent = filledHearts + emptyHearts;
}

/* =========================
   問題に合わせて弾を自動セット
========================= */

function setLoadedAtom(atom) {
    selectedAtom = atom;
    const info = atomConfig[atom];

    loadedAtomBall.className = "atom-ball";
    if (info) {
        loadedAtomBall.classList.add(info.className);
        loadedAtomBall.textContent = atom;
        selectedAtomElement.textContent = info.label + " の弾";
    } else {
        loadedAtomBall.textContent = atom || "?";
        selectedAtomElement.textContent = atom ? atom + " の弾" : "装填中：なし";
    }
}

/* =========================
   問題を読み込む
========================= */

function loadQuestion() {
    isTransitioning = false;

    if (currentQuestion >= currentQuestions.length) {
        endGame("GAME CLEAR!", "すべての問題をクリアしました！");
        return;
    }

    const data = currentQuestions[currentQuestion];
    const displayMode = data.displayMode || "both";

    // 問題文中の化学式も折り返さないよう変換
    questionElement.innerHTML = formatFormula(data.question);
    questionNumberElement.textContent = currentQuestion + 1;

    remainingAnswers = [...data.answers];
    updateRemaining();

    // 問題に合わせて弾を自動装填
    setLoadedAtom(data.requiredAtom);

    messageElement.textContent = data.requiredAtom + " の弾を装填！正解の物質をタップして撃とう！";
    targetArea.innerHTML = "";

    const shuffledTargets = shuffleArray(data.targets);

    shuffledTargets.forEach(function (target) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "target";
        if (displayMode === "nameOnly") {
            button.classList.add("name-only");
        }

        button.innerHTML = getTargetButtonHtml(target, displayMode);

        button.addEventListener("click", function () {
            checkAnswer(target, button);
        });

        targetArea.appendChild(button);
    });
}

/* =========================
   大砲の回転と発射アニメーション
========================= */

function aimAndShoot(targetButton) {
    const gunPosition = gun.getBoundingClientRect();
    const targetPosition = targetButton.getBoundingClientRect();

    const startX = gunPosition.left + gunPosition.width / 2 - 10;
    const startY = gunPosition.top + 5;
    const endX = targetPosition.left + targetPosition.width / 2 - 10;
    const endY = targetPosition.top + targetPosition.height / 2 - 10;

    const dx = endX - startX;
    const dy = startY - endY;
    const rawAngle = (Math.atan2(dx, Math.max(dy, 10)) * 180) / Math.PI;
    const clampedAngle = Math.max(-55, Math.min(55, rawAngle));

    if (gunBarrel) {
        gunBarrel.style.transform = "rotate(" + clampedAngle.toFixed(1) + "deg)";
        setTimeout(function () {
            resetGunBarrel();
        }, 320);
    }

    const projectile = document.createElement("div");
    projectile.className = "projectile";

    const info = atomConfig[selectedAtom];
    projectile.style.background = info ? info.color : "#ffffff";
    projectile.style.left = startX + "px";
    projectile.style.top = startY + "px";

    document.body.appendChild(projectile);

    requestAnimationFrame(function () {
        projectile.style.transform = "translate(" + (endX - startX) + "px, " + (endY - startY) + "px)";
    });

    setTimeout(function () {
        projectile.remove();
    }, 350);
}

function resetGunBarrel() {
    if (gunBarrel) {
        gunBarrel.style.transform = "rotate(0deg)";
    }
}

function triggerScreenShake() {
    if (!gameContainer) return;
    gameContainer.classList.remove("screen-shake");
    void gameContainer.offsetWidth;
    gameContainer.classList.add("screen-shake");
    setTimeout(function () {
        gameContainer.classList.remove("screen-shake");
    }, 320);
}

/* =========================
   誤答履歴の記録と解説メッセージ生成
========================= */

function recordWrongTarget(target) {
    const alreadyRecorded = wrongHistory.some(function (item) {
        return item.name === target.name && item.label === target.label;
    });

    if (!alreadyRecorded) {
        wrongHistory.push({
            name: target.name,
            label: target.label,
            elements: [...target.elements]
        });
    }
}

function buildWrongReason(target, requiredAtom) {
    const readableTarget = getTargetReadableText(target);
    const elementList = target.elements.join("・");

    if (!target.elements.includes(requiredAtom)) {
        return readableTarget + " は " + elementList + " でできていて「" + requiredAtom + "」は含まれないよ";
    }
    return readableTarget + " はすでに撃破済みだよ！";
}

/* =========================
   正解・不正解の判定
========================= */

function checkAnswer(target, button) {
    if (isTransitioning || isGameOver) return;
    if (button.classList.contains("correct") || button.classList.contains("wrong")) return;
    if (!selectedAtom) return;

    aimAndShoot(button);

    const currentData = currentQuestions[currentQuestion];
    const requiredAtom = currentData.requiredAtom;
    const displayMode = currentData.displayMode || "both";
    const targetKey = getTargetKey(target, displayMode);

    const isCorrect =
        selectedAtom === requiredAtom &&
        target.elements.includes(requiredAtom) &&
        remainingAnswers.includes(targetKey);

    if (isCorrect) {
        button.classList.add("correct", "pop");
        setTimeout(function () {
            button.classList.remove("pop");
        }, 320);

        combo++;
        if (combo > maxCombo) {
            maxCombo = combo;
        }

        const basePoints = 100;
        const complexityBonus = calcComplexityBonus(target);
        const comboBonus = calcComboBonus(combo);
        const earnedPoints = basePoints + complexityBonus + comboBonus;

        score += earnedPoints;
        scoreElement.textContent = score;

        remainingAnswers = remainingAnswers.filter(function (answer) {
            return answer !== targetKey;
        });

        const readableTarget = getTargetReadableText(target);
        let bonusText = "";
        if (complexityBonus > 0 || comboBonus > 0) {
            const parts = [];
            if (complexityBonus > 0) parts.push("複雑+" + complexityBonus);
            if (comboBonus > 0) parts.push(combo + "コンボ+" + comboBonus);
            bonusText = "（" + parts.join("・") + "）";
        }

        messageElement.innerHTML =
            "正解！+" + earnedPoints + "点" + bonusText + "｜" +
            readableTarget + " は " + target.elements.join("・") + " からできているよ";
        updateRemaining();

        if (remainingAnswers.length === 0) {
            isTransitioning = true;
            setTimeout(function () {
                messageElement.textContent = "全問正解！次の問題へ！";
            }, 450);

            setTimeout(function () {
                currentQuestion++;
                loadQuestion();
            }, 1350);
        }

    } else {
        combo = 0;
        button.classList.add("wrong");
        triggerScreenShake();
        recordWrongTarget(target);

        life--;
        updateLifeDisplay();

        if (life <= 0) {
            endGame("GAME OVER...", "ライフがなくなった！");
            return;
        }

        const reasonText = buildWrongReason(target, requiredAtom);
        messageElement.innerHTML = "ライフ-1（コンボリセット）｜" + reasonText;

        setTimeout(function () {
            button.classList.remove("wrong");
        }, 550);
    }
}

/* =========================
   残りの正解数
========================= */

function updateRemaining() {
    remainingElement.textContent = "正解はあと " + remainingAnswers.length + " 個";
}

/* =========================
   終了時のふりかえり一覧を描画
========================= */

function renderReviewArea() {
    reviewArea.innerHTML = "";

    if (wrongHistory.length === 0) {
        reviewArea.innerHTML =
            '<p class="review-perfect">ノーミス！間違えた物質はありませんでした。（最大 ' + maxCombo + ' コンボ）</p>';
        reviewArea.classList.remove("hidden");
        return;
    }

    const title = document.createElement("p");
    title.className = "review-title";
    title.textContent = "今回のふりかえり（間違えた物質・最大 " + maxCombo + " コンボ）";
    reviewArea.appendChild(title);

    const list = document.createElement("ul");
    list.className = "review-list";

    wrongHistory.forEach(function (item) {
        const li = document.createElement("li");
        li.className = "review-item";

        const substanceSpan = document.createElement("span");
        substanceSpan.className = "review-substance";
        substanceSpan.innerHTML = formatFormula(item.name) + "（" + item.label + "）";

        const elementsSpan = document.createElement("span");
        elementsSpan.className = "review-elements";
        elementsSpan.textContent = "構成元素：" + item.elements.join("・");

        li.appendChild(substanceSpan);
        li.appendChild(elementsSpan);
        list.appendChild(li);
    });

    reviewArea.appendChild(list);
    reviewArea.classList.remove("hidden");
}

/* =========================
   ゲーム終了処理（ゲームオーバー・クリア共通）
========================= */

function endGame(titleText, reasonText) {
    isGameOver = true;
    stopTimer();
    resetGunBarrel();

    questionElement.textContent = titleText;
    targetArea.innerHTML = "";
    targetArea.classList.add("hidden");

    remainingElement.textContent = reasonText;
    messageElement.textContent = "最終スコア：" + score + "点（最大 " + maxCombo + " コンボ）";
    selectedAtomElement.textContent = "また挑戦してね！";

    document.querySelector(".control-area").classList.add("hidden");
    renderReviewArea();
}
