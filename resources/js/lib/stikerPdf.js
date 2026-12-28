import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import QRCode from "react-qr-code";
import { jsPDF } from "jspdf";

// ===== Ukuran (semua dalam mm) =====

// Halaman PDF: berdiri 138 x 200 mm. Isinya diputar 90 derajat,
// sama dengan "uji cetak B" yang hasil cetaknya sudah benar.
const HALAMAN_LEBAR = 138;
const HALAMAN_TINGGI = 200;

// Lembar label dalam posisi memanjang (landscape): 3 kolom x 4 baris
const KIRI = 3.5; // tepi kertas ke label pertama (kiri)
const ATAS = 4.0; // tepi kertas ke label pertama (atas)
const LABEL_LEBAR = 63;
const LABEL_TINGGI = 31;
const JARAK = 2;
export const PER_LEMBAR = 12;

// Kalibrasi: nilai positif menggeser cetakan ke kanan / ke bawah (dalam posisi memanjang)
const GESER_X = 0;
const GESER_Y = 0;

// Isi stiker: 5,9 x 2,7 cm di tengah label
const ISI_LEBAR = 59;
const ISI_TINGGI = 27;
const ISI_PADDING = 2; // jarak kiri dan kanan di dalam isi
const LOGO_TINGGI = 17;
const QR_UKURAN = 21;
const FONT_KODE_PT = 9;

// Ketajaman gambar: 400 titik per inci cukup tajam untuk QR dan teks kecil
const DPI = 400;
const PX_PER_MM = DPI / 25.4;

function muatGambar(src) {
    return new Promise((resolve, reject) => {
        const gambar = new Image();
        gambar.onload = () => resolve(gambar);
        gambar.onerror = () =>
            reject(new Error(`Gambar tidak bisa dimuat: ${src.slice(0, 60)}`));
        gambar.src = src;
    });
}

// QR dibuat dengan komponen yang sama seperti di halaman scan, lalu dijadikan gambar
async function buatGambarQr(kode) {
    const url = `${window.location.origin}/scan/${kode}`;
    let svg = renderToStaticMarkup(
        createElement(QRCode, { value: url, size: 512 }),
    );

    if (!svg.includes("xmlns=")) {
        svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    }

    return muatGambar(
        "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    );
}

// Menggambar satu stiker. Semua posisi dalam mm, diubah ke piksel di sini.
function gambarStiker(ctx, xLabel, yLabel, kode, logo, qr) {
    const px = (mm) => mm * PX_PER_MM;

    // kotak isi berada di tengah label
    const isiX = xLabel + (LABEL_LEBAR - ISI_LEBAR) / 2;
    const isiY = yLabel + (LABEL_TINGGI - ISI_TINGGI) / 2;

    // logo di kiri, tingginya tetap, lebarnya mengikuti bentuk aslinya
    const logoLebar = LOGO_TINGGI * (logo.naturalWidth / logo.naturalHeight);
    const logoX = isiX + ISI_PADDING;
    const logoY = isiY + (ISI_TINGGI - LOGO_TINGGI) / 2;
    ctx.drawImage(logo, px(logoX), px(logoY), px(logoLebar), px(LOGO_TINGGI));

    // QR di kanan
    const qrX = isiX + ISI_LEBAR - ISI_PADDING - QR_UKURAN;
    const qrY = isiY + (ISI_TINGGI - QR_UKURAN) / 2;
    ctx.drawImage(qr, px(qrX), px(qrY), px(QR_UKURAN), px(QR_UKURAN));

    // kode di tengah, di antara logo dan QR; dikecilkan kalau tidak muat
    const ruangAwal = logoX + logoLebar;
    const ruangLebar = qrX - ruangAwal - 2;
    let ukuranPt = FONT_KODE_PT;

    ctx.fillStyle = "#000000";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (;;) {
        ctx.font = `${px((ukuranPt * 25.4) / 72)}px "Times New Roman", Times, serif`;
        if (ctx.measureText(kode).width <= px(ruangLebar) || ukuranPt <= 6)
            break;
        ukuranPt -= 0.5;
    }

    ctx.fillText(
        kode,
        px(ruangAwal + 1 + ruangLebar / 2),
        px(isiY + ISI_TINGGI / 2),
    );
}

// Memberi jeda supaya halaman tidak "membeku" saat membuat banyak lembar
const jeda = () => new Promise((resolve) => setTimeout(resolve, 0));

// assets = daftar barang, mulai = nomor label pertama yang dipakai (1 sampai 12)
// Hasilnya objek jsPDF; panggil .save("nama.pdf") untuk mengunduhnya.
export async function buatPdfStiker(assets, mulai = 1, saatProgres = () => {}) {
    // label yang dilewati di awal dibiarkan kosong (null)
    const slots = [...Array(mulai - 1).fill(null), ...assets];
    const jumlahLembar = Math.ceil(slots.length / PER_LEMBAR);

    const logo = await muatGambar("/images/logo-aej.png");

    const kanvas = document.createElement("canvas");
    kanvas.width = Math.round(HALAMAN_LEBAR * PX_PER_MM);
    kanvas.height = Math.round(HALAMAN_TINGGI * PX_PER_MM);
    const ctx = kanvas.getContext("2d");

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [HALAMAN_LEBAR, HALAMAN_TINGGI],
    });

    for (let lembar = 0; lembar < jumlahLembar; lembar++) {
        if (lembar > 0)
            pdf.addPage([HALAMAN_LEBAR, HALAMAN_TINGGI], "portrait");

        // kertas putih
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, kanvas.width, kanvas.height);

        // Putar 90 derajat: bagian atas lembar (posisi memanjang) menjadi sisi kiri halaman.
        // Setelah ini, koordinat (x, y) berarti x ke kanan dan y ke bawah pada lembar memanjang.
        ctx.setTransform(0, -1, 1, 0, 0, kanvas.height);

        const isiLembar = slots.slice(
            lembar * PER_LEMBAR,
            (lembar + 1) * PER_LEMBAR,
        );

        for (let i = 0; i < isiLembar.length; i++) {
            const asset = isiLembar[i];
            if (!asset) continue;

            const kolom = i % 3;
            const baris = Math.floor(i / 3);
            const x = KIRI + GESER_X + kolom * (LABEL_LEBAR + JARAK);
            const y = ATAS + GESER_Y + baris * (LABEL_TINGGI + JARAK);

            const qr = await buatGambarQr(asset.kode_aset);
            gambarStiker(ctx, x, y, asset.kode_aset, logo, qr);
        }

        pdf.addImage(
            kanvas.toDataURL("image/jpeg", 0.95),
            "JPEG",
            0,
            0,
            HALAMAN_LEBAR,
            HALAMAN_TINGGI,
            undefined,
            "NONE",
        );

        saatProgres(lembar + 1, jumlahLembar);
        await jeda();
    }

    return pdf;
}
