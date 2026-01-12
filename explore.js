// 서울 숨은 명소 데이터 - 주소, 전화번호, 휴무일 포함
const placesData = [
    {
        id: 1,
        name: "성북동 수연산방",
        category: "Culture",
        companion: "👤",
        mainImage: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "조용한 한옥에서 차와 서예를 즐기는 은둔형 명소",
        detailDesc: "성북동 골목 깊숙이 자리한 수연산방은 현대의 소란함에서 벗어나 전통 차 문화와 서예를 체험할 수 있는 조용한 공간입니다. 한옥의 아늑한 분위기 속에서 차 한 잔과 함께 마음을 정리할 수 있는 곳으로, 혼자만의 시간을 보내기에 완벽합니다.",
        address: "서울특별시 성북구 성북로26길 8",
        phone: "02-3673-1690",
        closedDay: "월요일",
        mbti: "I"
    },
    {
        id: 2,
        name: "문래창작촌",
        category: "Culture",
        companion: "👯",
        mainImage: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80",
        status: "Normal😊",
        statusClass: "normal",
        shortDesc: "옛 공장을 재생한 예술가들의 창작 공간",
        detailDesc: "문래동의 옛 공장 지대를 예술가들의 작업실과 갤러리로 재탄생시킨 창작촌입니다. 독특한 인테리어의 카페와 갤러리, 공방이 어우러져 있어 친구들과 함께 탐험하며 예술적 영감을 받을 수 있습니다. 주말에는 다양한 전시와 워크숍이 열립니다.",
        address: "서울특별시 영등포구 도림로 433",
        phone: "02-2633-5566",
        closedDay: "매장별 상이",
        mbti: "E"
    },
    {
        id: 3,
        name: "낙산공원 성곽길",
        category: "Park",
        companion: "👩‍❤️‍👨",
        mainImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "서울 한양도성의 숨겨진 산책로, 도심 속 힐링 코스",
        detailDesc: "낙산공원을 따라 이어지는 한양도성 성곽길은 도심 속에서도 자연을 만끽할 수 있는 특별한 산책 코스입니다. 커플들이 함께 걷기 좋은 조용한 길로, 계절마다 다른 풍경을 선사합니다. 특히 일몰 시간대의 전경이 아름답습니다.",
        address: "서울특별시 종로구 낙산길 41",
        phone: "02-2148-2833",
        closedDay: "연중무휴",
        mbti: "I"
    },
    {
        id: 4,
        name: "우이령길",
        category: "Park",
        companion: "👤",
        mainImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "북한산 자락의 조용한 등산로, 자연 속 명상",
        detailDesc: "우이동에서 북한산으로 이어지는 조용한 등산로입니다. 대중적인 등산 코스에서 벗어나 혼자만의 시간을 갖고 싶을 때 찾는 곳입니다. 숲 속을 따라 걷다 보면 도시의 소음이 모두 사라지고 자연의 소리만 들립니다.",
        address: "서울특별시 강북구 우이동",
        phone: "02-901-2129",
        closedDay: "연중무휴",
        mbti: "I"
    },
    {
        id: 5,
        name: "서촌 이상의 집",
        category: "Historic",
        companion: "👤",
        mainImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "시인 이상이 살았던 집, 문학적 감성을 만나다",
        detailDesc: "서촌 골목길에 위치한 시인 이상의 생가입니다. 작은 한옥 안에서 이상의 문학 세계를 엿볼 수 있으며, 조용한 분위기 속에서 문학적 영감을 받을 수 있습니다. 주변 골목길도 한적하고 아름다워 혼자 산책하기 좋습니다.",
        address: "서울특별시 종로구 옥인동 45-18",
        phone: "02-2148-1822",
        closedDay: "월요일",
        mbti: "I"
    },
    {
        id: 6,
        name: "중림동 약현성당",
        category: "Historic",
        companion: "👩‍❤️‍👨",
        mainImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "서울 최초의 성당, 고즈넉한 역사 속으로",
        detailDesc: "1886년에 건립된 서울 최초의 천주교 성당입니다. 붉은 벽돌로 지어진 고딕 양식의 건물은 시간이 멈춘 듯한 고즈넉한 분위기를 자아냅니다. 성당 주변의 조용한 골목길은 커플들이 함께 걷기 좋은 로맨틱한 공간입니다.",
        address: "서울특별시 중구 만리재로 74",
        phone: "02-313-1711",
        closedDay: "연중무휴",
        mbti: "I"
    },
    {
        id: 7,
        name: "부암동 백사실계곡",
        category: "Park",
        companion: "👤",
        mainImage: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "도심 속 작은 계곡, 물소리를 들으며 힐링",
        detailDesc: "부암동 깊숙이 위치한 작은 계곡으로, 도심 속에서도 자연의 소리를 들을 수 있는 특별한 곳입니다. 여름에는 시원한 계곡물을, 가을에는 단풍을 감상할 수 있습니다. 사람들이 많이 찾지 않는 조용한 곳으로, 혼자만의 평온한 시간을 보내기에 완벽합니다.",
        address: "서울특별시 종로구 부암동",
        phone: "02-2148-2833",
        closedDay: "연중무휴",
        mbti: "I"
    },
    {
        id: 8,
        name: "항동 철길",
        category: "Park",
        companion: "👯",
        mainImage: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80",
        status: "Normal😊",
        statusClass: "normal",
        shortDesc: "폐선로를 따라 걷는 특별한 산책길",
        detailDesc: "옛 철길을 산책로로 재탄생시킨 독특한 공간입니다. 친구들과 함께 걷기 좋은 길로, 철길을 따라 걷다 보면 어디선가 기차가 지나갈 것 같은 상상을 하게 됩니다. 주변에는 작은 카페와 공원이 있어 산책 후 휴식을 취할 수 있습니다.",
        address: "서울특별시 구로구 항동",
        phone: "02-860-2114",
        closedDay: "연중무휴",
        mbti: "E"
    },
    {
        id: 9,
        name: "서촌 골목길",
        category: "Culture",
        companion: "👩‍❤️‍👨",
        mainImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "경복궁 옆 조용한 골목, 시간이 느리게 흐르는 곳",
        detailDesc: "경복궁 서쪽에 위치한 서촌은 북촌보다 덜 알려진 조용한 골목길입니다. 작은 갤러리, 독립 서점, 아늑한 카페들이 숨어있어 커플들이 함께 탐험하기 좋습니다. 주말에도 한적한 분위기를 유지하는 곳입니다.",
        address: "서울특별시 종로구 옥인동",
        phone: "02-2148-1822",
        closedDay: "매장별 상이",
        mbti: "I"
    },
    {
        id: 10,
        name: "성미산 마을",
        category: "Culture",
        companion: "👨‍👩‍👧‍👦",
        mainImage: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
        status: "Relaxed🌱",
        statusClass: "quiet",
        shortDesc: "공동체가 살아있는 작은 마을, 따뜻한 동네",
        detailDesc: "성미산 자락에 위치한 작은 마을로, 지역 주민들이 함께 만들어가는 공동체 문화가 살아있습니다. 작은 카페와 공방, 마을 도서관이 있어 가족 단위로 방문하기 좋습니다. 대형 상업지구의 번잡함 대신, 작지만 따뜻한 마을의 정을 느낄 수 있습니다.",
        address: "서울특별시 마포구 성미산로",
        phone: "02-3153-1114",
        closedDay: "매장별 상이",
        mbti: "I"
    }
];

// DOM Elements
const placesGrid = document.getElementById('placesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const companionFilterButtons = document.querySelectorAll('.companion-filter-btn');
const modal = document.getElementById('detailModal');
const closeModal = document.getElementById('closeModal');
const modalImage = document.getElementById('modalImage');
const modalStatus = document.getElementById('modalStatus');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const reviewText = document.getElementById('reviewText');
const saveReviewBtn = document.getElementById('saveReviewBtn');
const reviewsContainer = document.getElementById('reviews-container');
const userGreeting = document.getElementById('user-greeting');

let currentFilter = 'all';
let currentCompanionFilter = 'all';
let currentPlaceId = null;

// Check for test result and URL hash
window.addEventListener('DOMContentLoaded', function() {
    checkTestResult();
    // Auth status is handled by auth.js
    renderPlaces(currentFilter, currentCompanionFilter);
    
    // Check for place hash in URL
    const hash = window.location.hash;
    if (hash && hash.startsWith('#place-')) {
        const placeId = parseInt(hash.replace('#place-', ''));
        const place = placesData.find(p => p.id === placeId);
        if (place) {
            setTimeout(() => openModal(place), 500);
        }
    }
});

function checkTestResult() {
    const testResult = localStorage.getItem('testResult');
    if (testResult) {
        const result = JSON.parse(testResult);
        showTestResult(result);
        localStorage.removeItem('testResult'); // Clear after showing
    }
}

function showTestResult(result) {
    const resultSection = document.getElementById('test-result-section');
    const resultInfo = document.getElementById('result-place-info');
    
    // Find matching place from placesData
    const matchedPlace = placesData.find(p => p.name === result.place);
    
    resultInfo.innerHTML = `
        <p><strong>${result.place}</strong></p>
        <p>${result.desc}</p>
        <p style="margin-top: 10px; font-size: 0.9rem;">당신의 여행 타입: ${result.type}</p>
        <p style="margin-top: 15px; padding: 12px; background: rgba(255, 255, 255, 0.2); border-radius: 8px; font-size: 0.9rem;">
            이곳은 현재 <strong>[지오비전 퍼즐]</strong> 기준 주변보다 <strong>40% 한적한</strong> 플랜 B 장소입니다.
        </p>
    `;
    
    resultSection.classList.remove('hidden');
    
    // Highlight matching place card
    setTimeout(() => {
        highlightPlace(result.place);
    }, 100);
}

function highlightPlace(placeName) {
    const cards = document.querySelectorAll('.place-card');
    cards.forEach(card => {
        const nameElement = card.querySelector('.card-name');
        if (nameElement && nameElement.textContent === placeName) {
            card.classList.add('highlighted');
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}

function closeResultSection() {
    document.getElementById('test-result-section').classList.add('hidden');
}

// LocalStorage functions
function getSavedPlaces() {
    const saved = localStorage.getItem('planBList');
    return saved ? JSON.parse(saved) : [];
}

function savePlace(placeId) {
    const saved = getSavedPlaces();
    if (!saved.includes(placeId)) {
        saved.push(placeId);
        localStorage.setItem('planBList', JSON.stringify(saved));
    }
}

function removePlace(placeId) {
    const saved = getSavedPlaces();
    const filtered = saved.filter(id => id !== placeId);
    localStorage.setItem('planBList', JSON.stringify(filtered));
}

function isPlaceSaved(placeId) {
    const saved = getSavedPlaces();
    return saved.includes(placeId);
}

// Fetch real-time crowdedness data from Seoul API
async function fetchCrowdednessStatus(placeId) {
    try {
        // 서울시 열린데이터광장 API - AREA_CONGEST_LVL
        // 실제 API 키가 필요합니다: http://openapi.seoul.go.kr:8088/{YOUR_API_KEY}/json/AREA_CONGEST_LVL/1/5/
        // 현재는 모의 데이터를 사용합니다
        
        // 실제 API 사용 예시 (API 키가 있다면 주석을 해제하고 사용하세요)
        /*
        const API_KEY = 'YOUR_API_KEY';
        const response = await fetch(`http://openapi.seoul.go.kr:8088/${API_KEY}/json/AREA_CONGEST_LVL/1/5/`);
        const data = await response.json();
        
        if (data.AREA_CONGEST_LVL && data.AREA_CONGEST_LVL.row) {
            const areaData = data.AREA_CONGEST_LVL.row[0];
            const congestLevel = areaData.CONGEST_LVL;
            
            // 혼잡도 레벨에 따른 변환
            if (congestLevel === '원활' || congestLevel === '여유') {
                return { status: "Relaxed🌱", statusClass: "quiet", level: "원활" };
            } else if (congestLevel === '보통' || congestLevel === '보통정도') {
                return { status: "Normal😊", statusClass: "normal", level: "보통" };
            } else {
                return { status: "Crowded🔥", statusClass: "busy", level: "혼잡" };
            }
        }
        */
        
        // 모의 데이터 - 시간대별 혼잡도
        const currentHour = new Date().getHours();
        const dayOfWeek = new Date().getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        
        if ((currentHour >= 7 && currentHour <= 9) || (currentHour >= 17 && currentHour <= 19)) {
            return { status: "Crowded🔥", statusClass: "busy", level: "혼잡" };
        } else if ((currentHour >= 11 && currentHour <= 14) && !isWeekend) {
            return { status: "Normal😊", statusClass: "normal", level: "보통" };
        } else if (isWeekend && (currentHour >= 10 && currentHour <= 18)) {
            return { status: "Normal😊", statusClass: "normal", level: "보통" };
        } else {
            return { status: "Relaxed🌱", statusClass: "quiet", level: "원활" };
        }
    } catch (error) {
        console.error('혼잡도 데이터 가져오기 실패:', error);
        return { status: "Relaxed🌱", statusClass: "quiet", level: "원활" };
    }
}

// Render places cards
async function renderPlaces(filter = 'all', companionFilter = 'all') {
    placesGrid.innerHTML = '';
    
    let filteredPlaces = filter === 'all' 
        ? placesData 
        : placesData.filter(place => place.category === filter);
    
    // Apply companion filter
    if (companionFilter !== 'all') {
        filteredPlaces = filteredPlaces.filter(place => place.companion === companionFilter);
    }

    if (filteredPlaces.length === 0) {
        placesGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #666; padding: 40px;">해당 카테고리의 장소가 없습니다.</p>';
        return;
    }

    for (const place of filteredPlaces) {
        // Fetch real-time status
        const realtimeStatus = await fetchCrowdednessStatus(place.id);
        place.currentStatus = realtimeStatus.status;
        place.currentStatusClass = realtimeStatus.statusClass;
        
        const card = createPlaceCard(place);
        placesGrid.appendChild(card);
    }
}

// Create a place card element
function createPlaceCard(place) {
    const card = document.createElement('div');
    card.className = 'place-card';
    
    const statusClass = place.currentStatusClass || place.statusClass;
    const statusText = place.currentStatus || place.status;
    const isSaved = isPlaceSaved(place.id);
    const heartClass = isSaved ? 'heart-btn active' : 'heart-btn';
    const heartIcon = isSaved ? '❤️' : '🤍';
    
    card.innerHTML = `
        <div class="card-image-container">
            <img class="card-image" src="${place.mainImage}" alt="${place.name}" loading="lazy">
            <button class="${heartClass}" data-place-id="${place.id}" aria-label="Add to Plan B">
                ${heartIcon}
            </button>
            <span class="status-badge ${statusClass}">${statusText}</span>
            <span class="companion-badge">${place.companion}</span>
        </div>
        <div class="card-body">
            <h3 class="card-name">${place.name}</h3>
            <p class="card-desc">${place.shortDesc}</p>
        </div>
    `;
    
    // Heart button click handler
    const heartBtn = card.querySelector('.heart-btn');
    heartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSavePlace(place.id, heartBtn);
    });
    
    // Card click handler
    card.addEventListener('click', () => openModal(place));
    
    return card;
}

// Toggle save place
function toggleSavePlace(placeId, heartBtn) {
    if (isPlaceSaved(placeId)) {
        removePlace(placeId);
        heartBtn.classList.remove('active');
        heartBtn.innerHTML = '🤍';
    } else {
        savePlace(placeId);
        heartBtn.classList.add('active');
        heartBtn.innerHTML = '❤️';
    }
}

// Open modal with place details
function openModal(place) {
    currentPlaceId = place.id;
    window.currentPlaceId = place.id; // Make globally accessible
    modalImage.src = place.mainImage;
    modalImage.alt = place.name;
    const statusClass = place.currentStatusClass || place.statusClass;
    const statusText = place.currentStatus || place.status;
    modalStatus.textContent = statusText;
    modalStatus.className = `modal-status ${statusClass}`;
    modalTitle.textContent = place.name;
    
    // Add detailed information
    modalDescription.innerHTML = `
        <p>${place.detailDesc}</p>
        <div class="place-details" style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e8e8e8;">
            <p><strong>주소:</strong> ${place.address}</p>
            <p><strong>전화번호:</strong> ${place.phone}</p>
            <p><strong>휴무일:</strong> ${place.closedDay}</p>
            <p style="margin-top: 10px;"><span class="companion-badge inline">${place.companion}</span></p>
        </div>
    `;
    
    // Update IDs with place.id to avoid conflicts
    const mediaUpload = document.getElementById('mediaUpload');
    const mediaPreview = document.getElementById('mediaPreview');
    const mediaPreviewImg = document.getElementById('mediaPreviewImg');
    const reviewTextEl = document.getElementById('reviewText');
    const saveReviewBtn = document.getElementById('saveReviewBtn');
    
    if (mediaUpload) {
        mediaUpload.id = `mediaUpload_${place.id}`;
        mediaUpload.setAttribute('data-place-id', place.id);
    }
    if (mediaPreview) {
        mediaPreview.id = `mediaPreview_${place.id}`;
    }
    if (mediaPreviewImg) {
        mediaPreviewImg.id = `mediaPreviewImg_${place.id}`;
        mediaPreviewImg.className = 'review-preview-img';
    }
    if (reviewTextEl) {
        reviewTextEl.id = `reviewText_${place.id}`;
        reviewTextEl.setAttribute('data-place-id', place.id);
    }
    if (saveReviewBtn) {
        saveReviewBtn.setAttribute('data-place-id', place.id);
    }
    
    // Update label for attribute
    const mediaUploadLabel = document.querySelector('.media-upload-label');
    if (mediaUploadLabel && mediaUpload) {
        mediaUploadLabel.setAttribute('for', `mediaUpload_${place.id}`);
    }
    
    // Clear media preview when opening modal for a new place
    if (mediaUpload) mediaUpload.value = '';
    if (mediaPreview) mediaPreview.style.display = 'none';
    if (mediaPreviewImg) mediaPreviewImg.src = '';
    if (reviewTextEl) reviewTextEl.value = '';
    
    // Clear compressed image
    window.currentCompressedImage = null;
    
    loadPlaceData(place.id);
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Load place data (reviews) from localStorage
function loadPlaceData(placeId) {
    const savedData = localStorage.getItem(`place_${placeId}_reviews`);
    if (savedData) {
        const reviews = JSON.parse(savedData);
        renderReviews(reviews, placeId);
    } else {
        reviewsContainer.innerHTML = '';
    }
    
    // Clear inputs using dynamic IDs
    const reviewTextEl = document.getElementById(`reviewText_${placeId}`) || document.getElementById('reviewText');
    const mediaUpload = document.getElementById(`mediaUpload_${placeId}`) || document.getElementById('mediaUpload');
    const mediaPreview = document.getElementById(`mediaPreview_${placeId}`) || document.getElementById('mediaPreview');
    const mediaPreviewImg = document.getElementById(`mediaPreviewImg_${placeId}`) || document.getElementById('mediaPreviewImg');
    
    if (reviewTextEl) reviewTextEl.value = '';
    if (mediaUpload) mediaUpload.value = '';
    if (mediaPreview) mediaPreview.style.display = 'none';
    if (mediaPreviewImg) mediaPreviewImg.src = '';
    
    // Clear compressed image
    window.currentCompressedImage = null;
}

// Render reviews list
function renderReviews(reviews, placeId) {
    if (!reviews || reviews.length === 0) {
        reviewsContainer.innerHTML = '';
        return;
    }
    
    const targetPlaceId = placeId || currentPlaceId;
    
    reviewsContainer.innerHTML = reviews.map((review, index) => `
        <div class="review-item">
            <div class="review-header">
                <span class="review-author">${review.author || '익명'}</span>
                <span class="review-date">${formatDate(review.date)}</span>
            </div>
            ${review.media ? `<div class="review-media"><img src="${review.media}" alt="Review media"></div>` : ''}
            <p class="review-content">${review.text}</p>
            <button class="delete-review-btn" onclick="deleteReview(${index}, ${targetPlaceId})" aria-label="Delete review" style="position: absolute; top: 12px; right: 12px;">×</button>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Resize image using canvas to reduce file size
// Make it globally accessible for inline scripts
window.resizeImage = function(file, maxWidth = 400, quality = 0.8) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                
                // Calculate new dimensions maintaining aspect ratio
                if (width > maxWidth) {
                    height = (height * maxWidth) / width;
                    width = maxWidth;
                }
                
                canvas.width = width;
                canvas.height = height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                // Convert to JPEG format with compression
                const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedDataUrl);
            };
            img.onerror = reject;
            img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

// Delete review - must be global for onclick
window.deleteReview = function(index, placeId) {
    const targetPlaceId = placeId || currentPlaceId;
    const savedData = localStorage.getItem(`place_${targetPlaceId}_reviews`);
    if (savedData) {
        const reviews = JSON.parse(savedData);
        reviews.splice(index, 1);
        if (reviews.length === 0) {
            localStorage.removeItem(`place_${targetPlaceId}_reviews`);
            reviewsContainer.innerHTML = '';
        } else {
            localStorage.setItem(`place_${targetPlaceId}_reviews`, JSON.stringify(reviews));
            renderReviews(reviews, targetPlaceId);
        }
    }
}

// Save review to localStorage
function saveReview(placeId, reviewText, media = null) {
    if (!reviewText || !reviewText.trim()) {
        console.error('리뷰 텍스트가 비어있습니다.');
        return false;
    }
    
    if (!placeId) {
        console.error('placeId가 없습니다.');
        return false;
    }
    
    const savedData = localStorage.getItem(`place_${placeId}_reviews`);
    const reviews = savedData ? JSON.parse(savedData) : [];
    const nickname = localStorage.getItem('userNickname') || '익명';
    
    const newReview = {
        text: reviewText.trim(),
        date: new Date().toISOString(),
        author: nickname,
        media: media,
        likes: 0
    };
    
    reviews.push(newReview);
    
    try {
        const reviewsJson = JSON.stringify(reviews);
        localStorage.setItem(`place_${placeId}_reviews`, reviewsJson);
        console.log(`리뷰 저장 완료: place_${placeId}_reviews`, reviews);
        
        // Reload and render reviews
        renderReviews(reviews, placeId);
        return true;
    } catch (error) {
        console.error('리뷰 저장 실패:', error);
        
        // Check if it's a quota exceeded error
        if (error.name === 'QuotaExceededError' || error.code === 22 || error.code === 1014) {
            alert('저장 공간이 부족합니다. 이미지 크기를 줄이거나 이전 리뷰를 삭제해주세요.');
        } else {
            alert('리뷰 저장에 실패했습니다. 다시 시도해주세요.');
        }
        
        // Remove the failed review from array
        reviews.pop();
        return false;
    }
}

// Close modal
function closeModalHandler() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
    currentPlaceId = null;
}

// Event Listeners
closeModal.addEventListener('click', closeModalHandler);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalHandler();
    }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModalHandler();
    }
});

// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-category');
        renderPlaces(currentFilter, currentCompanionFilter);
    });
});

// Companion filter buttons
companionFilterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        companionFilterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCompanionFilter = btn.getAttribute('data-companion');
        renderPlaces(currentFilter, currentCompanionFilter);
    });
});

// Save review - use event delegation to handle dynamically updated IDs
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'saveReviewBtn' || e.target.classList.contains('save-review-btn')) {
        const placeId = e.target.getAttribute('data-place-id') || currentPlaceId;
        if (!placeId) return;
        
        const reviewTextEl = document.getElementById(`reviewText_${placeId}`) || document.getElementById('reviewText');
        const mediaPreview = document.getElementById(`mediaPreview_${placeId}`) || document.getElementById('mediaPreview');
        const mediaPreviewImg = document.getElementById(`mediaPreviewImg_${placeId}`) || document.getElementById('mediaPreviewImg');
        
        if (!reviewTextEl || !reviewTextEl.value.trim()) {
            alert('리뷰 내용을 입력해주세요.');
            return;
        }
        
        // Use preview image (or video) if visible - get compressed image from window object or preview
        let currentMedia = null;
        if (mediaPreviewImg && mediaPreviewImg.src && mediaPreview && mediaPreview.style.display !== 'none') {
            // Use compressed image if available, otherwise use preview src
            currentMedia = window.currentCompressedImage || mediaPreviewImg.src;
        }
        
        // Save review with placeId
        const saveSuccess = saveReview(parseInt(placeId), reviewTextEl.value.trim(), currentMedia);
        
        // Clear compressed image after saving
        if (saveSuccess) {
            window.currentCompressedImage = null;
        }
        
        // Clear inputs
        reviewTextEl.value = '';
        const mediaUpload = document.getElementById(`mediaUpload_${placeId}`) || document.getElementById('mediaUpload');
        if (mediaUpload) mediaUpload.value = '';
        if (mediaPreview) mediaPreview.style.display = 'none';
        if (mediaPreviewImg) mediaPreviewImg.src = '';
        
        // Show success message
        const originalText = e.target.textContent;
        e.target.textContent = 'Saved! ✓';
        e.target.style.backgroundColor = '#5a7a1d';
        
        setTimeout(() => {
            e.target.textContent = originalText;
            e.target.style.backgroundColor = '#6B8E23';
        }, 2000);
    }
});

// Find my Plan B button - redirect to test page
if (aiRecommendBtn) {
    aiRecommendBtn.addEventListener('click', function() {
        window.location.href = 'quiz.html';
    });
}

// Initial render
renderPlaces(currentFilter, currentCompanionFilter);
