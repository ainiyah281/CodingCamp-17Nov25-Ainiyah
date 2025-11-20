// Fungsi untuk menampilkan waktu saat ini
function updateCurrentTime() {
    const timeElement = document.getElementById('currentTime');
    const now = new Date();
    timeElement.textContent = now.toString();
}

// Update waktu setiap detik
updateCurrentTime();
setInterval(updateCurrentTime, 1000);

// Fungsi untuk menangani form submit
const form = document.getElementById('messageForm');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil nilai dari form
    const nama = document.getElementById('nama').value;
    const tanggalLahir = document.getElementById('tanggalLahir').value;
    const jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked').value;
    const pesan = document.getElementById('pesan').value;
    
    // Format tanggal lahir untuk ditampilkan
    const dateObj = new Date(tanggalLahir);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = dateObj.toLocaleDateString('id-ID', options);
    
    // Tampilkan data di info box
    const userDataElement = document.getElementById('userData');
    userDataElement.innerHTML = `
        <strong>Data Anda:</strong>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Tanggal Lahir:</strong> ${formattedDate}</p>
        <p><strong>Jenis Kelamin:</strong> ${jenisKelamin}</p>
        <p><strong>Pesan:</strong> ${pesan}</p>
    `;
    
    // Animasi smooth scroll ke info box
    document.querySelector('.info-box').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest' 
    });
    
    // Optional: Tampilkan alert sukses
    alert('Pesan berhasil dikirim! Data Anda telah ditampilkan di box informasi.');
});

// Smooth scrolling untuk navigasi
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animasi untuk headquarter circles saat di-hover
const hqCircles = document.querySelectorAll('.hq-circle');
hqCircles.forEach(circle => {
    circle.addEventListener('mouseenter', function() {
        this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    });
    
    circle.addEventListener('mouseleave', function() {
        this.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))';
    });
});