
/* =========================
   ИСТОРИЯ БРАУЗЕРА
========================= */

const backButton = document.getElementById("historyBack");
const forwardButton = document.getElementById("historyForward");



if (backButton) {
  backButton.addEventListener("click", () => {
    history.back();
  });
}

if (forwardButton) {
  forwardButton.addEventListener("click", () => {
    history.forward();
  });
}


/* =========================
   MINI PONG — CANVAS GAME
========================= */

const canvas = document.getElementById("canvasArea");

if (canvas) {
  const ctx = canvas.getContext("2d");

  const startButton = document.getElementById("gameStartButton");
  const restartButton = document.getElementById("gameRestartButton");
  const status = document.getElementById("canvasStatus");
  const scoreElement = document.getElementById("gameScore");

  let ball;
  let paddle;
  let score = 0;
  let gameRunning = false;
  let gameOver = false;
  let countdown = 0;
let countdownTimer = null;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    if (paddle) {
      paddle.x = Math.min(
        Math.max(paddle.x, paddle.width / 2),
        canvas.width - paddle.width / 2
      );
    }

    draw();
  }

  function createGame() {
    ball = {
      x: canvas.width / 2,
      y: canvas.height / 3,
      radius: 9,
      speedX: 3,
      speedY: 4
    };

    paddle = {
      x: canvas.width / 2,
      y: canvas.height - 25,
      width: 100,
      height: 12
    };

    score = 0;
    gameRunning = false;
    gameOver = false;

    scoreElement.textContent = score;
    status.textContent = "Нажми «Начать игру»";

    draw();
  }

function startGame() {
  if (gameOver) {
    createGame();
  }

  if (gameRunning || countdownTimer) return;

  countdown = 3;
  status.textContent = "Начинаем через " + countdown + "...";

  countdownTimer = setInterval(() => {
    countdown--;

    if (countdown > 0) {
      status.textContent = "Начинаем через " + countdown + "...";
    } else {
      clearInterval(countdownTimer);
      countdownTimer = null;

      gameRunning = true;
      status.textContent = "Игра началась";
    }
  }, 1000);
}

  function update() {
    if (!gameRunning) return;

    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Отскок от левой и правой стен
    if (
      ball.x - ball.radius < 0 ||
      ball.x + ball.radius > canvas.width
    ) {
      ball.speedX *= -1;
    }

    // Отскок от верхней стены
    if (ball.y - ball.radius < 0) {
      ball.speedY *= -1;
    }

    // Проверка столкновения с ракеткой
    const ballBottom = ball.y + ball.radius;
    const paddleTop = paddle.y - paddle.height / 2;

    if (
      ball.speedY > 0 &&
      ballBottom >= paddleTop &&
      ball.y < paddle.y &&
      ball.x >= paddle.x - paddle.width / 2 &&
      ball.x <= paddle.x + paddle.width / 2
    ) {
      ball.speedY *= -1;

      // Направление зависит от места попадания
      const hitPosition =
        (ball.x - paddle.x) / (paddle.width / 2);

      ball.speedX = hitPosition * 5;

      // Постепенно увеличиваем скорость
      ball.speedY *= 1.04;

      score++;
      scoreElement.textContent = score;

      status.textContent = "Отлично! Отбито: " + score;
    }

    // Шарик упал — конец игры
    if (ball.y - ball.radius > canvas.height) {
      gameRunning = false;
      gameOver = true;

      status.textContent =
        "Игра окончена! Твой счёт: " + score;
    }
  }

  function draw() {
    // Очищаем холст
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Рисуем декоративные линии
    ctx.strokeStyle = "rgba(217, 196, 255, 0.08)";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();

    // Рисуем ракетку
    if (paddle) {
      ctx.shadowColor = "#D9C4FF";
      ctx.shadowBlur = 15;

      ctx.fillStyle = "#D9C4FF";

      ctx.beginPath();
      ctx.roundRect(
        paddle.x - paddle.width / 2,
        paddle.y - paddle.height / 2,
        paddle.width,
        paddle.height,
        6
      );

      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Рисуем шарик
    if (ball) {
      ctx.shadowColor = "#D9C4FF";
      ctx.shadowBlur = 20;

      ctx.fillStyle = "#F5EDFF";

      ctx.beginPath();
      ctx.arc(
        ball.x,
        ball.y,
        ball.radius,
        0,
        Math.PI * 2
      );

      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Стартовое сообщение
    if (!gameRunning && !gameOver) {
      ctx.fillStyle = "#A99BBF";
      ctx.font = "16px Arial";
      ctx.textAlign = "center";

      ctx.fillText(
        "Нажми «Начать игру»",
        canvas.width / 2,
        canvas.height / 2
      );
    }

    // Сообщение после проигрыша
    if (gameOver) {
      ctx.fillStyle = "#D9C4FF";
      ctx.font = "bold 22px Arial";
      ctx.textAlign = "center";

      ctx.fillText(
        "Игра окончена",
        canvas.width / 2,
        canvas.height / 2
      );
    }
  }

  function animate() {
    update();
    draw();

    requestAnimationFrame(animate);
  }

  // Управление ракеткой мышью или касанием
  canvas.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();

    paddle.x = event.clientX - rect.left;

    // Не даём ракетке выйти за границы
    paddle.x = Math.max(
      paddle.width / 2,
      Math.min(
        canvas.width - paddle.width / 2,
        paddle.x
      )
    );
  });

  startButton.addEventListener("click", startGame);

  restartButton.addEventListener("click", () => {
    createGame();
    startGame();
  });

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  createGame();
  animate();
}


/* =========================
   WEB WORKER
========================= */

const workerButton = document.getElementById("workerButton");

if (workerButton) {
  const workerInput = document.getElementById("workerInput");
  const workerStatus = document.getElementById("workerStatus");
  const workerResult = document.getElementById("workerResult");

  let worker;

  workerButton.addEventListener("click", () => {
    const number = Number(workerInput.value);

    if (
      !Number.isInteger(number) ||
      number < 1 ||
      number > 100000000
    ) {
      workerStatus.textContent =
        "Введите целое число от 1 до 100 000 000";
      return;
    }

    if (worker) {
      worker.terminate();
    }

    worker = new Worker("worker.js");

    workerStatus.textContent = "Вычисление выполняется...";
    workerResult.textContent = "Ожидание результата";

    worker.onmessage = (event) => {
      if (event.data.success) {
        workerResult.textContent =
          event.data.result.toLocaleString("ru-RU");

        workerStatus.textContent = "Вычисление завершено";
      } else {
        workerStatus.textContent =
          "Ошибка: " + event.data.error;
      }

      worker.terminate();
      worker = null;
    };

    worker.onerror = () => {
      workerStatus.textContent =
        "Произошла ошибка Worker";

      worker.terminate();
      worker = null;
    };

    worker.postMessage(number);
  });
}


/* =========================
   ПРОВЕРКА ОТЗЫВЧИВОСТИ
========================= */

const workerTestButton =
  document.getElementById("workerTestButton");

if (workerTestButton) {
  const workerTestStatus =
    document.getElementById("workerTestStatus");

  workerTestButton.addEventListener("click", () => {
    workerTestStatus.textContent =
      "Интерфейс продолжает работать! JavaScript на странице не заблокирован.";
  });
}
