// Popup muncul saat buka halaman
window.onload = function() {
    var popup = document.getElementById("popup");
    if (popup) {
        popup.style.display = "block";
    }
}

// Tutup popup
function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// Form
function kirimPesan(event) {
    event.preventDefault();
    alert("Pesan anda terkirim ✅");
}