// My Plan B page script with date picker and dynamic day containers
// 서울 숨은 명소 데이터 (explore.js와 동일)
const placesData = [
    { id: 1, name: "성북동 수연산방", category: "Culture", companion: "👤", mainImage: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80", status: "Relaxed🌱", shortDesc: "조용한 한옥에서 차와 서예를 즐기는 은둔형 명소", detailDesc: "성북동 골목 깊숙이 자리한 수연산방은 현대의 소란함에서 벗어나 전통 차 문화와 서예를 체험할 수 있는 조용한 공간입니다.", address: "서울특별시 성북구 성북로26길 8", phone: "02-3673-1690", closedDay: "월요일" },
    { id: 2, name: "문래창작촌", category: "Culture", companion: "👯", mainImage: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80", status: "Normal😊", shortDesc: "옛 공장을 재생한 예술가들의 창작 공간", detailDesc: "문래동의 옛 공장 지대를 예술가들의 작업실과 갤러리로 재탄생시킨 창작촌입니다.", address: "서울특별시 영등포구 도림로 433", phone: "02-2633-5566", closedDay: "매장별 상이" },
    { id: 3, name: "낙산공원 성곽길", category: "Park", companion: "👩‍❤️‍👨", mainImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", status: "Relaxed🌱", shortDesc: "서울 한양도성의 숨겨진 산책로, 도심 속 힐링 코스", detailDesc: "낙산공원을 따라 이어지는 한양도성 성곽길은 도심 속에서도 자연을 만끽할 수 있는 특별한 산책 코스입니다.", address: "서울특별시 종로구 낙산길 41", phone: "02-2148-2833", closedDay: "연중무휴" },
    { id: 4, name: "우이령길", category: "Park", companion: "👤", mainImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80", status: "Relaxed🌱", shortDesc: "북한산 자락의 조용한 등산로, 자연 속 명상", detailDesc: "우이동에서 북한산으로 이어지는 조용한 등산로입니다.", address: "서울특별시 강북구 우이동", phone: "02-901-2129", closedDay: "연중무휴" },
    { id: 5, name: "서촌 이상의 집", category: "Historic", companion: "👤", mainImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", status: "Relaxed🌱", shortDesc: "시인 이상이 살았던 집, 문학적 감성을 만나다", detailDesc: "서촌 골목길에 위치한 시인 이상의 생가입니다.", address: "서울특별시 종로구 옥인동 45-18", phone: "02-2148-1822", closedDay: "월요일" },
    { id: 6, name: "중림동 약현성당", category: "Historic", companion: "👩‍❤️‍👨", mainImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", status: "Relaxed🌱", shortDesc: "서울 최초의 성당, 고즈넉한 역사 속으로", detailDesc: "1886년에 건립된 서울 최초의 천주교 성당입니다.", address: "서울특별시 중구 만리재로 74", phone: "02-313-1711", closedDay: "연중무휴" },
    { id: 7, name: "부암동 백사실계곡", category: "Park", companion: "👤", mainImage: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80", status: "Relaxed🌱", shortDesc: "도심 속 작은 계곡, 물소리를 들으며 힐링", detailDesc: "부암동 깊숙이 위치한 작은 계곡으로, 도심 속에서도 자연의 소리를 들을 수 있는 특별한 곳입니다.", address: "서울특별시 종로구 부암동", phone: "02-2148-2833", closedDay: "연중무휴" },
    { id: 8, name: "항동 철길", category: "Park", companion: "👯", mainImage: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80", status: "Normal😊", shortDesc: "폐선로를 따라 걷는 특별한 산책길", detailDesc: "옛 철길을 산책로로 재탄생시킨 독특한 공간입니다.", address: "서울특별시 구로구 항동", phone: "02-860-2114", closedDay: "연중무휴" },
    { id: 9, name: "서촌 골목길", category: "Culture", companion: "👩‍❤️‍👨", mainImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80", status: "Relaxed🌱", shortDesc: "경복궁 옆 조용한 골목, 시간이 느리게 흐르는 곳", detailDesc: "경복궁 서쪽에 위치한 서촌은 북촌보다 덜 알려진 조용한 골목길입니다.", address: "서울특별시 종로구 옥인동", phone: "02-2148-1822", closedDay: "매장별 상이" },
    { id: 10, name: "성미산 마을", category: "Culture", companion: "👨‍👩‍👧‍👦", mainImage: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80", status: "Relaxed🌱", shortDesc: "공동체가 살아있는 작은 마을, 따뜻한 동네", detailDesc: "성미산 자락에 위치한 작은 마을로, 지역 주민들이 함께 만들어가는 공동체 문화가 살아있습니다.", address: "서울특별시 마포구 성미산로", phone: "02-3153-1114", closedDay: "매장별 상이" }
];

const savedPlacesGrid = document.getElementById('savedPlacesGrid');
const emptyState = document.getElementById('empty-state');
const dayContainers = document.getElementById('day-containers');
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');

// Load user greeting
window.addEventListener('DOMContentLoaded', function() {
    // Auth status is handled by auth.js
    loadTravelDates();
    updateTravelDays();
    renderSavedPlaces();
});

function getSavedPlaces() {
    const saved = localStorage.getItem('planBList');
    return saved ? JSON.parse(saved) : [];
}

function getPlaceDates() {
    const dates = localStorage.getItem('placeDates');
    return dates ? JSON.parse(dates) : {};
}

function getTravelDates() {
    const saved = localStorage.getItem('travelDates');
    return saved ? JSON.parse(saved) : { startDate: '', endDate: '' };
}

function saveTravelDates(startDate, endDate) {
    localStorage.setItem('travelDates', JSON.stringify({ startDate, endDate }));
}

function loadTravelDates() {
    const dates = getTravelDates();
    if (dates.startDate) startDateInput.value = dates.startDate;
    if (dates.endDate) endDateInput.value = dates.endDate;
}

function savePlaceDate(placeId, date) {
    const dates = getPlaceDates();
    dates[placeId] = date;
    localStorage.setItem('placeDates', JSON.stringify(dates));
    updateTravelDays();
    renderSavedPlaces();
}

function removePlaceDate(placeId) {
    const dates = getPlaceDates();
    delete dates[placeId];
    localStorage.setItem('placeDates', JSON.stringify(dates));
    updateTravelDays();
    renderSavedPlaces();
}

function calculateDayNumber(dateString, startDate, endDate) {
    if (!dateString || !startDate || !endDate) return null;
    
    const date = new Date(dateString);
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (date < start || date > end) return null;
    
    const diffTime = date - start;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1; // Day 1, Day 2, etc.
}

function updateTravelDays() {
    const startDate = startDateInput.value;
    const endDate = endDateInput.value;
    
    saveTravelDates(startDate, endDate);
    
    if (!startDate || !endDate) {
        dayContainers.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">여행 시작일과 종료일을 선택해주세요.</p>';
        return;
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (end < start) {
        dayContainers.innerHTML = '<p style="text-align: center; color: #c62828; padding: 40px;">종료일은 시작일보다 늦어야 합니다.</p>';
        return;
    }
    
    const diffTime = end - start;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    dayContainers.innerHTML = '';
    
    for (let i = 1; i <= diffDays; i++) {
        const dayDate = new Date(start);
        dayDate.setDate(start.getDate() + i - 1);
        const dayDateString = dayDate.toISOString().split('T')[0];
        
        const dayContainer = document.createElement('div');
        dayContainer.className = 'planner-day';
        dayContainer.id = `day-${i}-container`;
        dayContainer.innerHTML = `
            <h3 class="day-title">DAY ${i} <span style="font-size: 0.8rem; font-weight: normal; color: #666;">(${dayDateString})</span></h3>
            <div class="day-places" id="day-${i}-places">
                <!-- Places for Day ${i} will be dynamically generated -->
            </div>
        `;
        dayContainers.appendChild(dayContainer);
    }
    
    // Distribute places to day containers
    distributePlacesToDays(startDate, endDate);
}

function distributePlacesToDays(startDate, endDate) {
    const placeDates = getPlaceDates();
    const savedIds = getSavedPlaces();
    
    // Clear all day containers first
    for (let i = 1; i <= 30; i++) {
        const dayPlaces = document.getElementById(`day-${i}-places`);
        if (dayPlaces) dayPlaces.innerHTML = '';
    }
    
    savedIds.forEach(placeId => {
        const place = placesData.find(p => p.id === placeId);
        if (!place) return;
        
        const placeDate = placeDates[placeId];
        if (!placeDate) return;
        
        const dayNumber = calculateDayNumber(placeDate, startDate, endDate);
        if (!dayNumber) return;
        
        const dayPlaces = document.getElementById(`day-${dayNumber}-places`);
        if (dayPlaces) {
            const card = createDayPlaceCard(place, placeDate);
            dayPlaces.appendChild(card);
        }
    });
    
    // Show empty message for days with no places
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffDays = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
    
    for (let i = 1; i <= diffDays; i++) {
        const dayPlaces = document.getElementById(`day-${i}-places`);
        if (dayPlaces && dayPlaces.children.length === 0) {
            dayPlaces.innerHTML = '<p style="color: #999; text-align: center; padding: 20px; font-size: 0.9rem;">이 날짜에 방문할 장소를 추가하세요</p>';
        }
    }
}

function createDayPlaceCard(place, placeDate) {
    const card = document.createElement('div');
    card.className = 'place-item';
    card.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px; flex: 1;">
            <img src="${place.mainImage}" alt="${place.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1;">
                <span class="place-item-name">${place.name}</span>
                <p style="margin: 5px 0 0 0; font-size: 0.85rem; color: #666;">${place.shortDesc}</p>
            </div>
        </div>
        <button class="remove-from-day-btn" onclick="removePlaceDate(${place.id})" aria-label="Remove">×</button>
    `;
    
    card.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            window.location.href = `explore.html#place-${place.id}`;
        }
    });
    
    return card;
}

function renderSavedPlaces() {
    const savedIds = getSavedPlaces();
    const placeDates = getPlaceDates();
    const travelDates = getTravelDates();
    
    if (savedIds.length === 0) {
        savedPlacesGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    savedPlacesGrid.innerHTML = '';
    
    const savedPlaces = placesData.filter(place => savedIds.includes(place.id));
    
    savedPlaces.forEach(place => {
        const savedDate = placeDates[place.id];
        const card = createPlaceCard(place, savedDate, travelDates);
        savedPlacesGrid.appendChild(card);
    });
}

function createPlaceCard(place, savedDate = null, travelDates = {}) {
    const card = document.createElement('div');
    card.className = 'place-card';
    
    const statusClass = place.status.includes('Crowded') ? 'busy' : (place.status.includes('Normal') ? 'normal' : 'quiet');
    const dayNumber = savedDate && travelDates.startDate && travelDates.endDate 
        ? calculateDayNumber(savedDate, travelDates.startDate, travelDates.endDate) 
        : null;
    
    card.innerHTML = `
        <div class="card-image-container">
            <img class="card-image" src="${place.mainImage}" alt="${place.name}" loading="lazy">
            <span class="status-badge ${statusClass}">${place.status}</span>
        </div>
        <div class="card-body">
            <h3 class="card-name">${place.name}</h3>
            <p class="card-desc">${place.shortDesc}</p>
            ${dayNumber ? `<p style="margin-top: 10px; font-size: 0.85rem; color: #6B8E23; font-weight: 500;">DAY ${dayNumber}에 할당됨</p>` : ''}
            <div class="date-picker-container" style="margin-top: 15px;">
                <label for="date-${place.id}" style="display: block; font-size: 0.85rem; color: #666; margin-bottom: 5px;">방문 날짜 선택:</label>
                <input type="date" id="date-${place.id}" class="date-picker" value="${savedDate || ''}" onchange="saveDate(${place.id}, this.value)">
            </div>
        </div>
    `;
    
    card.addEventListener('click', (e) => {
        if (e.target.type !== 'date' && e.target.tagName !== 'LABEL') {
            window.location.href = `explore.html#place-${place.id}`;
        }
    });
    
    return card;
}

window.saveDate = function(placeId, date) {
    if (date) {
        savePlaceDate(placeId, date);
    } else {
        removePlaceDate(placeId);
    }
}

window.updateTravelDays = updateTravelDays;
