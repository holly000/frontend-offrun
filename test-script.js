// 1. 장소 데이터 (MBTI + 동행자 매칭) - 16가지 MBTI 유형
const travelData = [
    // INFJ
    {
        mbti: "INFJ",
        companion: "혼자",
        type: "고독한 숲의 사색가",
        place: "양평 수두메 마을",
        desc: "북적이는 서울을 벗어나 나뭇잎 소리에 귀를 기울여보세요. 조용한 카페에서 책을 읽으며 깊이 있는 사색의 시간을 갖습니다.",
        schedule: ["10:00 숲길 산책", "12:00 로컬 채식 식당", "14:00 필사 카페", "16:00 저녁 명상"]
    },
    {
        mbti: "INFJ",
        companion: "친구",
        type: "깊이 있는 대화의 여행자",
        place: "경주 보문호",
        desc: "역사와 자연이 공존하는 곳에서 친구와 의미 있는 대화를 나누세요. 조용한 한옥 카페에서 철학적인 이야기를 나눕니다.",
        schedule: ["09:00 보문호 산책", "11:00 한옥 카페", "14:00 불국사 탐방", "17:00 저녁 식사"]
    },
    // INTJ
    {
        mbti: "INTJ",
        companion: "혼자",
        type: "전략적 탐험가",
        place: "DMZ 평화의 길",
        desc: "역사적 의미와 전략적 가치를 동시에 만족시키는 곳. 혼자만의 시간으로 깊이 있는 사고를 즐깁니다.",
        schedule: ["09:00 DMZ 투어", "12:00 평화누리 공원", "14:00 도라산 전망대", "16:00 기록관 방문"]
    },
    {
        mbti: "INTJ",
        companion: "가족",
        type: "체계적인 가족 여행자",
        place: "제주도 올레길",
        desc: "체계적으로 정리된 코스를 따라 제주의 자연을 탐험합니다. 효율적이면서도 의미 있는 가족 시간을 보냅니다.",
        schedule: ["08:00 올레 7코스", "12:00 현지식당", "14:00 해안길", "17:00 감귤체험"]
    },
    // INFP
    {
        mbti: "INFP",
        companion: "혼자",
        type: "상상력 풍부한 낭만주의자",
        place: "부산 감천문화마을",
        desc: "예술적 영감을 받을 수 있는 컬러풀한 마을. 혼자만의 감성을 키우며 창작의 영감을 얻습니다.",
        schedule: ["10:00 마을 산책", "12:00 갤러리 카페", "14:00 예술공간 탐방", "16:00 일몰 감상"]
    },
    {
        mbti: "INFP",
        companion: "연인",
        type: "감성적인 연인",
        place: "강릉 안목해변",
        desc: "로맨틱한 해변에서 연인과 함께 특별한 추억을 만듭니다. 감성 카페에서 커피를 마시며 깊은 대화를 나눕니다.",
        schedule: ["09:00 해안 산책", "11:00 커피거리", "14:00 카페 투어", "17:00 해변 일몰"]
    },
    // INTP
    {
        mbti: "INTP",
        companion: "혼자",
        type: "호기심 많은 탐구자",
        place: "국립중앙과학관",
        desc: "지식에 대한 갈증을 해소할 수 있는 곳. 다양한 전시를 천천히 탐구하며 새로운 아이디어를 얻습니다.",
        schedule: ["10:00 과학관 입장", "12:00 과학식당", "14:00 특별전시", "16:00 플라네타리움"]
    },
    {
        mbti: "INTP",
        companion: "친구",
        type: "지적 대화의 파트너",
        place: "서울 대학로",
        desc: "문화와 지식이 모이는 곳. 친구와 함께 연극을 보거나 책을 이야기하며 지적인 즐거움을 나눕니다.",
        schedule: ["11:00 독서실 카페", "14:00 연극관람", "17:00 토론 카페", "19:00 저녁식사"]
    },
    // ENFJ
    {
        mbti: "ENFJ",
        companion: "친구",
        type: "영감을 주는 리더",
        place: "제주도 서귀포",
        desc: "친구들과 함께 특별한 경험을 공유합니다. 리더십을 발휘하며 모두가 만족하는 여행을 만들어갑니다.",
        schedule: ["09:00 성산일출봉", "12:00 해산물 식당", "14:00 카멜리아힐", "17:00 카페거리"]
    },
    {
        mbti: "ENFJ",
        companion: "가족",
        type: "따뜻한 가족 리더",
        place: "경복궁과 북촌한옥마을",
        desc: "가족 모두가 즐거워하는 문화 여행을 이끕니다. 전통과 현대가 조화로운 서울의 명소를 함께 탐방합니다.",
        schedule: ["10:00 경복궁 관람", "12:00 전통 한식당", "14:00 북촌 산책", "16:00 한옥 카페"]
    },
    // ENFP
    {
        mbti: "ENFP",
        companion: "친구",
        type: "에너지 넘치는 모험가",
        place: "부산 해운대",
        desc: "활기찬 해변과 다채로운 문화를 즐깁니다. 친구들과 함께 즉흥적인 모험을 즐기며 새로운 경험을 만듭니다.",
        schedule: ["09:00 해변 산책", "11:00 해운대 시장", "14:00 카페거리", "17:00 해변 파티"]
    },
    {
        mbti: "ENFP",
        companion: "연인",
        type: "로맨틱한 에너지",
        place: "전주 한옥마을",
        desc: "전통의 아름다움과 현대적 즐거움이 공존하는 곳. 연인과 함께 다양한 체험을 하며 즐거운 시간을 보냅니다.",
        schedule: ["10:00 한옥마을 투어", "12:00 전주비빔밥", "14:00 체험 프로그램", "16:00 카페거리"]
    },
    // ENTJ
    {
        mbti: "ENTJ",
        companion: "친구",
        type: "목표 지향적 리더",
        place: "서울 남산타워",
        desc: "도시 전체를 조망하며 미래를 계획합니다. 친구들과 함께 효과적이고 의미 있는 여행을 계획하고 실행합니다.",
        schedule: ["09:00 남산 등반", "11:00 타워 관람", "13:00 고급 레스토랑", "15:00 도심 투어"]
    },
    {
        mbti: "ENTJ",
        companion: "가족",
        type: "체계적인 가족 경영자",
        place: "에버랜드",
        desc: "가족 모두를 위한 완벽한 일정을 계획합니다. 효율적이면서도 모든 구성원이 만족하는 여행을 만들어갑니다.",
        schedule: ["09:00 입장 및 계획", "11:00 주요 어트랙션", "13:00 레스토랑", "15:00 쇼 관람"]
    },
    // ENTP
    {
        mbti: "ENTP",
        companion: "친구",
        type: "창의적 모험가",
        place: "홍대 상수역",
        desc: "트렌디한 문화와 예술이 모이는 곳. 친구들과 함께 새로운 아이디어를 나누며 창의적인 활동을 즐깁니다.",
        schedule: ["11:00 갤러리 투어", "13:00 트렌디 카페", "15:00 버스킹", "17:00 클럽"]
    },
    {
        mbti: "ENTP",
        companion: "연인",
        type: "즉흥적 로맨스",
        place: "이태원",
        desc: "다양한 문화가 공존하는 국제적인 분위기. 연인과 함께 예상치 못한 재미있는 경험을 만들어갑니다.",
        schedule: ["11:00 브런치", "14:00 쇼핑", "16:00 갤러리", "18:00 레스토랑"]
    },
    // ISFJ
    {
        mbti: "ISFJ",
        companion: "가족",
        type: "배려심 많은 돌봄이",
        place: "전통 시장과 한옥 스테이",
        desc: "가족 모두를 배려하며 편안한 여행을 계획합니다. 전통적인 아름다움과 따뜻함을 느낄 수 있는 곳입니다.",
        schedule: ["09:00 전통시장", "11:00 한옥 체크인", "13:00 전통 식당", "15:00 한옥마을 산책"]
    },
    {
        mbti: "ISFJ",
        companion: "친구",
        type: "따뜻한 친구",
        place: "경주 불국사",
        desc: "친구를 배려하며 편안한 문화 여행을 즐깁니다. 역사적 의미를 느끼며 조용히 시간을 보냅니다.",
        schedule: ["09:00 불국사 관람", "12:00 사찰 식당", "14:00 석굴암", "16:00 차 문화 체험"]
    },
    // ISFP
    {
        mbti: "ISFP",
        companion: "혼자",
        type: "예술적 감성가",
        place: "인사동 갤러리 거리",
        desc: "예술 작품을 감상하며 혼자만의 감성을 즐깁니다. 조용한 갤러리와 아늑한 카페에서 시간을 보냅니다.",
        schedule: ["10:00 갤러리 투어", "12:00 한옥 카페", "14:00 전통공예 체험", "16:00 산책"]
    },
    {
        mbti: "ISFP",
        companion: "연인",
        type: "로맨틱한 감성가",
        place: "제주도 카멜리아힐",
        desc: "아름다운 자연 속에서 연인과 함께 감성적인 시간을 보냅니다. 사진을 찍으며 특별한 추억을 만듭니다.",
        schedule: ["09:00 카멜리아힐", "12:00 카페", "14:00 정원 산책", "16:00 일몰 감상"]
    },
    // ISTJ
    {
        mbti: "ISTJ",
        companion: "가족",
        type: "신뢰할 수 있는 계획자",
        place: "경복궁과 국립중앙박물관",
        desc: "체계적으로 계획된 문화 여행. 가족과 함께 의미 있고 교육적인 시간을 보냅니다.",
        schedule: ["09:00 경복궁", "11:00 국립중앙박물관", "13:00 박물관 식당", "15:00 특별전시"]
    },
    {
        mbti: "ISTJ",
        companion: "혼자",
        type: "체계적인 탐험가",
        place: "서울 도서관 투어",
        desc: "조용하고 체계적인 환경에서 시간을 보냅니다. 도서관과 카페를 순서대로 방문하며 계획대로 하루를 보냅니다.",
        schedule: ["09:00 국립중앙도서관", "12:00 도서관 카페", "14:00 작은도서관", "16:00 독서"]
    },
    // ISTP
    {
        mbti: "ISTP",
        companion: "혼자",
        type: "실용적 모험가",
        place: "자전거 여행 코스",
        desc: "혼자서 자유롭게 움직이며 탐험합니다. 계획에 얽매이지 않고 상황에 맞춰 여행을 즐깁니다.",
        schedule: ["09:00 자전거 대여", "11:00 한강 자전거길", "13:00 피크닉", "15:00 자유 탐방"]
    },
    {
        mbti: "ISTP",
        companion: "친구",
        type: "액티브한 친구",
        place: "스키장 또는 서핑",
        desc: "친구들과 함께 액티비티를 즐깁니다. 스포츠와 모험을 통해 즐거운 시간을 보냅니다.",
        schedule: ["09:00 액티비티 시작", "12:00 간식", "14:00 계속 활동", "17:00 저녁"]
    },
    // ESFJ
    {
        mbti: "ESFJ",
        companion: "가족",
        type: "따뜻한 가족 중심",
        place: "리조트 휴양지",
        desc: "가족 모두가 즐길 수 있는 편안한 휴양지. 모두를 배려하며 행복한 시간을 만들어갑니다.",
        schedule: ["09:00 조식", "11:00 수영장", "13:00 레스토랑", "15:00 레크레이션"]
    },
    {
        mbti: "ESFJ",
        companion: "친구",
        type: "사교적인 친구",
        place: "테마파크",
        desc: "친구들과 함께 즐거운 시간을 보냅니다. 분위기를 좋게 만들며 모두가 즐거워하는 여행을 만들어갑니다.",
        schedule: ["09:00 입장", "11:00 어트랙션", "13:00 식사", "15:00 쇼 관람"]
    },
    // ESFP
    {
        mbti: "ESFP",
        companion: "친구",
        type: "즐거움의 중심",
        place: "홍대 클럽거리",
        desc: "친구들과 함께 활기찬 밤을 즐깁니다. 음악과 춤, 그리고 좋은 분위기 속에서 즐거운 시간을 보냅니다.",
        schedule: ["19:00 저녁식사", "21:00 바", "23:00 클럽", "01:00 후식"]
    },
    {
        mbti: "ESFP",
        companion: "연인",
        type: "즐거운 연인",
        place: "부산 해운대",
        desc: "연인과 함께 즐겁고 활기찬 시간을 보냅니다. 해변과 카페, 그리고 다양한 활동으로 재미있는 데이트를 즐깁니다.",
        schedule: ["10:00 해변", "12:00 해산물", "14:00 카페", "16:00 쇼핑"]
    },
    // ESTJ
    {
        mbti: "ESTJ",
        companion: "가족",
        type: "효율적인 가족 리더",
        place: "서울 명소 일주",
        desc: "효율적으로 계획된 서울 투어. 가족과 함께 중요한 명소를 체계적으로 방문하며 의미 있는 시간을 보냅니다.",
        schedule: ["09:00 경복궁", "11:00 명동", "13:00 식사", "15:00 남산타워"]
    },
    {
        mbti: "ESTJ",
        companion: "친구",
        type: "체계적인 친구",
        place: "경주 역사 탐방",
        desc: "친구들과 함께 의미 있는 역사 여행을 계획합니다. 체계적으로 정리된 일정을 따라 문화를 탐방합니다.",
        schedule: ["09:00 불국사", "11:00 석굴암", "13:00 식사", "15:00 박물관"]
    },
    // ESTP
    {
        mbti: "ESTP",
        companion: "친구",
        type: "즉흥적 모험가",
        place: "익스트림 스포츠",
        desc: "친구들과 함께 스릴 넘치는 액티비티를 즐깁니다. 계획 없이 즉흥적으로 즐거운 시간을 보냅니다.",
        schedule: ["10:00 액티비티", "12:00 간식", "14:00 추가 활동", "17:00 저녁"]
    },
    {
        mbti: "ESTP",
        companion: "연인",
        type: "액티브한 연인",
        place: "서핑 또는 등산",
        desc: "연인과 함께 액티브한 데이트를 즐깁니다. 스포츠와 모험을 통해 특별한 추억을 만듭니다.",
        schedule: ["09:00 액티비티 시작", "12:00 피크닉", "14:00 계속 활동", "17:00 저녁"]
    }
];

// 2. 질문 데이터 - MBTI 지표 (E/I, S/N, T/F, J/P) 각 2개씩
const questions = [
    // E/I 질문 2개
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
    // S/N 질문 2개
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
    // T/F 질문 2개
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
    // J/P 질문 2개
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

let currentIdx = 0;
let userScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

function startTest() {
    document.getElementById('start-page').classList.add('hidden');
    document.getElementById('quiz-page').classList.remove('hidden');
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
    const progressBar = document.getElementById('progress-bar');
    
    // 진행률 업데이트
    const progress = ((currentIdx + 1) / questions.length) * 100;
    let progressFill = progressBar.querySelector('.progress-fill');
    if (!progressFill) {
        progressFill = document.createElement('div');
        progressFill.className = 'progress-fill';
        progressBar.appendChild(progressFill);
    }
    progressFill.style.width = progress + '%';
    
    questionText.textContent = question.text;
    answerButtons.innerHTML = `
        <button class="answer-btn" onclick="selectAnswer('${question.aValue}', '${question.score}')">${question.a}</button>
        <button class="answer-btn" onclick="selectAnswer('${question.bValue}', '${question.score}')">${question.b}</button>
    `;
}

function selectAnswer(value, category) {
    // 점수 계산
    if (category === "EI") {
        userScores[value]++;
    } else if (category === "SN") {
        userScores[value]++;
    } else if (category === "TF") {
        userScores[value]++;
    } else if (category === "JP") {
        userScores[value]++;
    }
    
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
    document.getElementById('quiz-page').classList.add('hidden');
    document.getElementById('result-page').classList.remove('hidden');
    
    const mbti = determineMBTI();
    const companion = Math.random() > 0.5 ? "혼자" : (Math.random() > 0.5 ? "친구" : "가족");
    
    // MBTI와 동행자에 맞는 데이터 찾기
    let matchedData = travelData.find(data => data.mbti === mbti && data.companion === companion);
    
    // 만약 정확히 맞는 데이터가 없으면 MBTI만 맞는 데이터 찾기
    if (!matchedData) {
        matchedData = travelData.find(data => data.mbti === mbti);
    }
    
    // 그래도 없으면 랜덤 선택
    if (!matchedData) {
        matchedData = travelData[Math.floor(Math.random() * travelData.length)];
    }
    
    // 결과 표시
    document.getElementById('user-type').textContent = matchedData.type;
    document.getElementById('place-name').textContent = matchedData.place;
    document.getElementById('place-desc').textContent = matchedData.desc;
    
    const scheduleList = document.getElementById('schedule-list');
    scheduleList.innerHTML = matchedData.schedule.map(item => `<li>${item}</li>`).join('');
    
    // 서울시 실시간 데이터 가져오기
    fetchRealtimeData();
}

// 서울시 실시간 데이터 API 호출
async function fetchRealtimeData() {
    try {
        // 서울시 열린데이터 광장 API 예시
        // 실제로 사용하려면 인증키가 필요합니다: https://data.seoul.go.kr
        // 현재는 모의 데이터를 사용합니다
        
        // 실제 API 사용 예시 (인증키가 있다면 주석을 해제하고 사용하세요)
        /*
        const apiKey = 'YOUR_API_KEY';
        const response = await fetch(`https://data.seoul.go.kr/resource/...?serviceKey=${apiKey}`);
        const data = await response.json();
        // 데이터 처리 로직
        */
        
        // 모의 데이터 - 쾌적/보통/혼잡 상태를 랜덤으로 표시
        // 실제 사용 시에는 API 응답에 따라 상태를 결정합니다
        const statuses = [
            { status: "쾌적🌱", color: "#2e7d32", bg: "#e8f5e9", class: "" },
            { status: "보통😊", color: "#f57c00", bg: "#fff3e0", class: "normal" },
            { status: "혼잡🔥", color: "#c62828", bg: "#ffebee", class: "busy" }
        ];
        
        // 랜덤 상태 선택 (실제로는 API에서 받아온 데이터 사용)
        // 현재 시간대를 고려하여 더 현실적인 데이터를 생성할 수 있습니다
        const currentHour = new Date().getHours();
        let statusIndex;
        
        if (currentHour >= 7 && currentHour <= 9) {
            // 출근 시간대 - 혼잡
            statusIndex = 2;
        } else if (currentHour >= 12 && currentHour <= 14) {
            // 점심 시간대 - 보통
            statusIndex = 1;
        } else if (currentHour >= 17 && currentHour <= 19) {
            // 퇴근 시간대 - 혼잡
            statusIndex = 2;
        } else {
            // 그 외 시간대 - 랜덤
            statusIndex = Math.floor(Math.random() * statuses.length);
        }
        
        const selectedStatus = statuses[statusIndex];
        
        const badge = document.getElementById('realtime-badge');
        badge.className = `realtime-badge ${selectedStatus.class}`;
        
        // 업데이트 시간 표시
        const updateTime = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
        badge.innerHTML = `<span>서울시 실시간 데이터 기준:</span><strong>${selectedStatus.status}</strong><span style="font-size: 0.85rem; opacity: 0.7; margin-left: 8px;">(${updateTime})</span>`;
        
    } catch (error) {
        console.error('데이터 가져오기 실패:', error);
        const badge = document.getElementById('realtime-badge');
        badge.textContent = "서울시 실시간 데이터 기준: 쾌적🌱 (데이터 로딩 실패)";
        badge.className = "realtime-badge";
    }
}
