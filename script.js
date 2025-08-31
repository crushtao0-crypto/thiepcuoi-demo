// Thêm phông chữ từ Google Fonts
const link = document.createElement('link');
link.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap';
link.rel = 'stylesheet';
document.head.appendChild(link);

// Xử lý cuộn xuống
document.querySelector('.scroll-down').addEventListener('click', () => {
    document.querySelector('.introduction').scrollIntoView({ behavior: 'smooth' });
});

// Đồng hồ đếm ngược
function countdown() {
    const weddingDate = new Date('2025-10-13T13:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.querySelector('.timer').innerHTML = '<p>Đã đến ngày cưới!</p>';
    }
}

const countdownInterval = setInterval(countdown, 1000);
countdown(); // Chạy ngay khi tải trang

// Xử lý form RSVP (mô phỏng)
document.getElementById('rsvp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Cảm ơn bạn đã xác nhận! Thông tin đã được ghi nhận (mô phỏng).');
    e.target.reset();
});