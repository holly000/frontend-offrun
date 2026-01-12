// MBTI Quiz Script
const questions = [
    { 
        text: "여행지에서 나는?", 
        a: "한적한 벤치에서 혼자 쉬는 것을 선호한다 (I)", 
        b: "활기찬 시장에서 사람들과 어울리는 것을 좋아한다 (E)", 
        score: "EI",
        aValue: "I",
        bValue: "E"
    },
    { 
        text: "휴식 시간을 보내는 방식은?", 
        a: "조용한 카페에서 책을 읽거나 생각에 잠긴다 (I)", 
        b: "친구들과 함께 수다를 떨며 시간을 보낸다 (E)", 
        score: "EI",
        aValue: "I",
        bValue: "E"
    },
    { 
        text: "여행지에서 무엇에 더 관심이 있나요?", 
        a: "실제로 보고 만질 수 있는 구체적인 것들 (S)", 
        b: "장소의 의미와 가능성, 숨겨진 이야기 (N)", 
        score: "SN",
        aValue: "S",
        bValue: "N"
    },
    { 
        text: "새로운 장소를 경험할 때?", 
        a: "현재 이 순간의 감각을 충분히 즐긴다 (S)", 
        b: "이 장소의 잠재력과 미래 가능성을 상상한다 (N)", 
        score: "SN",
        aValue: "S",
        bValue: "N"
    },
    { 
        text: "여행 계획을 세울 때 중요한 것은?", 
        a: "논리적이고 효율적인 일정 (T)", 
        b: "모두가 행복하고 즐거운 분위기 (F)", 
        score: "TF",
        aValue: "T",
        bValue: "F"
    },
    { 
        text: "여행 중 갈등이 생기면?", 
        a: "문제를 객관적으로 분석하여 해결책을 찾는다 (T)", 
        b: "감정을 먼저 배려하고 조화롭게 해결한다 (F)", 
        score: "TF",
        aValue: "T",
        bValue: "F"
    },
    { 
        text: "여행 계획은?", 
        a: "미리 철저하게 계획하고 그대로 따른다 (J)", 
        b: "대략적인 계획만 세우고 상황에 맞춰 바꾼다 (P)", 
        score: "JP",
        aValue: "J",
        bValue: "P"
    },
    { 
        text: "여행 중 새로운 기회가 생기면?", 
        a: "계획한 대로 진행하는 것이 안전하다 (J)", 
        b: "즉흥적으로 새로운 경험을 즐긴다 (P)", 
        score: "JP",
        aValue: "J",
        bValue: "P"
    }
];

// 서울 숨은 명소 데이터 - MBTI 기반 매칭
const seoulPlaces = [
    { name: "성북동 수연산방", mbti: "I", type: "고독한 사색가", desc: "조용한 한옥에서 차와 서예를 즐기는 은둔형 명소", companion: "👤" },
    { name: "문래창작촌", mbti: "E", type: "탐험형 예술가", desc: "옛 공장을 재생한 예술가들의 창작 공간", companion: "👯" },
    { name: "낙산공원 성곽길", mbti: "I", type: "로맨틱 워커", desc: "서울 한양도성의 숨겨진 산책로, 도심 속 힐링 코스", companion: "👩‍❤️‍👨" },
    { name: "우이령길", mbti: "I", type: "자연 명상가", desc: "북한산 자락의 조용한 등산로, 자연 속 명상", companion: "👤" },
    { name: "서촌 이상의 집", mbti: "I", type: "문학적 감성가", desc: "시인 이상이 살았던 집, 문학적 감성을 만나다", companion: "👤" },
    { name: "중림동 약현성당", mbti: "I", type: "역사 탐구자", desc: "서울 최초의 성당, 고즈넉한 역사 속으로", companion: "👩‍❤️‍👨" },
    { name: "부암동 백사실계곡", mbti: "I", type: "자연 힐러", desc: "도심 속 작은 계곡, 물소리를 들으며 힐링", companion: "👤" },
    { name: "항동 철길", mbti: "E", type: "탐험형 워커", desc: "폐선로를 따라 걷는 특별한 산책길", companion: "👯" },
    { name: "서촌 골목길", mbti: "I", type: "은둔형 탐험가", desc: "경복궁 옆 조용한 골목, 시간이 느리게 흐르는 곳", companion: "👩‍❤️‍👨" },
    { name: "성미산 마을", mbti: "I", type: "공동체 사색가", desc: "공동체가 살아있는 작은 마을, 따뜻한 동네", companion: "👨‍👩‍👧‍👦" }
];

let currentIdx = 0;
let userScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

function startQuiz() {
    const startPage = document.getElementById('quiz-start-page');
    const quizPage = document.getElementById('quiz-page');
    
    // Hide start page completely
    startPage.classList.remove('active');
    startPage.style.display = 'none';
    
    // Show quiz page in center
    quizPage.classList.remove('hidden');
    quizPage.style.display = 'flex';
    quizPage.style.alignItems = 'center';
    quizPage.style.justifyContent = 'center';
    quizPage.style.minHeight = 'calc(100vh - 80px)';
    
    showQuestion();
}

function showQuestion() {
    if (currentIdx >= questions.length) {
        showResult();
        return;
    }

    const question = questions[currentIdx];
    const questionText = document.getElementById('question-text');
    const answerButtons = document.getElementById('answer-buttons');
    const progressBar = document.querySelector('#quiz-progress-bar .progress-fill');
    
    // Update progress
    const progress = ((currentIdx + 1) / questions.length) * 100;
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
    
    questionText.textContent = question.text;
    answerButtons.innerHTML = `
        <button class="answer-btn" onclick="selectAnswer('${question.aValue}', '${question.score}')">${question.a}</button>
        <button class="answer-btn" onclick="selectAnswer('${question.bValue}', '${question.score}')">${question.b}</button>
    `;
}

function selectAnswer(value, category) {
    // Calculate score
    userScores[value]++;
    
    currentIdx++;
    showQuestion();
}

function determineMBTI() {
    let mbti = "";
    mbti += userScores.E > userScores.I ? "E" : "I";
    mbti += userScores.S > userScores.N ? "S" : "N";
    mbti += userScores.T > userScores.F ? "T" : "F";
    mbti += userScores.J > userScores.P ? "J" : "P";
    return mbti;
}

function showResult() {
    const mbti = determineMBTI();
    const isExtrovert = userScores.E > userScores.I;
    
    // MBTI 기반으로 서울 숨은 명소 매칭
    // E(활동적)면 탐험형 장소, I(내향적)면 정적인 장소 추천
    let matchedPlace;
    
    if (isExtrovert) {
        // E 타입: 문래창작촌, 항동 철길 같은 탐험형 장소
        matchedPlace = seoulPlaces.find(p => p.mbti === "E") || seoulPlaces[1]; // 문래창작촌
    } else {
        // I 타입: 수연산방, 백사실계곡 같은 정적인 장소
        matchedPlace = seoulPlaces.find(p => p.mbti === "I") || seoulPlaces[0]; // 수연산방
    }
    
    // Save result to localStorage
    const result = {
        mbti: mbti,
        type: matchedPlace.type,
        place: matchedPlace.name,
        desc: matchedPlace.desc
    };
    
    localStorage.setItem('testResult', JSON.stringify(result));
    
    // Redirect to explore page
    window.location.href = 'explore.html';
}

// Auth status is handled by auth.js
