document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault(); // Mencegah reload halaman
    alert("Pesan Anda sudah terkirim! Terima kasih.");
    this.reset();
});
