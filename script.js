
/* =========================================
   DATA UNDANGAN SYUKURAN
========================================= */

const undangan = {
    keluarga: "Keluarga Besar Bapa Ello&Mamah Ello Sekeluarga",

    hari: "Jumat",

    // Tanggal acara: Jumat, 18 Desember 2026
    tanggal: "2026-12-18",

    jam: "13.00 WIB-selesai",

    lokasi: "Kediaman Keluarga",

    alamat: "Jalan Temanggung Tilung V, Kecamatan Jekan Raya, Kota Palangka Raya, Kalimantan Tengah",

    whatsapp: "6281352989444"
};


/* =========================================
   MENAMPILKAN INFORMASI UNDANGAN
========================================= */

document.getElementById("familyName").textContent =
    undangan.keluarga;

document.getElementById("eventLocation").textContent =
    undangan.lokasi;

document.getElementById("eventAddress").textContent =
    undangan.alamat;

document.getElementById("eventTime").textContent =
    undangan.jam;


/* FORMAT TANGGAL */

const tanggalAcara = new Date(
    undangan.tanggal + "T13:00:00"
);

if (!isNaN(tanggalAcara.getTime())) {

    document.getElementById("eventDate").textContent =
        tanggalAcara.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

} else {

    document.getElementById("eventDate").textContent =
        "Jumat, 18 Desember 2026";

}
/* =========================================
   GOOGLE MAPS
========================================= */

const alamatMaps = encodeURIComponent(undangan.alamat);

document.getElementById("mapLink").href =
    "https://www.google.com/maps/search/?api=1&query=" +
    alamatMaps;


/* =========================================
   WHATSAPP KONFIRMASI
========================================= */

const pesanWhatsApp =
    "Halo, saya ingin mengonfirmasi kehadiran " +
    "pada acara syukuran " +
    undangan.keluarga +
    ". Terima kasih atas undangannya.";

document.getElementById("waLink").href =
    "https://wa.me/" +
    undangan.whatsapp +
    "?text=" +
    encodeURIComponent(pesanWhatsApp);


/* =========================================
   NAMA TAMU UNDANGAN
========================================= */

const parameterURL =
    new URLSearchParams(window.location.search);

const namaTamu = parameterURL.get("to");

if (namaTamu) {

    document.getElementById("guestName").textContent =
        namaTamu;

}


/* =========================================
   TOMBOL BUKA UNDANGAN
========================================= */

function openInvitation() {

    const cover = document.getElementById("cover");

    const invitation =
        document.getElementById("invitation");

    cover.style.display = "none";

    invitation.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   COUNTDOWN
========================================= */

function updateCountdown() {

    if (!undangan.tanggal) {

        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).textContent = "--";
        });

        return;
    }

    const tujuan = new Date(
        undangan.tanggal + "T13:00:00"
    ).getTime();

    const sekarang = Date.now();

    const selisih = tujuan - sekarang;

    if (selisih <= 0) {

        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).textContent = "00";
        });

        return;
    }

    const hari = Math.floor(
        selisih / (1000 * 60 * 60 * 24)
    );

    const jam = Math.floor(
        (selisih / (1000 * 60 * 60)) % 24
    );

    const menit = Math.floor(
        (selisih / (1000 * 60)) % 60
    );

    const detik = Math.floor(
        (selisih / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(hari).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(jam).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(menit).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(detik).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);
