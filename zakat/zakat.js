var inputGram = document.getElementById("emas-gram");
var tombol = document.getElementById("hitung");
var hasil = document.getElementById("hasil");
var historyList = document.getElementById("history");

// Array untuk menampung data zakat
var zakatHistory = [];

// TODO: Isi dengan nilai harga emas/gram rumahan (misal: 1100000)
var hargaEmasRupiah = 1100000;

// Fungsi untuk menampilkan daftar riwayat ke halaman
function tampilkan() {
  historyList.innerHTML = "";

  for (var i = 0; i < zakatHistory.length; i++) {
    var li = document.createElement("li");
    li.className = "history";
    li.innerHTML = zakatHistory[i];
    historyList.appendChild(li);
  }
}

// Fungsi untuk memuat data dari localStorage
function muatHistory() {
  var data = localStorage.getItem("zakatHistory");
  if (data !== null) {
    zakatHistory = JSON.parse(data);
  }
  tampilkan();
}

// Fungsi untuk menyimpan hasil ke localStorage dan update tampilan
function simpanHistory(text) {
  zakatHistory.unshift(text); // Tambah ke depan
  if (zakatHistory.length > 10) {
    zakatHistory.pop(); // Maks 10 data terakhir
  }

  localStorage.setItem("zakatHistory", JSON.stringify(zakatHistory));
  tampilkan();
}

// Saat tombol diklik, hitung zakat
tombol.addEventListener("click", function () {
  var emas = parseFloat(inputGram.value);
  var nisab = 85;

  if (isNaN(emas) || emas <= 0) {  
    hasil.textContent = "Masukkan jumlah emas yang valid!";
    return;
  }if (emas < nisab) {
    hasil.textContent = "Belum wajib zakat"
    simpanHistory(`Emas ${emas} gram = Belum Wajib zakat`)
  } else {
    var zakatGram = emas * 0.025;
    var zakatRupiah = zakatGram * hargaEmasRupiah;

    hasil.textContent =
      "Wajib zakat " + zakatGram + " gram (sekitar Rp " + zakatRupiah + ")";

    simpanHistory(
      "Emas " + emas + " gram = Zakat " + zakatGram + " gr (Rp " + zakatRupiah + ")"
    );
  }

  // TODO: Kosongkan inputGram setelah proses
  inputGram.value = "";
});

// Panggil muatHistory agar data tampil saat halaman dibuka
muatHistory();
