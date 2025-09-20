// tanggal acara seperti yang di inginkan
var countDownDate = new Date("Sep 7, 2027 09:00:00").getTime();

// Update condown setiap 1 detik
      var countdown = setInterval(function () {
        var now = new Date().getTime();
        var distance = countDownDate - now;

        // Hitung hari, jam, menit, detik
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);
                  
       // Menampilkan ke HTML
        document.getElementById("day").innerHTML = days < 10 ? "0" + days : days;
        document.getElementById("hour").innerHTML = hours < 10 ? "0" + hours : hours;
        document.getElementById("minute").innerHTML = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("second").innerHTML = seconds < 10 ? "0" + seconds : seconds;
                  
        // Jika waktu habis
       if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countDown").innerHTML = "<p class='text-red-600 font-bold'>Acara telah dimulai!</p>";
        }
      }, 1000);

// Musik
document.addEventListener("DOMContentLoaded", function () {
    const music = document.getElementById('bg-music');
    const toggleBtn = document.getElementById('toggle-music');
    const musicIcon = document.getElementById('music-icon');

    toggleBtn.addEventListener('click', () => {
      if (music.paused) {
        music.play();
        musicIcon.className = 'bi bi-music-note-beamed';
      } else {
        music.pause();
        musicIcon.className = 'bi bi-boombox';
      }
    });
  });


// rsvp
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("rsvpForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      nama: document.getElementById("nama").value.trim(),
      whatsapp: document.getElementById("whatsapp").value.trim(),
      country_code: document.getElementById("country_code").value,
      jumlah: document.getElementById("jumlah").value,
      kehadiran: document.getElementById("kehadiran").value,
      komentar: document.getElementById("komentar").value.trim()
    };

    if (!data.nama || !data.whatsapp || !data.jumlah || !data.kehadiran) {
      alert("Harap isi semua kolom wajib.");
      return;
    }

    const existingRSVP = JSON.parse(localStorage.getItem("rsvpList")) || [];
    existingRSVP.push(data);
    localStorage.setItem("rsvpList", JSON.stringify(existingRSVP));

    alert("Terima kasih, konfirmasi Anda telah tersimpan!");
    form.reset();
    renderRSVPs();
  });

  renderRSVPs();
});

function renderRSVPs() {
  const listContainer = document.getElementById("rsvpList");
  const rsvps = JSON.parse(localStorage.getItem("rsvpList")) || [];

  if (rsvps.length === 0) {
    listContainer.innerHTML = "<p class='text-center'>Belum ada konfirmasi.</p>";
    return;
  }

  listContainer.innerHTML = "<h3 class='font-semibold mb-4'>Daftar Konfirmasi:</h3>" +
    rsvps.map((r, i) => `
      <div class="border p-3 rounded mb-3 bg-gray-50">
        <strong>${i + 1}. ${r.nama}</strong><br/>
        No: ${r.country_code} ${r.whatsapp}<br/>
        Kehadiran: ${r.kehadiran}<br/>
        Jumlah: ${r.jumlah}<br/>
        Pesan: ${r.komentar || "-"}
      </div>
    `).join("");
}
