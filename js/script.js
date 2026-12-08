// DATA PRODUK JAVA JAMU

const daftarProduk = [
    {
        nama: "Kunyit Asam",
        harga: 10000
    },
    {
        nama: "Beras Kencur Jahe Merah",
        harga: 10000
    },
    {
        nama: "Temulawak",
        harga: 10000
    },
    {
        nama: "Pahitan",
        harga: 12000
    },
    {
        nama: "Wedang Uwuh",
        harga: 12000
    },
    {
        nama: "Sinom",
        harga: 10000
    }
];

const hargaTambahan = {
    "": 0,
    "Madu": 2500,
    "Jeruk Nipis": 1500,
    "Daun Mint": 1500
};

// NAVBAR RESPONSIF

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const menuTerbuka = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", menuTerbuka);
    });
}

// ISI PILIHAN PRODUK DI FORM PEMESANAN

const pilihProduk = document.getElementById("pilihProduk");

if (pilihProduk) {
    daftarProduk.forEach(function (produk) {
        const option = document.createElement("option");

        option.value = produk.nama;

        option.textContent =
            `${produk.nama} — Rp${produk.harga.toLocaleString("id-ID")}`;

        pilihProduk.appendChild(option);
    });
}

// FORM PEMESANAN DAN RINGKASAN STRUK

const formPesanan = document.getElementById("formPesanan");
const struk = document.getElementById("struk");
const isiStruk = document.getElementById("isiStruk");
const btnKirimWhatsApp = document.getElementById("btnKirimWhatsApp");

let dataPesanan = null;

if (formPesanan) {
    formPesanan.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("namaPelanggan").value.trim();

        const telepon = document.getElementById("nomorTelepon").value.trim();

        const namaProduk = document.getElementById("pilihProduk").value;

        const jumlah = Number(document.getElementById("jumlahProduk").value);

        const tambahan = document.getElementById("tambahan").value;

        const alamat = document.getElementById("alamatPelanggan").value.trim();

        const produkDipilih = daftarProduk.find(function (produk) {
            return produk.nama === namaProduk;
        });

        if (
            !nama ||
            !telepon ||
            !produkDipilih ||
            !Number.isInteger(jumlah) ||
            jumlah < 1
        ) {
            alert("Mohon lengkapi data dan pilih jumlah produk minimal 1.");
            return;
        }

        const biayaTambahan = hargaTambahan[tambahan] || 0;

        const total = (produkDipilih.harga + biayaTambahan) * jumlah;

        dataPesanan = {
            nama: nama,
            telepon: telepon,
            produk: produkDipilih.nama,
            harga: produkDipilih.harga,
            jumlah: jumlah,
            tambahan: tambahan,
            biayaTambahan: biayaTambahan,
            alamat: alamat,
            total: total
        };

        isiStruk.innerHTML = `
            <div class="receipt-row">
                <span>Nama</span>
                <strong>${escapeHTML(dataPesanan.nama)}</strong>
            </div>

            <div class="receipt-row">
                <span>Nomor WhatsApp</span>
                <strong>${escapeHTML(dataPesanan.telepon)}</strong>
            </div>

            <div class="receipt-row">
                <span>Produk</span>
                <strong>${escapeHTML(dataPesanan.produk)}</strong>
            </div>

            <div class="receipt-row">
                <span>Harga per botol</span>
                <strong>Rp${dataPesanan.harga.toLocaleString("id-ID")}</strong>
            </div>

            <div class="receipt-row">
                <span>Jumlah</span>
                <strong>${dataPesanan.jumlah} botol</strong>
            </div>

            <div class="receipt-row">
                <span>Tambahan</span>
                <strong>
                    ${
                        dataPesanan.tambahan
                        ? escapeHTML(dataPesanan.tambahan) +
                        " (+Rp" +
                        dataPesanan.biayaTambahan.toLocaleString("id-ID") +
                        ")"
                        : "Tidak ada"
                    }
                </strong>
            </div>

            <div class="receipt-row">
                <span>Alamat / Catatan</span>
                <strong>${escapeHTML(dataPesanan.alamat || "-")}</strong>
            </div>

            <div class="receipt-total">
                <span>Total</span>
                <strong>Rp${dataPesanan.total.toLocaleString("id-ID")}</strong>
            </div>
        `;

        struk.classList.remove("hidden");

        struk.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

// KIRIM PESANAN KE WHATSAPP

if (btnKirimWhatsApp) {
    btnKirimWhatsApp.addEventListener("click", function () {
        if (!dataPesanan) {
            alert("Buat ringkasan pesanan terlebih dahulu.");
            return;
        }

        const pesan = `Halo Java Jamu, saya ingin memesan:

Nama: ${dataPesanan.nama}
Nomor WhatsApp: ${dataPesanan.telepon}
Produk: ${dataPesanan.produk}
Harga per botol: Rp${dataPesanan.harga.toLocaleString("id-ID")}
Jumlah: ${dataPesanan.jumlah} botol
Tambahan: ${dataPesanan.tambahan || "Tidak ada"}
Alamat/Catatan: ${dataPesanan.alamat || "-"}
Total: Rp${dataPesanan.total.toLocaleString("id-ID")}

Mohon konfirmasi pesanan saya. Terima kasih.`;

        const nomorPenjual = "6283139501874";

        const urlWhatsApp =
            `https://wa.me/${nomorPenjual}?text=${encodeURIComponent(pesan)}`;

        window.open(urlWhatsApp, "_blank");
    });
}

// AMANKAN TEKS PENGGUNA SAAT DIMASUKKAN KE RINGKASAN

function escapeHTML(teks) {
    return String(teks).replace(/[&<>"']/g, function (karakter) {
        const pengganti = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return pengganti[karakter];
    });
}