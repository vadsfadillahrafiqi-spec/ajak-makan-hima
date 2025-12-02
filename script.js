// --- FUNGSI UTAMA UNTUK BERPINDAH TOMBOL ---
function pindahTombol(idTombol, sesi) {
    const tombol = document.getElementById(idTombol);
    const container = document.getElementById('container');
    const containerRect = container.getBoundingClientRect();
    const tombolRect = tombol.getBoundingClientRect();
    const maxWidth = containerRect.width - tombolRect.width - 20; 
    const maxHeight = containerRect.height - tombolRect.height - 20;
    const minX = 0;
    const minY = 0;

    let newX = Math.floor(Math.random() * maxWidth) - (containerRect.width / 2) + (tombolRect.width / 2);
    let newY = Math.floor(Math.random() * maxHeight) - (containerRect.height / 2) + (tombolRect.height / 2);

    newX = Math.max(minX - (containerRect.width / 2) + (tombolRect.width / 2), Math.min(newX, maxWidth - (containerRect.width / 2) + (tombolRect.width / 2)));
    newY = Math.max(minY - (containerRect.height / 2) + (tombolRect.height / 2), Math.min(newY, maxHeight - (containerRect.height / 2) + (tombolRect.height / 2)));

    tombol.style.transform = `translate(${newX}px, ${newY}px)`;
    tombol.style.transition = 'transform 0.1s ease-out';
}


// --- FUNGSI NAVIGASI SESI ---

function lanjutSesi2() {
    document.getElementById('sesi1').style.display = 'none';
    document.getElementById('sesi2').style.display = 'block';
}

function lanjutSesi3() {
    document.getElementById('sesi2').style.display = 'none';
    document.getElementById('sesi3').style.display = 'block';
    
    // Panggil fungsi email
    siapkanLinkEmail();
}


// --- FUNGSI FINAL UNTUK MENGATUR LINK EMAIL (MENGUTAMAKAN GMAIL) ---
function siapkanLinkEmail() {
    const linkElement = document.getElementById('seatalkLink'); 

    // Alamat Email Tujuan (To:)
    const YOUR_EMAIL = "vadsfadillah.rafiqi@shopeemobile-external.com";
    
    // Siapkan Isi Pesan dan Subjek (URL Encoded)
    const pesanTemplate = encodeURIComponent("MMMMAAAUUU DDDOOONNNGGG");
    const subjek = encodeURIComponent("Jadwal Makan Malam Kita!");

    // URL Spesifik untuk Gmail
    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${YOUR_EMAIL}&su=${subjek}&body=${pesanTemplate}`;
    
    // Terapkan ke elemen link
    linkElement.setAttribute('href', gmailURL);
    linkElement.textContent = "Kirim"; // Tambahkan emoji lagi
    
    // Tetap gunakan target="_blank" agar membuka di tab baru
    linkElement.setAttribute('target', '_blank');

    // Ganti tulisan di sesi 3
    const sesi3Text = document.querySelector('#sesi3 p');
    sesi3Text.innerHTML = `Konfirmasi Mba Hima sudah diterima. Silakan klik tombol di bawah untuk kirim balasan ke orang paling ganteng! wkwkwkwk`;
}