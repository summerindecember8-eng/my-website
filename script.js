const welcomeScreen = document.getElementById('welcomeScreen');
const nextScreen = document.getElementById('nextScreen');
const enterBtn = document.getElementById('actionBtn');
const backBtn = document.getElementById('backBtn');

enterBtn.addEventListener('click', () => {
    welcomeScreen.style.display = 'none';
    nextScreen.style.display = 'block';
    window.scrollTo(0, 0);
});

backBtn.addEventListener('click', () => {
    nextScreen.style.display = 'none';
    welcomeScreen.style.display = 'flex';
});