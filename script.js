/**
 * 베이커리 미니 타겟 게임 Logic
 * 수정 사항: 등장 간격을 0.5s ~ 1s 사이의 랜덤 시간으로 변경
 */

const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score-value');
const timeLeftDisplay = document.getElementById('time-left');
const startBtn = document.getElementById('start-btn');
const gameBoard = document.getElementById('game-board');

let score = 0;
let timeLeft = 10;
let gameInterval;
let breadTimeout; // 다음 빵 등장을 제어할 변수
let isPlaying = false;

// 빵 설정: 일반 빵은 1점, 식빵은 10점
const breads = [
    { icon: '🥐', points: 1 }, // 소라빵
    { icon: '🧁', points: 1 }, // 마카롱(컵케이크)
    { icon: '🍞', points: 10 } // 식빵 (보너스!)
];

// 게임 시작 함수
function startGame() {
    if (isPlaying) return;
    
    // 1. 게임 상태 초기화
    score = 0;
    timeLeft = 10;
    scoreDisplay.textContent = score;
    timeLeftDisplay.textContent = timeLeft;
    isPlaying = true;
    startBtn.disabled = true;
    target.classList.remove('hidden');

    // 2. 1초마다 남은 시간 감소
    gameInterval = setInterval(() => {
        timeLeft--;
        timeLeftDisplay.textContent = timeLeft;
        if (timeLeft <= 0) endGame();
    }, 1000);

    // 3. 빵 등장 루프 시작
    spawnBread();
}

// 빵을 랜덤한 시간에 생성하는 함수
function spawnBread() {
    if (!isPlaying) return;

    // 위치와 종류 변경
    moveTarget();

    // 500ms(0.5초)에서 1000ms(1초) 사이의 랜덤 시간 계산
    const minDelay = 500;
    const maxDelay = 1000;
    const randomDelay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

    // 계산된 랜덤 시간이 지난 후 다시 spawnBread를 실행 (재귀적 호출)
    breadTimeout = setTimeout(spawnBread, randomDelay);
}

// 빵의 위치와 모양을 무작위로 설정하는 함수
function moveTarget() {
    const boardWidth = gameBoard.clientWidth - 60;
    const boardHeight = gameBoard.clientHeight - 60;

    // 보드 내 랜덤 좌표
    const randomX = Math.floor(Math.random() * boardWidth);
    const randomY = Math.floor(Math.random() * boardHeight);

    // 빵 종류 랜덤 선택
    const randomBread = breads[Math.floor(Math.random() * breads.length)];

    // DOM 업데이트
    target.style.left = `${randomX}px`;
    target.style.top = `${randomY}px`;
    target.textContent = randomBread.icon;
    target.dataset.points = randomBread.points; // 점수 데이터 저장
}

// 빵 클릭(다운) 이벤트
target.addEventListener('mousedown', (e) => {
    if (!isPlaying) return;

    // 클릭한 빵의 점수 합산
    const points = parseInt(target.dataset.points);
    score += points;
    scoreDisplay.textContent = score;

    // 클릭 피드백: 잠시 사라졌다가 다시 나타남
    target.classList.add('hidden');
    
    // 만약 식빵(10점)을 잡았다면 시각적으로 강조될 수 있게 처리
    if (points === 10) {
        console.log("보너스 득점!");
    }

    setTimeout(() => {
        if(isPlaying) target.classList.remove('hidden');
    }, 50); // 아주 짧게 숨겼다 나타냄
});

// 게임 종료 함수
function endGame() {
    isPlaying = false;
    clearInterval(gameInterval); // 시간 카운트 중지
    clearTimeout(breadTimeout);  // 빵 생성 예약 취소
    
    target.classList.add('hidden');
    startBtn.disabled = false;
    
    // 템플릿 리터럴을 사용해 결과 알림
    alert(`시간 종료! 🍞\n나의 최종 점수: ${score}점`);
}

// 버튼 클릭 시 게임 시작
startBtn.addEventListener('click', startGame);