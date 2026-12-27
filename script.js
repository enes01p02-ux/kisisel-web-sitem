// İletişim formu gönderildiğinde kontrol ve bildirim
function formuKontrolEt(event) {
    event.preventDefault(); // Sayfanın yenilenmesini engeller

    const adSoyad = document.getElementById("adsoyad").value.trim();
    const email = document.getElementById("email").value.trim();
    const mesaj = document.getElementById("mesaj").value.trim();

    if (adSoyad === "" || email === "" || mesaj === "") {
        alert("Lütfen tüm alanları doldurun!");
        return false;
    }

    alert("Teşekkürler " + adSoyad + "! Mesajınız başarıyla alındı.");
    document.getElementById("iletisimFormu").reset();
    return true;
}

// Form temizleme uyarısı
function formuTemizle() {
    return confirm("Formdaki tüm bilgileri temizlemek istediğinize emin misiniz?");
}
// Başlığın yanındaki canlı saati günceller
function canliSaatiGuncelle() {
    const saatAlani = document.getElementById("canli-saat");
    if (!saatAlani) return;

    const simdi = new Date();
    const saat = simdi.toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    saatAlani.textContent = " | " + saat;
}

canliSaatiGuncelle();
setInterval(canliSaatiGuncelle, 1000);