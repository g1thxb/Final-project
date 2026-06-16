// 현재 유저의 2차원 위치 상태 좌표 (0부터 시작)
let currentX = 0; // 가로 인덱스 (행성/은하 종류)
let currentY = 0; // 세로 인덱스 (0: 행성 차원, 1: 은하 차원)

// 각 층별 최대 아이템 개수 정의
const maxItems = {
    0: 10, // 행성 차원 아이템 4개 (지구, 화성, 목성, 토성)
    1: 6  // 은하 차원 아이템 3개 (우리은하, 안드로메다, 블랙홀)
};

const universeGrid = document.querySelector('.universe-grid');
const wrappers = document.querySelectorAll('.space-wrapper');
const btnUp = document.getElementById('btn-up');
const btnDown = document.getElementById('btn-down');

// 화면을 실제 움직여주는 업데이트 함수
function updateUniverseView() {
    // 1. 세로축(차원) 이동: Y 상태에 따라 grid를 위아래로 움직임
    let translateY = currentY * 100; // 0층이면 0%, 1층이면 100% 만큼 밀어 올림
    universeGrid.style.transform = `translateY(${translateY}vh)`;

    // 2. 가로축(행성) 이동: 현재 층의 wrapper를 왼쪽으로 밀어줌
    wrappers.forEach((wrapper, index) => {
        // level-planet은 index 1, level-galaxy는 index 0에 매칭됨을 반영
        let levelIndex = index === 0 ? 1 : 0; 
        
        if (levelIndex === currentY) {
            let translateX = currentX * 100;
            wrapper.style.transform = `translateX(-${translateX}vw)`;
        }
    });

    // 버튼 활성화/비활성화 시각적 처리
    btnUp.style.opacity = currentY === 1 ? '0.3' : '1';
    btnDown.style.opacity = currentY === 0 ? '0.3' : '1';
}

// [좌/우 제어] 마우스 휠 스크롤 이벤트 바인딩
window.addEventListener('wheel', (e) => {
    // 스크롤 방향 판별 (deltaY가 양수면 아래로 스크롤 = 다음 행성으로)
    if (e.deltaY > 0) {
        if (currentX < maxItems[currentY] - 1) {
            currentX++;
        }
    } else { // 위로 스크롤 = 이전 행성으로
        if (currentX > 0) {
            currentX--;
        }
    }
    updateUniverseView();
});

// [위/아래 제어] 버튼 클릭 이벤트 바인딩
btnUp.addEventListener('click', () => {
    if (currentY < 1) {
        currentY++;
        // 차원이 바뀔 때 가로 위치가 삐져나가지 않도록 새 차원의 최대치에 맞춤
        if (currentX >= maxItems[currentY]) {
            currentX = maxItems[currentY] - 1;
        }
        updateUniverseView();
    }
});

btnDown.addEventListener('click', () => {
    if (currentY > 0) {
        currentY--;
        if (currentX >= maxItems[currentY]) {
            currentX = maxItems[currentY] - 1;
        }
        updateUniverseView();
    }
});

// 초기 화면 세팅
updateUniverseView();

// ==========================================
// 정보창(Modal) 제어 기능 추가 (설명글 포함)
// ==========================================
const modal = document.getElementById('cosmic-modal');
const modalTitle = document.getElementById('modal-title');
const modalSize = document.getElementById('modal-size');
const modalDesc = document.getElementById('modal-desc'); // 💡 요소 추가
const closeBtn = document.querySelector('.close-btn');

// 모든 행성/은하 클릭 이벤트 부여
document.querySelectorAll('.cosmic-body').forEach(body => {
    body.addEventListener('click', () => {
        // HTML data- 속성에서 값 전부 읽어오기
        const name = body.getAttribute('data-name');
        const size = body.getAttribute('data-size');
        const desc = body.getAttribute('data-desc'); // 💡 설명 읽기

        // 정보창 내용 교체
        modalTitle.textContent = name;
        modalSize.textContent = `크기: ${size}`;
        modalDesc.textContent = desc; // 💡 설명 매칭

        // 정보창 딱 띄우기
        modal.classList.add('active');
    });
});

// X 버튼 누르면 정보창 닫기
closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

// 어두운 바깥 배경 클릭해도 정보창 닫기
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// 화면을 실제 움직여주는 업데이트 함수
function updateUniverseView() {
    // 💡 [안전장치 추가] 층 이동 시 가로축(X)이 은하층의 최대 개수를 넘지 않도록 방지
    // 만약 은하층(1층)으로 갈 때 현재 X가 3 이상이면, 은하층의 마지막 인덱스인 2로 강제 조정합니다.
    if (currentX >= maxItems[currentY]) {
        currentX = maxItems[currentY] - 1;
    }

    // 1. 세로축(차원) 이동: Y 상태에 따라 grid를 위아래로 움직임
    let translateY = currentY * 100; // 0층이면 0%, 1층이면 100% 만큼 밀어 올림
    universeGrid.style.transform = `translateY(${translateY}vh)`; //

    // 2. 가로축(행성) 이동: 현재 층의 wrapper를 왼쪽으로 밀어줌
    wrappers.forEach((wrapper, index) => { //
        // level-planet은 index 1, level-galaxy는 index 0에 매칭됨을 반영
        let levelIndex = index === 0 ? 1 : 0;  //
        
        if (levelIndex === currentY) { //
            let translateX = currentX * 100; //
            wrapper.style.transform = `translateX(-${translateX}vw)`; //
        }
    }); //

    // 버튼 활성화/비활성화 시각적 처리
    btnUp.style.opacity = currentY === 1 ? '0.3' : '1'; //
    btnDown.style.opacity = currentY === 0 ? '0.3' : '1'; //

    // 🏷️ 층수(currentY)에 따라 상단 대제목 실시간 변경
    const mainTitle = document.querySelector('.main-title');
    if (currentY === 1) {
        mainTitle.textContent = '우리은하'; // 은하 차원일 때 제목
    } else {
        mainTitle.textContent = '태양계';   // 행성 차원일 때 제목
    }
}