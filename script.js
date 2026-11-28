
// ===================================
// TECHCARE ONLINE SERVICE BOOKING
// ===================================

// Mengambil elemen HTML
const bookingForm = document.getElementById("bookingForm");
const bookingResult = document.getElementById("bookingResult");
const serviceDate = document.getElementById("serviceDate");

// Mengatur tanggal minimum menjadi hari ini
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

serviceDate.min = localToday;

// Mengambil data booking dari Local Storage
function getBookings() {
    return JSON.parse(localStorage.getItem("techcareBookings")) || [];
}

// Menyimpan data booking
function saveBooking(booking) {
    const bookings = getBookings();

    bookings.push(booking);

    localStorage.setItem(
        "techcareBookings",
        JSON.stringify(bookings)
    );
}

// Membuat nomor booking otomatis
function generateBookingNumber() {
    return "TC-" + Date.now().toString().slice(-8);
}

// Menangani pengiriman formulir
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Mengambil nilai formulir
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const device = document.getElementById("device").value;
    const date = serviceDate.value;
    const time = document.getElementById("serviceTime").value;
    const problem = document.getElementById("problem").value.trim();

    // Validasi nomor telepon sederhana
    const phonePattern = /^[0-9+\-\s]{9,16}$/;

    if (!phonePattern.test(phone)) {
        alert("Silakan masukkan nomor telepon yang valid.");
        return;
    }

    // Validasi tanggal
    if (date < localToday) {
        alert("Tanggal servis tidak boleh sudah lewat.");
        return;
    }

    // Membuat data booking
    const booking = {
        bookingNumber: generateBookingNumber(),
        name: name,
        phone: phone,
        device: device,
        date: date,
        time: time,
        problem: problem,
        status: "Menunggu Konfirmasi",
        createdAt: new Date().toISOString()
    };

    // Menyimpan booking
    saveBooking(booking);

    // Menampilkan hasil booking
    bookingResult.style.display = "block";

    bookingResult.innerHTML = `
        <h3>Booking Berhasil!</h3>
        <p>Terima kasih, <strong>${escapeHTML(name)}</strong>.</p>
        <p>Nomor Booking: <strong>${escapeHTML(booking.bookingNumber)}</strong></p>
        <p>Perangkat: ${escapeHTML(device)}</p>
        <p>Tanggal: ${escapeHTML(date)}</p>
        <p>Jam: ${escapeHTML(time)}</p>
        <p>Status: <strong>${escapeHTML(booking.status)}</strong></p>
        <p>Data booking berhasil disimpan di browser Anda.</p>
    `;

    // Mengosongkan formulir
    bookingForm.reset();

    // Mengembalikan batas tanggal minimum
    serviceDate.min = localToday;

    // Mengarahkan pengguna ke hasil booking
    bookingResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Mengamankan teks yang ditampilkan ke HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Menampilkan jumlah booking yang sudah tersimpan di console
console.log("TechCare Booking System berhasil dijalankan.");
console.log("Total booking tersimpan:", getBookings().length);
