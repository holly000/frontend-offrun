// Reviews board page script
// 서울 숨은 명소 데이터 (explore.js와 동일)
const placesData = [
    { id: 1, name: "성북동 수연산방", category: "Culture", companion: "👤", mainImage: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "조용한 한옥에서 차와 서예를 즐기는 은둔형 명소", detailDesc: "성북동 골목 깊숙이 자리한 수연산방은 현대의 소란함에서 벗어나 전통 차 문화와 서예를 체험할 수 있는 조용한 공간입니다.", address: "서울특별시 성북구 성북로26길 8", phone: "02-3673-1690", closedDay: "월요일" },
    { id: 2, name: "문래창작촌", category: "Culture", companion: "👯", mainImage: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80", status: "Normal😊", statusClass: "normal", shortDesc: "옛 공장을 재생한 예술가들의 창작 공간", detailDesc: "문래동의 옛 공장 지대를 예술가들의 작업실과 갤러리로 재탄생시킨 창작촌입니다.", address: "서울특별시 영등포구 도림로 433", phone: "02-2633-5566", closedDay: "매장별 상이" },
    { id: 3, name: "낙산공원 성곽길", category: "Park", companion: "👩‍❤️‍👨", mainImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "서울 한양도성의 숨겨진 산책로, 도심 속 힐링 코스", detailDesc: "낙산공원을 따라 이어지는 한양도성 성곽길은 도심 속에서도 자연을 만끽할 수 있는 특별한 산책 코스입니다.", address: "서울특별시 종로구 낙산길 41", phone: "02-2148-2833", closedDay: "연중무휴" },
    { id: 4, name: "우이령길", category: "Park", companion: "👤", mainImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "북한산 자락의 조용한 등산로, 자연 속 명상", detailDesc: "우이동에서 북한산으로 이어지는 조용한 등산로입니다.", address: "서울특별시 강북구 우이동", phone: "02-901-2129", closedDay: "연중무휴" },
    { id: 5, name: "서촌 이상의 집", category: "Historic", companion: "👤", mainImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "시인 이상이 살았던 집, 문학적 감성을 만나다", detailDesc: "서촌 골목길에 위치한 시인 이상의 생가입니다.", address: "서울특별시 종로구 옥인동 45-18", phone: "02-2148-1822", closedDay: "월요일" },
    { id: 6, name: "중림동 약현성당", category: "Historic", companion: "👩‍❤️‍👨", mainImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "서울 최초의 성당, 고즈넉한 역사 속으로", detailDesc: "1886년에 건립된 서울 최초의 천주교 성당입니다.", address: "서울특별시 중구 만리재로 74", phone: "02-313-1711", closedDay: "연중무휴" },
    { id: 7, name: "부암동 백사실계곡", category: "Park", companion: "👤", mainImage: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "도심 속 작은 계곡, 물소리를 들으며 힐링", detailDesc: "부암동 깊숙이 위치한 작은 계곡으로, 도심 속에서도 자연의 소리를 들을 수 있는 특별한 곳입니다.", address: "서울특별시 종로구 부암동", phone: "02-2148-2833", closedDay: "연중무휴" },
    { id: 8, name: "항동 철길", category: "Park", companion: "👯", mainImage: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80", status: "Normal😊", statusClass: "normal", shortDesc: "폐선로를 따라 걷는 특별한 산책길", detailDesc: "옛 철길을 산책로로 재탄생시킨 독특한 공간입니다.", address: "서울특별시 구로구 항동", phone: "02-860-2114", closedDay: "연중무휴" },
    { id: 9, name: "서촌 골목길", category: "Culture", companion: "👩‍❤️‍👨", mainImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "경복궁 옆 조용한 골목, 시간이 느리게 흐르는 곳", detailDesc: "경복궁 서쪽에 위치한 서촌은 북촌보다 덜 알려진 조용한 골목길입니다.", address: "서울특별시 종로구 옥인동", phone: "02-2148-1822", closedDay: "매장별 상이" },
    { id: 10, name: "성미산 마을", category: "Culture", companion: "👨‍👩‍👧‍👦", mainImage: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80", status: "Relaxed🌱", statusClass: "quiet", shortDesc: "공동체가 살아있는 작은 마을, 따뜻한 동네", detailDesc: "성미산 자락에 위치한 작은 마을로, 지역 주민들이 함께 만들어가는 공동체 문화가 살아있습니다.", address: "서울특별시 마포구 성미산로", phone: "02-3153-1114", closedDay: "매장별 상이" }
];

let currentSort = 'latest';
const reviewsList = document.getElementById('reviews-list');

function getAllReviews() {
    const allReviews = [];
    
    // Get all place reviews from localStorage
    for (let i = 1; i <= 10; i++) {
        const savedData = localStorage.getItem(`place_${i}_reviews`);
        if (savedData) {
            const reviews = JSON.parse(savedData);
            reviews.forEach((review, reviewIndex) => {
                const place = placesData.find(p => p.id === i);
                allReviews.push({
                    ...review,
                    placeId: i,
                    placeName: place ? place.name : `장소 ${i}`,
                    reviewIndex: reviewIndex
                });
            });
        }
    }
    
    return allReviews;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

function renderReviews(sortBy = 'latest') {
    let reviews = getAllReviews();
    
    if (sortBy === 'latest') {
        reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'likes') {
        reviews.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    }
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p style="text-align: center; color: #999; padding: 60px 20px;">아직 작성된 후기가 없습니다.</p>';
        return;
    }
    
    reviewsList.innerHTML = reviews.map((review) => `
        <div class="review-board-item">
            <div class="review-board-header">
                <div>
                    <h3 class="review-place-name clickable" onclick="openPlaceModal(${review.placeId})" style="cursor: pointer; color: #6B8E23;">${review.placeName}</h3>
                    <div class="review-meta">
                        <span class="review-author">${review.author || '익명'}</span>
                        <span class="review-date">${formatDate(review.date)}</span>
                    </div>
                </div>
            </div>
            ${review.media ? `<div class="review-media"><img src="${review.media}" alt="Review media" style="max-width: 300px; max-height: 300px; width: auto; height: auto; object-fit: contain; border-radius: 8px; margin: 15px 0;"></div>` : ''}
            <p class="review-content">${review.text}</p>
            <div class="review-actions">
                <button class="like-btn" onclick="toggleLikeBoard(${review.placeId}, ${review.reviewIndex})">
                    👍 <span>${review.likes || 0}</span>
                </button>
                <button class="delete-review-btn" onclick="deleteReviewBoard(${review.placeId}, ${review.reviewIndex})" style="margin-left: 10px;">×</button>
                <button class="report-btn" onclick="reportReviewBoard(${review.placeId}, ${review.reviewIndex})">신고</button>
            </div>
        </div>
    `).join('');
}

window.sortReviews = function(sortBy) {
    currentSort = sortBy;
    
    // Update button states
    document.getElementById('sortLatest').classList.toggle('active', sortBy === 'latest');
    document.getElementById('sortLikes').classList.toggle('active', sortBy === 'likes');
    
    renderReviews(sortBy);
}

window.toggleLikeBoard = function(placeId, reviewIndex) {
    const savedData = localStorage.getItem(`place_${placeId}_reviews`);
    if (savedData) {
        const reviews = JSON.parse(savedData);
        if (!reviews[reviewIndex].likes) reviews[reviewIndex].likes = 0;
        reviews[reviewIndex].likes++;
        localStorage.setItem(`place_${placeId}_reviews`, JSON.stringify(reviews));
        renderReviews(currentSort);
    }
}

window.reportReviewBoard = function(placeId, reviewIndex) {
    if (confirm('이 리뷰를 신고하시겠습니까?')) {
        alert('신고가 접수되었습니다.');
    }
}

window.deleteReviewBoard = function(placeId, reviewIndex) {
    if (confirm('이 리뷰를 삭제하시겠습니까?')) {
        const savedData = localStorage.getItem(`place_${placeId}_reviews`);
        if (savedData) {
            const reviews = JSON.parse(savedData);
            reviews.splice(reviewIndex, 1);
            if (reviews.length === 0) {
                localStorage.removeItem(`place_${placeId}_reviews`);
            } else {
                localStorage.setItem(`place_${placeId}_reviews`, JSON.stringify(reviews));
            }
            renderReviews(currentSort);
        }
    }
}

window.openPlaceModal = function(placeId) {
    // Redirect to explore page with place hash
    window.location.href = `explore.html#place-${placeId}`;
}

// Initial render
window.addEventListener('DOMContentLoaded', function() {
    renderReviews('latest');
});
