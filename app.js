// Home page script with login functionality
// Note: logout() and checkAuthStatus() are defined in auth.js

document.addEventListener('DOMContentLoaded', function() {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const nicknameInput = document.getElementById('nicknameInput');
    const signupNicknameInput = document.getElementById('signupNicknameInput');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const loginBtnNav = document.getElementById('loginBtnNav');
    const signupBtnNav = document.getElementById('signupBtnNav');
    const userGreeting = document.getElementById('user-greeting');
    const authButtons = document.getElementById('authButtons');
    
    // Check if user is already logged in
    const savedNickname = localStorage.getItem('userNickname');
    // Always hide modals on page load - user must click login/signup button to open
    loginModal.style.display = 'none';
    signupModal.style.display = 'none';
    checkAuthStatus();
    
    // Login button click handler
    loginBtn.addEventListener('click', function() {
        const nickname = nicknameInput.value.trim();
        if (nickname) {
            localStorage.setItem('userNickname', nickname);
            loginModal.classList.remove('show');
            loginModal.style.display = 'none';
            nicknameInput.value = '';
            checkAuthStatus();
            // Hide modal completely to prevent overlap
            setTimeout(() => {
                loginModal.style.display = 'none';
            }, 300);
        } else {
            alert('닉네임을 입력해주세요.');
        }
    });
    
    // Signup button click handler
    signupBtn.addEventListener('click', function() {
        const nickname = signupNicknameInput.value.trim();
        if (nickname) {
            localStorage.setItem('userNickname', nickname);
            signupModal.classList.remove('show');
            signupModal.style.display = 'none';
            signupNicknameInput.value = '';
            checkAuthStatus();
            // Hide modal completely to prevent overlap
            setTimeout(() => {
                signupModal.style.display = 'none';
            }, 300);
        } else {
            alert('닉네임을 입력해주세요.');
        }
    });
    
    // Navigation login button
    loginBtnNav.addEventListener('click', function() {
        signupModal.style.display = 'none';
        loginModal.classList.add('show');
        loginModal.style.display = 'flex';
    });
    
    // Navigation signup button
    signupBtnNav.addEventListener('click', function() {
        loginModal.style.display = 'none';
        signupModal.classList.add('show');
        signupModal.style.display = 'flex';
    });
    
    // Enter key handler
    nicknameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loginBtn.click();
        }
    });
    
    signupNicknameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            signupBtn.click();
        }
    });
    
    // Close modals when clicking outside
    loginModal.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.classList.remove('show');
            loginModal.style.display = 'none';
        }
    });
    
    signupModal.addEventListener('click', function(e) {
        if (e.target === signupModal) {
            signupModal.classList.remove('show');
            signupModal.style.display = 'none';
        }
    });
    
    // Navigation active state handling
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});
