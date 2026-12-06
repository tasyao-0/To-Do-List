const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");
const taskCounter = document.querySelector("#task-counter");

// Fungsi memperbarui teks "X / Y Selesai"
function perbaruiCounter() {
    const semuaItem = daftar.querySelectorAll("li");
    const itemSelesai = daftar.querySelectorAll("li.selesai");
    taskCounter.textContent = `${itemSelesai.length} / ${semuaItem.length} Selesai`;
}

// Fungsi menyimpan seluruh daftar tugas ke localStorage
function simpanKeLocalStorage() {
    const daftarTugas = [];
    daftar.querySelectorAll("li").forEach((item) => {
        const teks = item.querySelector("span").textContent;
        const selesai = item.classList.contains("selesai");
        daftarTugas.push({ teks, selesai });
    });
    localStorage.setItem("tugas", JSON.stringify(daftarTugas));
    perbaruiCounter();
}

// Fungsi membuat elemen <li> tugas baru lengkap dengan ikon & tombol hapus
function buatElemenTugas(teks, selesai = false) {
    const item = document.createElement("li");
    item.className = "todo-item";
    if (selesai) {
        item.classList.add("selesai");
    }

    // Bagian kiri: ikon centang + teks tugas
    const todoLeft = document.createElement("div");
    todoLeft.className = "todo-left";

    const checkbox = document.createElement("i");
    checkbox.className = selesai
        ? "fa-solid fa-circle-check checkbox"
        : "fa-regular fa-circle checkbox";

    const spanTeks = document.createElement("span");
    spanTeks.textContent = teks;

    todoLeft.appendChild(checkbox);
    todoLeft.appendChild(spanTeks);

    // Bagian kanan: elemen <button> hapus
    const btnHapus = document.createElement("button");
    btnHapus.className = "delete-btn";
    btnHapus.innerHTML = '<i class="fa-solid fa-trash-can"></i>';

    btnHapus.addEventListener("click", (e) => {
        e.stopPropagation(); // Mencegah klik tombol hapus memicu toggle selesai
        item.remove();
        simpanKeLocalStorage();
    });

    // Event klik pada item untuk menandai selesai / belum selesai
    item.addEventListener("click", () => {
        item.classList.toggle("selesai");
        const isSelesai = item.classList.contains("selesai");
        checkbox.className = isSelesai
            ? "fa-solid fa-circle-check checkbox"
            : "fa-regular fa-circle checkbox";
        simpanKeLocalStorage();
    });

    item.appendChild(todoLeft);
    item.appendChild(btnHapus);
    daftar.appendChild(item);
}

// Memuat data tersimpan dari localStorage saat halaman pertama kali dibuka
const tersimpan = JSON.parse(localStorage.getItem("tugas")) || [
    { teks: "project webdev", selesai: true },
    { teks: "presentasi", selesai: true },
    { teks: "belajar", selesai: false }
];

tersimpan.forEach((tugas) => {
    buatElemenTugas(tugas.teks, tugas.selesai);
});
perbaruiCounter();

// Event klik tombol tambah
btnTambah.addEventListener("click", () => {
    const teks = input.value.trim();
    if (teks === "") {
        pesanError.textContent = "Tugas tidak boleh kosong!";
        return;
    }
    pesanError.textContent = "";
    buatElemenTugas(teks, false);
    simpanKeLocalStorage();
    input.value = "";
});

// Mendukung tekan tombol Enter di kolom input
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btnTambah.click();
    }
});