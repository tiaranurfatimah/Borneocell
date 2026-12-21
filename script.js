/* =================================
   1. DATA BANNER SLIDER
================================= */

const slides = [
    {
        theme: 'axis',
        label: 'PROMO AXIS • PAKET 28 HARI',
        title: 'Internetan Seru<br><span>Suka-Suka!</span>',
        description: 'Pilih Paket BRONET, OWSEM, hingga SUKA-SUKA aktif 28 hari penuh. Bebas atur kuota hemat untuk streaming, chat, dan gaming tanpa batas.',
        ctaText: 'Pilih Paket AXIS →',
        ctaHref: 'paket-data.html?operator=AXIS'
    },
    {
        theme: 'smartfren',
        label: 'SMARTFREN • GOKIL MAX',
        title: 'Kuota Maksimal,<br><span>Gokil Seharian!</span>',
        description: 'Nikmati kuota besar Smartfren GOKIL MAX untuk aktivitas online seharian penuh. Koneksi ngebut dan stabil, isi ulang cepat di Borneo Cell 2.',
        ctaText: 'Ambil Kuota Smartfren →',
        ctaHref: 'paket-data.html?operator=Smartfren'
    },
    {
        theme: 'tri',
        label: 'TRI • PAKET ISI ULANG HAPPY',
        title: 'Jadi Trendsetter,<br><span>Kuota Lebih Hemat!</span>',
        description: 'Paket Happy Tri mulai 9GB/7 hari Rp25 ribu hingga 30GB/30 hari Rp80 ribu plus ekstra nelpon puas. Jaringan cepat dan ramah di kantong.',
        ctaText: 'Cek Paket Happy Tri →',
        ctaHref: 'paket-data.html?operator=Tri'
    },
    {
        theme: 'xl',
        label: 'XL • BEBAS PUAS',
        title: 'Bebas Bayar,<br><span>Kuota Numpuk Terus!</span>',
        description: 'Bebas pilih paket mulai Rp3rb/hari hingga 30GB/bulan sesuai kantongmu. Kuota dan masa aktif terus terakumulasi tanpa takut hangus.',
        ctaText: 'Lihat Paket XL →',
        ctaHref: 'paket-data.html?operator=XL'
    }
];


/* =================================
   2. FUNGSI SLIDER
================================= */

let currentSlide = 0;

const heroBanner = document.getElementById('heroBanner');
const heroContent = document.getElementById('heroContent');
const heroLabel = document.getElementById('heroLabel');
const heroTitle = document.getElementById('heroTitle');
const heroDescription = document.getElementById('heroDescription');
const heroCtaPrimary = document.getElementById('heroCtaPrimary');

const dots = document.querySelectorAll('.slider-dots .dot');
const promoSlides = document.querySelectorAll('.promo-slide');

function showSlide(index, animateText = true) {
    currentSlide = (index + slides.length) % slides.length;
    const activeData = slides[currentSlide];

    if (heroBanner) {
        heroBanner.setAttribute('data-theme', activeData.theme);
    }

    if (animateText && heroContent) {
        heroContent.classList.remove('is-animating');
        void heroContent.offsetWidth;
        heroContent.classList.add('is-animating');
    }

    if (heroLabel) {
        heroLabel.textContent = activeData.label;
    }

    if (heroTitle) {
        heroTitle.innerHTML = activeData.title;
    }

    if (heroDescription) {
        heroDescription.textContent = activeData.description;
    }

    if (heroCtaPrimary) {
        heroCtaPrimary.textContent = activeData.ctaText;
        heroCtaPrimary.href = activeData.ctaHref;
    }

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });

    promoSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });
}


/* =================================
   3. TOMBOL SLIDER KIRI DAN KANAN
================================= */

const prevButton = document.getElementById('prevSlide');
const nextButton = document.getElementById('nextSlide');
let slideTimer = null;

function resetSlideTimer() {
    if (!heroTitle || slides.length === 0) return;
    clearInterval(slideTimer);
    slideTimer = setInterval(function() {
        showSlide(currentSlide + 1, true);
    }, 4500);
}

if (prevButton) {
    prevButton.addEventListener('click', function() {
        showSlide(currentSlide - 1, true);
        resetSlideTimer();
    });
}

if (nextButton) {
    nextButton.addEventListener('click', function() {
        showSlide(currentSlide + 1, true);
        resetSlideTimer();
    });
}


/* =================================
   4. INDIKATOR SLIDER
================================= */

dots.forEach((dot) => {
    dot.addEventListener('click', function() {
        const slideIndex = Number(this.dataset.slide);
        showSlide(slideIndex, true);
        resetSlideTimer();
    });
});


/* =================================
   5. SLIDER BERJALAN OTOMATIS
================================= */

if (heroTitle) {
    showSlide(0, false);
    resetSlideTimer();

    if (heroBanner) {
        heroBanner.addEventListener('mouseenter', function() {
            clearInterval(slideTimer);
        });
        heroBanner.addEventListener('mouseleave', function() {
            resetSlideTimer();
        });
    }
}


/* =================================
   6. MENU NAVIGASI HP
================================= */

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });
}


/* =================================
   7. MENU TERTUTUP SETELAH DIPILIH
================================= */

const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach((link) => {
    link.addEventListener('click', function() {
        if (navMenu) {
            navMenu.classList.remove('show');
        }
    });
}); 


document.addEventListener("DOMContentLoaded", function () {
    const page = document.querySelector(".pulsa-page");
    if (!page) return;

    const nomorHP = document.getElementById("nomorHP");
    const operatorGrid = document.querySelector(".pulsa-operator-grid");
    const nominalGrid = document.getElementById("nominalGrid");

    const cartButton = document.getElementById("cartButton");
    const cartModal = document.getElementById("cartModal");
    const closeCart = document.getElementById("closeCart");
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");

    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartAdmin = document.getElementById("cartAdmin");
    const cartTotal = document.getElementById("cartTotal");

    const addButton = document.getElementById("addToCart");
    const checkoutButton = document.getElementById("checkoutWhatsApp");

    const ADMIN_FEE = 3000;

    const HARGA_PULSA = {
        "Telkomsel": {},
        "Indosat": {},
        "XL": {},
        "AXIS": {},
        "Tri": {},
        "Smartfren": {},
        "by.U": {}
    };

    // Masukkan harga jual sebenarnya di sini.
    // Contoh: HARGA_PULSA.Telkomsel[5000] = 7000;

    let operatorTerpilih = "Telkomsel";
    let nominalTerpilih = null;
    let keranjang = [];

    function rupiah(angka) {
        return "Rp" + angka.toLocaleString("id-ID");
    }

    // PILIH OPERATOR
    function pilihOperator(operator) {
        operatorTerpilih = operator;
        nominalTerpilih = null;

        document.querySelectorAll(".operator-option").forEach(button => {
            const aktif = button.dataset.operator === operator;

            button.classList.toggle("selected", aktif);
            button.setAttribute("aria-pressed", aktif);
        });

        tampilkanNominal();
    }

    // PILIH NOMINAL
    function tampilkanNominal() {
        document.querySelectorAll(".nominal-option").forEach(button => {
            const nominal = Number(button.dataset.nominal);
            const harga = HARGA_PULSA[operatorTerpilih][nominal];

            const aktif = nominal === nominalTerpilih;
            button.classList.toggle("selected", aktif);
            button.setAttribute("aria-pressed", aktif);

            const keterangan = button.querySelector("small");

            if (keterangan) {
                keterangan.textContent =
                    harga ? "Harga jual: " + rupiah(harga) : "Harga belum diatur";
            }
        });
    }

    // EVENT KLIK OPERATOR
    operatorGrid.addEventListener("click", function (event) {
        const button = event.target.closest(".operator-option");
        if (!button) return;

        pilihOperator(button.dataset.operator);
    });

    // EVENT KLIK NOMINAL
    nominalGrid.addEventListener("click", function (event) {
        const button = event.target.closest(".nominal-option");
        if (!button) return;

        nominalTerpilih = Number(button.dataset.nominal);
        tampilkanNominal();
    });

    // TAMBAH KE KERANJANG
    addButton.addEventListener("click", function () {
        const nomor = nomorHP.value.replace(/\D/g, "");

        if (!/^08\d{8,11}$/.test(nomor)) {
            alert("Masukkan nomor HP yang benar, diawali 08.");
            nomorHP.focus();
            return;
        }

        if (!nominalTerpilih) {
            alert("Pilih nominal pulsa terlebih dahulu.");
            return;
        }

        const harga = HARGA_PULSA[operatorTerpilih][nominalTerpilih];

        if (!harga) {
            alert("Harga pulsa belum diatur. Silakan isi harga jual di bagian HARGA_PULSA pada script.js.");
            return;
        }

        keranjang.push({
            operator: operatorTerpilih,
            nomor: nomor,
            nominal: nominalTerpilih,
            harga: harga
        });

        nomorHP.value = "";
        nominalTerpilih = null;

        tampilkanNominal();
        tampilkanKeranjang();

        alert("Pesanan berhasil ditambahkan!");
    });

    // HITUNG TOTAL
    function hitungTotal() {
        const subtotal = keranjang.reduce((sum, item) => sum + item.harga, 0);
        const admin = keranjang.length * ADMIN_FEE;

        return {
            subtotal: subtotal,
            admin: admin,
            total: subtotal + admin
        };
    }

    // TAMPILKAN KERANJANG
    function tampilkanKeranjang() {
        cartItems.innerHTML = "";
        cartCount.textContent = keranjang.length;
        cartButton.hidden = keranjang.length === 0;

        if (keranjang.length === 0) {
            cartItems.innerHTML =
                '<div class="pulsa-cart-empty">Keranjang masih kosong.</div>';
        }

        keranjang.forEach((item, index) => {
            const elemen = document.createElement("div");
            elemen.className = "pulsa-cart-item";

            const info = document.createElement("div");
            info.innerHTML = `
                <h4>${item.operator} - ${rupiah(item.nominal)}</h4>
                <p>Nomor: ${item.nomor}</p>
                <p>Harga pulsa: ${rupiah(item.harga)}</p>
            `;

            const hapus = document.createElement("button");
            hapus.type = "button";
            hapus.className = "pulsa-remove-item";
            hapus.textContent = "Hapus";

            hapus.addEventListener("click", function () {
                keranjang.splice(index, 1);
                tampilkanKeranjang();
            });

            elemen.append(info, hapus);
            cartItems.appendChild(elemen);
        });

        const total = hitungTotal();

        cartSubtotal.textContent = rupiah(total.subtotal);
        cartAdmin.textContent = rupiah(total.admin);
        cartTotal.textContent = rupiah(total.total);
    }

    // BUKA DAN TUTUP KERANJANG
    cartButton.addEventListener("click", function () {
        cartModal.classList.add("open");
        cartModal.setAttribute("aria-hidden", "false");
    });

    closeCart.addEventListener("click", function () {
        cartModal.classList.remove("open");
        cartModal.setAttribute("aria-hidden", "true");
    });

    cartModal.addEventListener("click", function (event) {
        if (event.target === cartModal) {
            cartModal.classList.remove("open");
            cartModal.setAttribute("aria-hidden", "true");
        }
    });

    // CHECKOUT WHATSAPP
    checkoutButton.addEventListener("click", function () {
        if (keranjang.length === 0) {
            alert("Keranjang masih kosong.");
            return;
        }

        const total = hitungTotal();

        let pesan = "Halo Borneo Cell 2, saya ingin memesan pulsa.\n\n";
        pesan += "RINCIAN PESANAN\n\n";

        keranjang.forEach((item, index) => {
            pesan += `${index + 1}. ${item.operator}\n`;
            pesan += `Nomor: ${item.nomor}\n`;
            pesan += `Nominal: ${rupiah(item.nominal)}\n`;
            pesan += `Harga: ${rupiah(item.harga)}\n\n`;
        });

        pesan += `Subtotal: ${rupiah(total.subtotal)}\n`;
        pesan += `Biaya admin (${keranjang.length} pesanan): ${rupiah(total.admin)}\n`;
        pesan += `TOTAL: ${rupiah(total.total)}\n\n`;
        pesan += "Mohon konfirmasi pesanan saya. Terima kasih.";

        const url = "https://wa.me/6285602810203?text=" +
            encodeURIComponent(pesan);

        window.open(url, "_blank");
    });

    // TAMPILAN AWAL
    pilihOperator("Telkomsel");
    tampilkanKeranjang();
});




/* =========================================
   BORNEO CELL 2 - DATA PRODUK RESMI
   7 OPERATOR | PAKET DATA & PULSA
========================================= */

const BORNEO_PAKET_DATA = {
    "Telkomsel": [
        ["7GB", 1, 10000],
        ["7GB", 2, 13000],
        ["7GB", 3, 15000],
        ["7GB", 5, 17000],
        ["9GB", 5, 21000],
        ["7GB", 7, 22000],
        ["10GB", 7, 30000],
        ["7GB", 14, 27000],
        ["7GB", 28, 38000],
        ["9GB", 28, 47000],
        ["15GB", 28, 53000],
        ["17GB", 28, 57000],
        ["25GB", 28, 80000]
    ],
    "Indosat": [
        ["7GB", 1, 10000],
        ["8GB", 2, 14000],
        ["10GB", 3, 18000],
        ["20GB", 3, 22000],
        ["7GB", 5, 20000],
        ["10GB", 5, 22000],
        ["13GB", 7, 25000],
        ["8GB", 14, 30000],
        ["12GB", 14, 35000],
        ["6GB", 28, 37000],
        ["9GB", 28, 40000],
        ["15GB", 28, 50000],
        ["22GB", 28, 60000],
        ["28GB", 28, 69000],
        ["36GB", 28, 77000],
        ["5.5GB UNLI", 30, 38000],
        ["10GB UNLI", 30, 60000],
        ["20GB UNLI", 30, 85000],
        ["35GB UNLI", 30, 108000],
        ["45GB UNLI", 30, 120000]
    ],
    "Tri": [
        ["10GB", 1, 10000],
        ["10GB", 2, 15000],
        ["6GB", 3, 16000],
        ["10GB", 5, 21000],
        ["15GB", 7, 27000],
        ["8GB", 14, 30000],
        ["7GB", 28, 35000],
        ["9GB", 28, 40000],
        ["15GB", 28, 50000],
        ["30GB", 28, 77000],
        ["42GB", 28, 90000],
        ["9GB ALWAYS ON", "Always On", 28000],
        ["6GB ALWAYS ON", "Always On", 35000]
    ],
    "XL": [
        ["10GB", 1, 10000],
        ["7GB", 2, 13000],
        ["7GB", 3, 15000],
        ["7GB", 5, 18000],
        ["10GB", 5, 21000],
        ["15GB", 7, 27000],
        ["7GB", 10, 22000],
        ["9GB", 10, 27000],
        ["7GB", 14, 26000],
        ["7GB", 28, 37000],
        ["10GB", 28, 42000],
        ["15GB", 28, 50000],
        ["22GB", 28, 60000],
        ["28GB", 28, 68000],
        ["36GB", 28, 80000],
        ["46GB", 28, 90000]
    ],
    "AXIS": [
        ["7GB", 2, 11000],
        ["7GB", 3, 15000],
        ["7GB", 5, 16000],
        ["7GB", 28, 37000],
        ["10GB", 28, 45000],
        ["15GB", 28, 50000],
        ["23GB", 28, 60000]
    ],
    "Smartfren": [
        ["1GB", 3, 10000],
        ["3GB", 5, 16000],
        ["2GB", 10, 15000],
        ["7GB", 14, 22000],
        ["6GB", 2, 12000],
        ["6GB", 3, 15000],
        ["6GB", 5, 18000],
        ["9GB", 7, 22000],
        ["7GB", 28, 35000],
        ["9GB", 28, 42000],
        ["15GB", 28, 50000],
        ["22GB", 28, 60000],
        ["30GB", 28, 80000],
        ["UNLI 1GB/HARI", 7, 20000],
        ["UNLI 2GB/HARI", 7, 25000],
        ["UNLI 3GB/HARI", 7, 35000],
        ["UNLI 1GB/HARI", 28, 78000],
        ["UNLI 2GB/HARI", 28, 95000]
    ],
    "by.U": [
        ["10GB", 1, 13000],
        ["17GB", 7, 26000],
        ["10GB", 10, 27000],
        ["6GB", 3, 12000],
        ["10GB", 5, 17000],
        ["8GB", 14, 28000],
        ["7GB", 28, 35000],
        ["UNLIMITED", 14, 50000],
        ["UNLIMITED 30GB", 28, 75000],
        ["UNLIMITED 65GB", 28, 100000]
    ]
};

function borneoGetPeriodeMeta(masaAktif) {
    if (typeof masaAktif !== "number") {
        return { periode: masaAktif, badgeClass: "bulanan", durasi: masaAktif };
    }
    if (masaAktif <= 5) {
        return { periode: "Harian", badgeClass: "harian", durasi: masaAktif + " Hari" };
    }
    if (masaAktif <= 14) {
        return { periode: "Mingguan", badgeClass: "mingguan", durasi: masaAktif + " Hari" };
    }
    return { periode: "Bulanan", badgeClass: "bulanan", durasi: masaAktif + " Hari" };
}

function borneoFormatRp(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

const BORNEO_SEMUA_PAKET = [];
Object.entries(BORNEO_PAKET_DATA).forEach(([operator, daftar]) => {
    daftar.forEach(([kuota, masaAktif, harga], index) => {
        const meta = borneoGetPeriodeMeta(masaAktif);
        BORNEO_SEMUA_PAKET.push({
            id: operator.toLowerCase().replace(/[^a-z0-9]/g, "") + "-" + index,
            operator: operator,
            kuota: kuota,
            harga: harga,
            periode: meta.periode,
            badgeClass: meta.badgeClass,
            durasi: meta.durasi
        });
    });
});


/* =========================================
   BORNEO CELL 2 - PAKET DATA
   7 OPERATOR | 97 PAKET | KERANJANG
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const packageGrid = document.getElementById("packageGrid");
    const operatorList = document.getElementById("operatorList");
    if (!packageGrid && !operatorList) return;

    const WA_NUMBER = "6285602810203";
    const dataPaket = BORNEO_PAKET_DATA;
    const semuaPaket = BORNEO_SEMUA_PAKET;

    const $ = id => document.getElementById(id);

    const judul = $("selectedOperatorTitle");
    const jumlahPaket = $("packageCount");
    const showAllBtn = $("showAllPackages");

    const cartButton = $("cartButton");
    const cartOverlay = $("cartOverlay");
    const cartItems = $("cartItems");

    let operatorAktif = "Telkomsel";
    let keranjang = [];

    const formatRp = angka => new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);

    function tampilkanPaket(operator) {
        operatorAktif = operator;
        const tampilSemua = operator === "ALL";

        const daftar = tampilSemua
            ? semuaPaket
            : semuaPaket.filter(item => item.operator === operator);

        if (!packageGrid) return;

        if (judul) {
            judul.textContent = tampilSemua
                ? "Semua Operator (" + semuaPaket.length + " Paket)"
                : "Paket Data " + operator;
        }
        if (jumlahPaket) {
            jumlahPaket.textContent = daftar.length + " Paket Tersedia";
        }
        if (showAllBtn) {
            showAllBtn.classList.toggle("active", tampilSemua);
            showAllBtn.setAttribute("aria-pressed", String(tampilSemua));
        }

        if (operatorList) {
            operatorList.querySelectorAll(".data-operator").forEach(tombol => {
                const aktif = !tampilSemua && tombol.dataset.operator === operator;
                tombol.classList.toggle("active", aktif);
                tombol.setAttribute("aria-pressed", String(aktif));
            });
        }

        packageGrid.innerHTML = daftar.map(item => `
            <article class="data-package-card">
                <div class="data-card-top">
                    <span class="data-card-operator">${item.operator}</span>
                    <span class="data-period-badge period-${item.badgeClass}">
                        ${item.periode}
                    </span>
                </div>

                <div class="data-card-quota">${item.kuota}</div>
                <div class="data-card-duration">Masa aktif ${item.durasi}</div>

                <div class="data-card-divider"></div>

                <div class="data-card-bottom">
                    <div>
                        <div class="data-card-price-label">Harga paket</div>
                        <div class="data-card-price">${formatRp(item.harga)}</div>
                    </div>
                </div>

                <button class="data-add-btn" type="button" data-add="${item.id}">
                    + Tambah ke Keranjang
                </button>
            </article>
        `).join("");
    }

    function hitungJumlah() {
        return keranjang.reduce((total, item) => total + item.jumlah, 0);
    }

    function hitungTotal() {
        return keranjang.reduce((total, item) => total + item.harga * item.jumlah, 0);
    }

    function perbaruiKeranjang() {
        const jumlah = hitungJumlah();
        const total = hitungTotal();

        if (cartButton) cartButton.hidden = jumlah === 0;
        if ($("cartCount")) $("cartCount").textContent = jumlah;
        if ($("floatingTotal")) $("floatingTotal").textContent = formatRp(total);
        if ($("totalPrice")) $("totalPrice").textContent = formatRp(total);

        if (!cartItems) return;

        if (keranjang.length === 0) {
            cartItems.innerHTML = `
                <div class="data-cart-empty">Keranjang masih kosong.</div>
            `;
            return;
        }

        cartItems.innerHTML = keranjang.map(item => `
            <div class="data-cart-item">
                <div>
                    <h4>${item.operator} - ${item.kuota}</h4>
                    <p>${item.periode} • ${item.durasi}</p>

                    <div class="data-qty-controls">
                        <button type="button" data-action="minus" data-id="${item.id}">−</button>
                        <span>${item.jumlah}</span>
                        <button type="button" data-action="plus" data-id="${item.id}">+</button>
                        <button type="button" class="data-remove-btn" data-action="remove" data-id="${item.id}">Hapus</button>
                    </div>
                </div>

                <div class="data-cart-line-price">
                    ${formatRp(item.harga * item.jumlah)}
                </div>
            </div>
        `).join("");
    }

    function tambahPaket(id) {
        const paket = semuaPaket.find(item => item.id === id);
        if (!paket) return;

        const sudahAda = keranjang.find(item => item.id === id);

        if (sudahAda) {
            sudahAda.jumlah++;
        } else {
            keranjang.push({...paket, jumlah: 1});
        }

        perbaruiKeranjang();

        const toast = $("toast");
        if (toast) {
            toast.textContent = paket.operator + " " + paket.kuota + " berhasil ditambahkan.";
            toast.classList.add("show");

            clearTimeout(window.borneoToastTimer);
            window.borneoToastTimer = setTimeout(() => {
                toast.classList.remove("show");
            }, 2200);
        }
    }

    function bukaKeranjang() {
        if (!cartOverlay) return;
        cartOverlay.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function tutupKeranjang() {
        if (!cartOverlay) return;
        cartOverlay.hidden = true;
        document.body.style.overflow = "";
    }

    function checkoutWhatsApp() {
        if (keranjang.length === 0) return;

        let pesan = "Halo Borneo Cell 2, saya ingin memesan paket data:\n\n";

        keranjang.forEach((item, index) => {
            pesan += `${index + 1}. ${item.operator} - ${item.kuota}\n`;
            pesan += `Masa aktif: ${item.durasi}\n`;
            pesan += `Jumlah: ${item.jumlah}\n`;
            pesan += `Harga: ${formatRp(item.harga * item.jumlah)}\n\n`;
        });

        pesan += "Total: " + formatRp(hitungTotal());
        pesan += "\nTerima kasih.";

        window.open(
            "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(pesan),
            "_blank"
        );
    }

    /* KLIK SEMUA OPERATOR */
    if (operatorList) {
        operatorList.querySelectorAll(".data-operator").forEach(tombol => {
            tombol.addEventListener("click", function () {
                tampilkanPaket(this.dataset.operator);
            });
        });
    }

    if (showAllBtn) {
        showAllBtn.addEventListener("click", function () {
            if (operatorAktif === "ALL") {
                tampilkanPaket("Telkomsel");
            } else {
                tampilkanPaket("ALL");
            }
        });
    }

    /* KLIK TAMBAH PAKET */
    if (packageGrid) {
        packageGrid.addEventListener("click", function (event) {
            const tombol = event.target.closest("[data-add]");
            if (!tombol) return;

            tambahPaket(tombol.dataset.add);
        });
    }

    /* KLIK KONTROL KERANJANG */
    if (cartItems) {
        cartItems.addEventListener("click", function (event) {
            const tombol = event.target.closest("[data-action]");
            if (!tombol) return;

            const index = keranjang.findIndex(
                item => item.id === tombol.dataset.id
            );

            if (index === -1) return;

            const aksi = tombol.dataset.action;

            if (aksi === "plus") keranjang[index].jumlah++;
            if (aksi === "minus") keranjang[index].jumlah--;
            if (aksi === "remove" || keranjang[index].jumlah <= 0) {
                keranjang.splice(index, 1);
            }

            perbaruiKeranjang();
        });
    }

    if (cartButton) cartButton.addEventListener("click", bukaKeranjang);
    if ($("closeCart")) $("closeCart").addEventListener("click", tutupKeranjang);
    if ($("checkoutButton")) $("checkoutButton").addEventListener("click", checkoutWhatsApp);

    if (cartOverlay) {
        cartOverlay.addEventListener("click", function (event) {
            if (event.target === cartOverlay) tutupKeranjang();
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") tutupKeranjang();
    });

    /* TAMPILKAN OPERATOR AWAL (DEFAULT TELKOMSEL) */
    const paramOperator = new URLSearchParams(window.location.search).get("operator");
    const operatorAwal = paramOperator && dataPaket[paramOperator] ? paramOperator : "Telkomsel";
    tampilkanPaket(operatorAwal);
    perbaruiKeranjang();

    console.log("Borneo Cell 2: " + semuaPaket.length + " paket berhasil dimuat.");
});


/* =========================================
   BORNEO CELL 2 - FORMULIR KOMPLAIN & LAYANAN (CONTACT)
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const complaintForm = document.getElementById("complaintForm");
    if (!complaintForm) return;

    const CONTACT_WA_NUMBER = "6289664901373";

    const DEFAULT_PULSA_NOMINALS = [
        1000, 2000, 3000, 5000, 10000,
        12000, 15000, 20000, 25000, 30000,
        35000, 40000, 45000, 50000, 60000,
        70000, 75000, 80000, 90000, 100000,
        150000, 200000, 250000, 300000, 500000
    ];

    const OPERATORS = [
        "Telkomsel", "Indosat", "Smartfren", "Tri", "XL", "AXIS", "by.U"
    ];

    let pulsaNominals = DEFAULT_PULSA_NOMINALS.slice();
    let activeTab = "Komplain Transaksi";
    let activeCategory = "Paket Data";
    let activeOperator = "Telkomsel";
    let activeComplaintReason = "Pulsa / Kuota Belum Masuk";
    const selectedProducts = new Map();
    let uploadedProof = null;

    const tabButtons = document.querySelectorAll(".service-tab");
    const categoryButtons = document.querySelectorAll(".catalog-cat-btn");
    const operatorButtons = document.querySelectorAll(".catalog-op-btn");
    const reasonButtons = document.querySelectorAll(".reason-pill");

    const catalogSection = document.getElementById("complaintCatalogSection");
    const transactionOnlyBlocks = document.querySelectorAll("[data-tab-only='Komplain Transaksi']");
    const catalogGrid = document.getElementById("complaintCatalogGrid");
    const catalogHint = document.getElementById("catalogCountHint");
    const selectedCountEl = document.getElementById("selectedProductCount");
    const selectedListEl = document.getElementById("selectedProductList");
    const clearSelectedBtn = document.getElementById("clearSelectedProducts");

    const nameInput = document.getElementById("complaintName");
    const customerNumberInput = document.getElementById("complaintCustomerNumber");
    const dateTimeInput = document.getElementById("complaintDateTime");
    const paymentSelect = document.getElementById("complaintPayment");
    const messageLabel = document.getElementById("complaintMessageLabel");
    const messageInput = document.getElementById("complaintMessage");
    const proofInput = document.getElementById("complaintProof");
    const proofPreview = document.getElementById("proofPreview");
    const feedback = document.getElementById("complaintFeedback");
    const tabSubtitle = document.getElementById("complaintTabSubtitle");

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function formatFileSize(bytes) {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / 1048576).toFixed(1) + " MB";
    }

    function getProductsForView() {
        if (activeCategory === "Pulsa") {
            return pulsaNominals.map(function (nominal) {
                const nominalText = borneoFormatRp(nominal);
                return {
                    key: "pulsa:" + activeOperator + ":" + nominal,
                    kategori: "Pulsa",
                    operator: activeOperator,
                    nama: "Pulsa " + activeOperator,
                    ukuran: nominalText,
                    masaAktif: "Sesuai operator",
                    hargaText: "Konfirmasi Admin",
                    hargaNumber: nominal
                };
            });
        }

        return BORNEO_SEMUA_PAKET
            .filter(function (item) {
                return item.operator === activeOperator;
            })
            .map(function (item) {
                return {
                    key: "paket:" + item.id,
                    kategori: "Paket Data",
                    operator: item.operator,
                    nama: "Paket Data " + item.operator,
                    ukuran: item.kuota,
                    masaAktif: item.durasi,
                    hargaText: borneoFormatRp(item.harga),
                    hargaNumber: item.harga
                };
            });
    }

    function renderCatalog() {
        if (!catalogGrid) return;
        const list = getProductsForView();

        if (catalogHint) {
            catalogHint.textContent = list.length + " produk " + activeCategory + " " + activeOperator;
        }

        catalogGrid.innerHTML = list.map(function (prod) {
            const isChecked = selectedProducts.has(prod.key);
            return `
                <label class="catalog-item-card${isChecked ? " is-selected" : ""}">
                    <input type="checkbox" class="catalog-item-check" value="${escapeHtml(prod.key)}"${isChecked ? " checked" : ""}>
                    <div class="catalog-item-body">
                        <div class="catalog-item-head">
                            <span class="catalog-item-name">${escapeHtml(prod.nama)}</span>
                            <span class="catalog-item-badge">${escapeHtml(prod.kategori)}</span>
                        </div>
                        <div class="catalog-item-size">${escapeHtml(prod.ukuran)}</div>
                        <div class="catalog-item-meta">
                            <span>Masa aktif: ${escapeHtml(prod.masaAktif)}</span>
                            <strong>${escapeHtml(prod.hargaText)}</strong>
                        </div>
                    </div>
                </label>
            `;
        }).join("");
    }

    function renderSelectedProducts() {
        const count = selectedProducts.size;
        if (selectedCountEl) {
            selectedCountEl.textContent = count;
        }
        if (clearSelectedBtn) {
            clearSelectedBtn.hidden = count === 0;
        }
        if (!selectedListEl) return;

        if (count === 0) {
            selectedListEl.innerHTML = '<div class="selected-empty">Belum ada produk dipilih. Centang satu atau beberapa produk di katalog di atas.</div>';
            return;
        }

        selectedListEl.innerHTML = Array.from(selectedProducts.values()).map(function (prod) {
            return `
                <div class="selected-chip">
                    <div class="selected-chip-info">
                        <strong>${escapeHtml(prod.nama)} — ${escapeHtml(prod.ukuran)}</strong>
                        <span>${escapeHtml(prod.masaAktif)} • ${escapeHtml(prod.hargaText)}</span>
                    </div>
                    <button type="button" class="selected-chip-remove" data-remove-key="${escapeHtml(prod.key)}" aria-label="Hapus ${escapeHtml(prod.nama)} ${escapeHtml(prod.ukuran)}">Hapus</button>
                </div>
            `;
        }).join("");
    }

    function updateTabUI() {
        tabButtons.forEach(function (btn) {
            const isActive = btn.dataset.tab === activeTab;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-selected", String(isActive));
        });

        const isComplaint = activeTab === "Komplain Transaksi";
        const isInquiry = activeTab === "Tanya Produk";

        if (catalogSection) {
            catalogSection.hidden = activeTab === "Saran Layanan";
        }

        transactionOnlyBlocks.forEach(function (el) {
            el.hidden = !isComplaint;
        });

        if (tabSubtitle) {
            if (isComplaint) {
                tabSubtitle.textContent = "Pilih produk bermasalah, isi data transaksi dan keluhan Anda agar tim kami segera menindaklanjuti via WhatsApp.";
            } else if (isInquiry) {
                tabSubtitle.textContent = "Pilih produk yang ingin ditanyakan dari katalog, lalu tuliskan pertanyaan Anda untuk admin Borneo Cell 2.";
            } else {
                tabSubtitle.textContent = "Bagikan masukan atau saran pelayanan untuk membantu Borneo Cell 2 melayani Anda lebih baik lagi.";
            }
        }

        if (messageLabel && messageInput) {
            if (isComplaint) {
                messageLabel.textContent = "Detail Keluhan";
                messageInput.placeholder = "Jelaskan kendala yang dialami, nomor tujuan, atau keterangan transaksi lainnya...";
            } else if (isInquiry) {
                messageLabel.textContent = "Detail Pertanyaan Produk";
                messageInput.placeholder = "Tuliskan pertanyaan Anda mengenai stok, masa aktif, promo, atau cara pembelian produk...";
            } else {
                messageLabel.textContent = "Saran Layanan";
                messageInput.placeholder = "Tuliskan saran atau masukan Anda untuk pelayanan Borneo Cell 2...";
            }
        }
    }

    function renderProofPreview() {
        if (!proofPreview) return;
        if (!uploadedProof) {
            proofPreview.hidden = true;
            proofPreview.innerHTML = "";
            return;
        }

        proofPreview.hidden = false;
        const thumbHtml = uploadedProof.isImage && uploadedProof.dataUrl
            ? '<img src="' + uploadedProof.dataUrl + '" alt="Preview bukti transaksi">'
            : '<div class="proof-file-badge">PDF</div>';

        proofPreview.innerHTML = `
            ${thumbHtml}
            <div class="proof-file-info">
                <strong>${escapeHtml(uploadedProof.name)}</strong>
                <span>${escapeHtml(uploadedProof.sizeText)} • Siap dikirim manual di chat WhatsApp</span>
            </div>
            <button type="button" class="proof-remove-btn" id="removeProofBtn">Hapus</button>
        `;

        const removeBtn = document.getElementById("removeProofBtn");
        if (removeBtn) {
            removeBtn.addEventListener("click", function () {
                uploadedProof = null;
                if (proofInput) proofInput.value = "";
                renderProofPreview();
            });
        }
    }

    function showFeedback(type, htmlContent) {
        if (!feedback) return;
        feedback.className = "complaint-feedback " + type;
        feedback.innerHTML = htmlContent;
    }

    /* Sinkronkan daftar nominal Pulsa langsung dari pulsa.html jika tersedia via HTTP */
    if (typeof window.fetch === "function" && window.location.protocol !== "file:") {
        fetch("pulsa.html")
            .then(function (res) {
                return res.ok ? res.text() : Promise.reject();
            })
            .then(function (html) {
                const doc = new DOMParser().parseFromString(html, "text/html");
                const parsedNominals = Array.from(doc.querySelectorAll('input[name="nominal"]'))
                    .map(function (el) { return Number(el.value); })
                    .filter(function (val) { return !Number.isNaN(val) && val > 0; });

                if (parsedNominals.length > 0) {
                    pulsaNominals = parsedNominals;
                    if (activeCategory === "Pulsa") {
                        renderCatalog();
                    }
                }
            })
            .catch(function () {
                /* Tetap menggunakan DEFAULT_PULSA_NOMINALS jika gagal fetch */
            });
    }

    /* Tab pilihan layanan */
    tabButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeTab = btn.dataset.tab;
            updateTabUI();
        });
    });

    /* Pilihan kategori Pulsa / Paket Data */
    categoryButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeCategory = btn.dataset.category;
            categoryButtons.forEach(function (b) {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-pressed", String(active));
            });
            renderCatalog();
        });
    });

    /* Pilihan 7 operator */
    operatorButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeOperator = btn.dataset.operator;
            operatorButtons.forEach(function (b) {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-pressed", String(active));
            });
            renderCatalog();
        });
    });

    /* Pilihan kategori keluhan berbentuk tombol */
    reasonButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeComplaintReason = btn.dataset.reason;
            reasonButtons.forEach(function (b) {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-pressed", String(active));
            });
        });
    });

    /* Checkbox multi-pilih pada katalog */
    if (catalogGrid) {
        catalogGrid.addEventListener("change", function (event) {
            const checkbox = event.target.closest(".catalog-item-check");
            if (!checkbox) return;

            const currentList = getProductsForView();
            const found = currentList.find(function (item) {
                return item.key === checkbox.value;
            });
            if (!found) return;

            if (checkbox.checked) {
                selectedProducts.set(found.key, found);
            } else {
                selectedProducts.delete(found.key);
            }

            const card = checkbox.closest(".catalog-item-card");
            if (card) card.classList.toggle("is-selected", checkbox.checked);

            renderSelectedProducts();
        });
    }

    /* Hapus item terpilih */
    if (selectedListEl) {
        selectedListEl.addEventListener("click", function (event) {
            const btn = event.target.closest("[data-remove-key]");
            if (!btn) return;

            selectedProducts.delete(btn.dataset.removeKey);
            renderSelectedProducts();
            renderCatalog();
        });
    }

    if (clearSelectedBtn) {
        clearSelectedBtn.addEventListener("click", function () {
            selectedProducts.clear();
            renderSelectedProducts();
            renderCatalog();
        });
    }

    /* Unggah bukti transaksi */
    if (proofInput) {
        proofInput.addEventListener("change", function () {
            const file = proofInput.files && proofInput.files[0];
            if (!file) {
                uploadedProof = null;
                renderProofPreview();
                return;
            }

            const isImage = /^image\//.test(file.type);
            const info = {
                name: file.name,
                sizeText: formatFileSize(file.size),
                isImage: isImage,
                dataUrl: ""
            };

            if (isImage && typeof FileReader !== "undefined") {
                const reader = new FileReader();
                reader.onload = function (e) {
                    info.dataUrl = e.target && e.target.result ? String(e.target.result) : "";
                    uploadedProof = info;
                    renderProofPreview();
                };
                reader.readAsDataURL(file);
            } else {
                uploadedProof = info;
                renderProofPreview();
            }
        });
    }

    /* Kirim pengaduan via WhatsApp */
    complaintForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = nameInput ? nameInput.value.trim() : "";
        const rawNumber = customerNumberInput ? customerNumberInput.value.trim() : "";
        const digitsOnly = rawNumber.replace(/\D/g, "");
        const waktuTransaksi = dateTimeInput ? dateTimeInput.value : "";
        const metodePembayaran = paymentSelect ? paymentSelect.value : "";
        const detail = messageInput ? messageInput.value.trim() : "";

        if (!nama) {
            showFeedback("error", "Silakan masukkan nama pelanggan terlebih dahulu.");
            if (nameInput) nameInput.focus();
            return;
        }

        if (digitsOnly.length < 8 || digitsOnly.length > 16) {
            showFeedback("error", "Masukkan nomor pelanggan / nomor HP yang valid (8–16 digit angka).");
            if (customerNumberInput) customerNumberInput.focus();
            return;
        }

        if (detail.length < 5) {
            showFeedback("error", "Silakan tuliskan detail pesan minimal 5 karakter.");
            if (messageInput) messageInput.focus();
            return;
        }

        let pesan = "Halo Borneo Cell 2, saya ingin mengirim *" + activeTab + "*.\n\n";
        pesan += "*INFORMASI PELANGGAN*\n";
        pesan += "Nama: " + nama + "\n";
        pesan += "Nomor Pelanggan / HP: " + rawNumber + "\n";

        if (selectedProducts.size > 0 && activeTab !== "Saran Layanan") {
            pesan += "\n*PRODUK DIPILIH (" + selectedProducts.size + ")*\n";
            Array.from(selectedProducts.values()).forEach(function (item, idx) {
                pesan += (idx + 1) + ". " + item.nama + " (" + item.ukuran + ") - Masa aktif: " + item.masaAktif + " | Harga: " + item.hargaText + "\n";
            });
        }

        if (activeTab === "Komplain Transaksi") {
            pesan += "\n*DETAIL TRANSAKSI & KELUHAN*\n";
            pesan += "Kategori Keluhan: " + activeComplaintReason + "\n";
            if (waktuTransaksi) {
                pesan += "Tanggal & Waktu Transaksi: " + waktuTransaksi.replace("T", " ") + "\n";
            }
            if (metodePembayaran) {
                pesan += "Metode Pembayaran: " + metodePembayaran + "\n";
            }
            if (uploadedProof) {
                pesan += "Bukti Transaksi: " + uploadedProof.name + " (" + uploadedProof.sizeText + ") - akan saya kirimkan di chat ini\n";
            }
        }

        pesan += "\n*PESAN / KETERANGAN*\n" + detail + "\n\n";
        pesan += "Terima kasih.";

        const waUrl = "https://wa.me/" + CONTACT_WA_NUMBER + "?text=" + encodeURIComponent(pesan);

        showFeedback(
            "success",
            'Pesan siap dikirim ke WhatsApp admin. <a href="' + waUrl + '" target="_blank" rel="noopener">Klik di sini jika WhatsApp tidak terbuka otomatis →</a>'
        );

        window.open(waUrl, "_blank", "noopener");
    });

    /* Render awal */
    updateTabUI();
    renderCatalog();
    renderSelectedProducts();
});
