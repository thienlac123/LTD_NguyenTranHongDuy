function updateCountdown() {
    const now = new Date();
    // Tính toán thời gian đến Thứ 7 tuần này (6:00 AM)
    let nextWeekend = new Date();
    nextWeekend.setDate(now.getDate() + (6 - now.getDay()));
    nextWeekend.setHours(6, 0, 0, 0);

    // Nếu đã qua Thứ 7, tính đến Thứ 7 tuần sau
    if (now > nextWeekend) {
        nextWeekend.setDate(nextWeekend.getDate() + 7);
    }

    const diff = nextWeekend - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById('days').innerText = d.toString().padStart(2, '0');
    document.getElementById('hours').innerText = h.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = s.toString().padStart(2, '0');

    const msg = document.getElementById('message');
    if (now.getDay() === 6 || now.getDay() === 0) {
        msg.innerText = "Đang là cuối tuần rồi! Quẩy thôi! 🎉";
    } else {
        msg.innerText = "Cố gắng lên, sắp được nghỉ rồi! 💪";
    }
}

// Cập nhật mỗi giây
setInterval(updateCountdown, 1000);
updateCountdown();