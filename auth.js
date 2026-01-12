// 공통 인증 관련 함수들
function checkAuthStatus() {
    const nickname = localStorage.getItem('userNickname');
    const userGreeting = document.getElementById('user-greeting');
    const authButtons = document.getElementById('authButtons');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (nickname && userGreeting) {
        userGreeting.textContent = `환영합니다, ${nickname}님!`;
        userGreeting.style.display = 'inline-block';
        if (authButtons) authButtons.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
    } else {
        if (userGreeting) userGreeting.style.display = 'none';
        if (authButtons) authButtons.style.display = 'flex';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('userNickname');
    location.reload();
}

// 페이지 로드 시 인증 상태 확인
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
});
