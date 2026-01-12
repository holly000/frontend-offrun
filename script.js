// Mock Data - 10-12 sample places
const placesData = [
    {
        id: 1,
        name: "숲속 쉼터 카페",
        category: "Cafe",
        mainImage: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "도심 속 숲의 평온함을 느낄 수 있는 힐링 카페",
        detailDesc: "도심 한가운데 위치했지만 울창한 나무들로 둘러싸인 이 카페는 마치 숲 속에 온 것 같은 평온함을 제공합니다. 유명 카페 거리의 북적임을 피하고 싶다면, 이곳에서 한 잔의 차와 함께 여유로운 시간을 보내보세요. 넓은 창밖으로 보이는 녹음과 함께 책을 읽거나, 조용히 생각에 잠길 수 있는 최적의 장소입니다."
    },
    {
        id: 2,
        name: "한강 비밀 정원",
        category: "Park",
        mainImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "한강의 북적임에서 벗어난 조용한 휴식 공간",
        detailDesc: "한강 공원이 너무 붐빈다고 느낀다면, 이곳을 방문해보세요. 주요 공원에서 조금 떨어진 위치에 있어 찾는 사람이 적지만, 강을 보며 산책하기에 더할 나위 없는 곳입니다. 봄에는 벚꽃이, 여름에는 푸른 잔디가, 가을에는 단풍이 아름답게 물들어 사계절 내내 다른 매력을 느낄 수 있습니다. 피크닉 매트를 깔고 누워 하늘을 보며 시간을 보내기에 완벽합니다."
    },
    {
        id: 3,
        name: "골목 속 맛집",
        category: "Restaurant",
        mainImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "유명 맛집 거리 대신 골목 깊숙이 있는 특별한 식당",
        detailDesc: "인스타그램에서 화제가 된 맛집 거리의 줄을 서기 싫다면, 골목 깊숙이 숨어있는 이 식당을 찾아보세요. 현지인들만 아는 곳으로, 줄 서지 않고도 정성스럽게 만든 음식을 맛볼 수 있습니다. 주인장의 정성과 이야기가 담긴 요리는 대형 맛집보다 훨씬 따뜻하고 진정성 있습니다. 편안한 분위기에서 여유롭게 식사를 즐길 수 있습니다."
    },
    {
        id: 4,
        name: "옥상 정원 카페",
        category: "Cafe",
        mainImage: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "도시의 전경을 조용히 바라볼 수 있는 옥상 공간",
        detailDesc: "유리창으로 가득한 카페의 복잡함을 피하고 싶다면, 이 옥상 정원 카페를 추천합니다. 넓은 옥상에 다양한 식물들이 심어져 있어 작은 정원 같은 느낌을 줍니다. 도시의 풍경을 한눈에 볼 수 있으면서도, 자연 속에 있는 것 같은 평온함을 동시에 경험할 수 있습니다. 오후 햇살을 받으며 커피를 마시면, 하루의 피로가 사라집니다."
    },
    {
        id: 5,
        name: "조용한 산책로 공원",
        category: "Park",
        mainImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "명소 공원 대신 마음의 평화를 찾을 수 있는 숲길",
        detailDesc: "인기 있는 공원의 인산인해를 피하고 싶다면, 이 조용한 산책로 공원으로 오세요. 잘 정비된 산책로를 따라 걷다 보면, 새소리와 바람 소리만 들리는 평화로운 시간을 가질 수 있습니다. 운동을 하러 오는 지역 주민들만 만날 수 있어, 여행 중에도 편안하게 휴식을 취할 수 있습니다. 산 정상에 있는 전망대에서 도시를 내려다보며 마음을 정리하는 시간을 가져보세요."
    },
    {
        id: 6,
        name: "북촌 한옥 레스토랑",
        category: "Restaurant",
        mainImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "북촌 한옥마을의 붐빔에서 벗어난 조용한 식당",
        detailDesc: "북촌 한옥마을은 너무 유명해서 관광객으로 붐비지만, 조금만 벗어나면 조용한 한옥 레스토랑들을 만날 수 있습니다. 전통 한옥의 아늑한 공간에서 현대적으로 재해석한 한식을 맛볼 수 있어 특별합니다. 마당에 있는 작은 정원을 보며 식사를 하면, 시간이 천천히 흐르는 것을 느낄 수 있습니다. 관광지의 소음 대신, 전통 건축의 고요함을 만끽할 수 있는 곳입니다."
    },
    {
        id: 7,
        name: "강변 북카페",
        category: "Cafe",
        mainImage: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80",
        status: "Busy🔥",
        shortDesc: "주말에는 붐비지만 평일 오전에는 평온한 독서 공간",
        detailDesc: "이 카페는 주말에는 사람들이 많지만, 평일 오전에는 매우 조용합니다. 강변을 바라보며 책을 읽기에 최적인 공간으로, 넓은 테이블과 편안한 의자가 마련되어 있습니다. 조용한 시간에 방문하면 강물 소리를 들으며 집중해서 읽거나 글을 쓸 수 있습니다. 커피와 함께 제공되는 따뜻한 분위기는 하루를 천천히 시작하기에 완벽합니다."
    },
    {
        id: 8,
        name: "시민들의 뒷동산",
        category: "Park",
        mainImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "지역 주민들만 아는 작은 공원의 아늑함",
        detailDesc: "대형 공원의 규모와 번잡함 대신, 작지만 아늑한 이 공원에서 시간을 보내보세요. 지역 주민들이 산책하러 오는 작은 공원으로, 복잡한 시설 없이 나무와 벤치, 작은 연못만 있는 단순한 공간입니다. 오후가 되면 할머니 할아버지들이 모여 앉아 이야기를 나누는 모습을 볼 수 있어, 도시의 따뜻한 풍경을 경험할 수 있습니다. 혼자 앉아 있기에도 편안한 곳입니다."
    },
    {
        id: 9,
        name: "동네 이탈리안",
        category: "Restaurant",
        mainImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "줄 서지 않고도 맛있는 파스타를 즐길 수 있는 곳",
        detailDesc: "유명 이탈리안 레스토랑의 예약 대기 시간을 기다리기 싫다면, 이 동네 레스토랑을 방문해보세요. 주인 부부가 직접 요리하는 정성스러운 이탈리안 요리를 맛볼 수 있습니다. 대형 체인 레스토랑의 분주함 대신, 작은 공간의 아늑함과 정성어린 음식을 경험할 수 있습니다. 와인 한 잔과 함께 대화를 나누며 천천히 식사를 즐기기에 완벽한 장소입니다."
    },
    {
        id: 10,
        name: "새벽 다방",
        category: "Cafe",
        mainImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "새벽부터 열어 조용한 시간대를 즐길 수 있는 카페",
        detailDesc: "대부분의 카페가 오전 10시에 여는 동안, 이 카페는 새벽 6시부터 문을 엽니다. 새벽 시간대의 고요함을 즐기며 하루를 시작할 수 있는 특별한 공간입니다. 아침 햇살이 창문을 통해 들어오는 모습을 보며, 뜨거운 커피 한 잔으로 하루를 준비할 수 있습니다. 출근 전이나 등산 후 잠시 들러 쉬어가기에도 좋습니다. 하루 중 가장 조용한 시간을 경험하고 싶다면 이곳을 추천합니다."
    },
    {
        id: 11,
        name: "강둑 산책길",
        category: "Park",
        mainImage: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "강변 자전거 도로에서 벗어난 조용한 보행로",
        detailDesc: "강변 자전거 도로는 언제나 사람과 자전거로 붐비지만, 조금만 벗어나면 강둑을 따라 걷는 조용한 산책로가 있습니다. 강물의 잔잔한 흐름을 보며 천천히 걸을 수 있어, 마음을 차분하게 만드는 시간을 보낼 수 있습니다. 새벽이나 오후 늦은 시간에 방문하면 거의 혼자서 강변을 즐길 수 있습니다. 자연의 소리만 들리며 산책하는 것은 현대인에게 주어진 작은 사치입니다."
    },
    {
        id: 12,
        name: "정오의 식당",
        category: "Restaurant",
        mainImage: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80",
        status: "Quiet🌱",
        shortDesc: "점심 러시를 피해 조용히 식사할 수 있는 곳",
        detailDesc: "점심시간마다 직장인들로 붐비는 식당 거리를 피하고 싶다면, 이곳을 방문해보세요. 오후 2시 이후에 방문하면 한적한 분위기에서 여유롭게 식사를 즐길 수 있습니다. 정성스럽게 만든 일품 요리를 맛볼 수 있으며, 서두르지 않고 천천히 식사할 수 있는 환경이 제공됩니다. 혼자 방문해도 부담스럽지 않은 분위기로, 여행 중 혼자 식사를 하고 싶을 때 최적인 장소입니다."
    }
];

// DOM Elements
const placesGrid = document.getElementById('placesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('detailModal');
const closeModal = document.getElementById('closeModal');
const modalImage = document.getElementById('modalImage');
const modalStatus = document.getElementById('modalStatus');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const aiRecommendBtn = document.getElementById('aiRecommendBtn');
const aiRecommendation = document.getElementById('aiRecommendation');
const aiRecommendContent = document.getElementById('aiRecommendContent');
const photoUpload = document.getElementById('photoUpload');
const photoPreviewContainer = document.getElementById('photoPreviewContainer');
const photoPreview = document.getElementById('photoPreview');
const removePhotoBtn = document.getElementById('removePhotoBtn');
const reviewText = document.getElementById('reviewText');
const saveReviewBtn = document.getElementById('saveReviewBtn');

let currentFilter = 'all';
let currentPlaceId = null;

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

// Render places cards
function renderPlaces(filter = 'all') {
    placesGrid.innerHTML = '';
    
    const filteredPlaces = filter === 'all' 
        ? placesData 
        : placesData.filter(place => place.category === filter);

    if (filteredPlaces.length === 0) {
        placesGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #666; padding: 40px;">해당 카테고리의 장소가 없습니다.</p>';
        return;
    }

    filteredPlaces.forEach(place => {
        const card = createPlaceCard(place);
        placesGrid.appendChild(card);
    });
}

// Create a place card element
function createPlaceCard(place) {
    const card = document.createElement('div');
    card.className = 'place-card';
    
    const isBusy = place.status.includes('Busy');
    const statusClass = isBusy ? 'busy' : '';
    const isSaved = isPlaceSaved(place.id);
    const heartClass = isSaved ? 'heart-btn active' : 'heart-btn';
    const heartIcon = isSaved ? '❤️' : '🤍';
    
    card.innerHTML = `
        <div class="card-image-container">
            <img class="card-image" src="${place.mainImage}" alt="${place.name}" loading="lazy">
            <button class="${heartClass}" data-place-id="${place.id}" aria-label="Add to Plan B">
                ${heartIcon}
            </button>
            <span class="status-badge ${statusClass}">${place.status}</span>
        </div>
        <div class="card-body">
            <h3 class="card-name">${place.name}</h3>
            <p class="card-desc">${place.shortDesc}</p>
        </div>
    `;
    
    // Heart button click handler (stop propagation to prevent card click)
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
    modalImage.src = place.mainImage;
    modalImage.alt = place.name;
    modalStatus.textContent = place.status;
    modalStatus.className = `modal-status ${place.status.includes('Busy') ? 'busy' : ''}`;
    modalTitle.textContent = place.name;
    modalDescription.textContent = place.detailDesc;
    
    // Load saved review and photo
    loadPlaceData(place.id);
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Load place data (review and photo) from localStorage
function loadPlaceData(placeId) {
    const savedData = localStorage.getItem(`place_${placeId}`);
    if (savedData) {
        const data = JSON.parse(savedData);
        if (data.review) {
            reviewText.value = data.review;
        }
        if (data.photo) {
            photoPreview.src = data.photo;
            photoPreviewContainer.style.display = 'block';
        }
    } else {
        reviewText.value = '';
        photoPreviewContainer.style.display = 'none';
        photoPreview.src = '';
    }
}

// Save place data (review and photo) to localStorage
function savePlaceData(placeId, review, photo) {
    const data = { review: review || '', photo: photo || '' };
    localStorage.setItem(`place_${placeId}`, JSON.stringify(data));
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
        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Get filter category
        currentFilter = btn.getAttribute('data-category');
        
        // Render filtered places
        renderPlaces(currentFilter);
    });
});

// AI Recommendation functionality
aiRecommendBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * placesData.length);
    const randomPlace = placesData[randomIndex];
    
    const isBusy = randomPlace.status.includes('Busy');
    const statusClass = isBusy ? 'busy' : '';
    
    aiRecommendContent.innerHTML = `
        <img src="${randomPlace.mainImage}" alt="${randomPlace.name}" class="ai-recommend-image">
        <div class="ai-recommend-info">
            <h3 class="ai-recommend-name">${randomPlace.name}</h3>
            <span class="status-badge ${statusClass}" style="display: inline-block; margin-bottom: 12px;">${randomPlace.status}</span>
            <p class="ai-recommend-desc">${randomPlace.detailDesc}</p>
        </div>
    `;
    
    aiRecommendation.style.display = 'block';
    aiRecommendation.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Photo upload functionality
photoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            photoPreview.src = event.target.result;
            photoPreviewContainer.style.display = 'block';
            if (currentPlaceId) {
                savePlaceData(currentPlaceId, reviewText.value, event.target.result);
            }
        };
        reader.readAsDataURL(file);
    }
});

// Remove photo
removePhotoBtn.addEventListener('click', () => {
    photoPreviewContainer.style.display = 'none';
    photoPreview.src = '';
    photoUpload.value = '';
    if (currentPlaceId) {
        savePlaceData(currentPlaceId, reviewText.value, '');
    }
});

// Save review
saveReviewBtn.addEventListener('click', () => {
    if (currentPlaceId) {
        const photo = (photoPreview.src && photoPreviewContainer.style.display !== 'none' && photoPreview.src.startsWith('data:')) ? photoPreview.src : '';
        savePlaceData(currentPlaceId, reviewText.value, photo);
        
        // Show feedback
        const originalText = saveReviewBtn.textContent;
        saveReviewBtn.textContent = 'Saved! ✓';
        saveReviewBtn.style.backgroundColor = '#5a7a1d';
        
        setTimeout(() => {
            saveReviewBtn.textContent = originalText;
            saveReviewBtn.style.backgroundColor = '#6B8E23';
        }, 2000);
    }
});

// Auto-save review as user types (optional, can be removed if not needed)
reviewText.addEventListener('input', () => {
    if (currentPlaceId) {
        const photo = (photoPreview.src && photoPreviewContainer.style.display !== 'none' && photoPreview.src.startsWith('data:')) ? photoPreview.src : '';
        savePlaceData(currentPlaceId, reviewText.value, photo);
    }
});

// Initial render
renderPlaces(currentFilter);
