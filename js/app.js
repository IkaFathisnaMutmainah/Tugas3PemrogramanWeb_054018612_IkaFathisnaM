const databaseDummySitta = {
    "upbjjList": ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    "kategoriList": ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    "pengirimanList": [
        { "kode": "REG", "nama": "Reguler (3-5 hari)" },
        { "kode": "EXP", "nama": "Ekspres (1-2 hari)" }
    ],
    "paket": [
        { "kode": "PAKET-UT-001", "nama": "PAKET IPS Dasar", "isi": ["EKMA4116", "EKMA4115"], "harga": 120000 },
        { "kode": "PAKET-UT-002", "nama": "PAKET IPA Dasar", "isi": ["BIOL4201", "FISIP4001"], "harga": 140000 }
    ],
    "stok": [
        { "kode": "EKMA4116", "judul": "Pengantar Manajemen", "kategori": "MK Wajib", "upbjj": "Jakarta", "lokasiRak": "R1-A3", "harga": 65000, "qty": 45, "safety": 10, "catatanHTML": "Stok tersedia" },
        { "kode": "FISIP4001", "judul": "Dasar-Dasar Sosiologi", "kategori": "MK Pilihan", "upbjj": "Makassar", "lokasiRak": "R2-C1", "harga": 55000, "qty": 2, "safety": 8, "catatanHTML": "Stok menipis" },
        { "kode": "EKMA4115", "judul": "Pengantar Akuntansi", "kategori": "MK Wajib", "upbjj": "Jakarta", "lokasiRak": "R1-A4", "harga": 60000, "qty": 15, "safety": 7, "catatanHTML": "Stok tersedia" },
        { "kode": "BIOL4201", "judul": "Biologi Umum (Praktikum)", "kategori": "Praktikum", "upbjj": "Surabaya", "lokasiRak": "R3-B2", "harga": 80000, "qty": 12, "safety": 10, "catatanHTML": "Stok tersedia" }
    ],
    "tracking": [
        {
            "DO2025-0001": {
                "nim": "054018612",
                "nama": "Ika Fathisna Mutmainah",
                "status": "Dalam Perjalanan",
                "ekspedisi": "Reguler (3-5 hari)",
                "tanggalKirim": "2026-06-01",
                "paket": "PAKET-UT-001",
                "total": 120000,
                "perjalanan": [
                    { "waktu": "2026-06-01 10:12:20", "keterangan": "Penerimaan di Loket Gudang Pusat UT" }
                ]
            }
        },
        {
            "DO2025-0002": {
                "nim": "123456789",
                "nama": "Rina Wulandari",
                "status": "Dalam Perjalanan",
                "ekspedisi": "Ekspres (1-2 hari)",
                "tanggalKirim": "2025-08-25",
                "paket": "PAKET-UT-002",
                "total": 140000,
                "perjalanan": [
                    { "waktu": "2026-06-01 10:12:20", "keterangan": "Penerimaan di Loket Gudang Pusat UT" }
                ]
            }
        }
    ]
};

const app = Vue.createApp({
    data() {
        return {
            currentTab: 'beranda',
            sharedState: databaseDummySitta
        };
    },
    computed: {
        salamOtomatis() {
            const jam = new Date().getHours();
            if (jam >= 5 && jam < 11) return "Selamat Pagi";
            if (jam >= 11 && jam < 15) return "Selamat Siang";
            if (jam >= 15 && jam < 18) return "Selamat Sore";
            return "Selamat Malam";
        }
    }
});

// Kebab-Case Vue Components
app.component('status-badge', StatusBadge);
app.component('app-modal', AppModal);
app.component('ba-stock-table', StockTable);
app.component('do-tracking', DoTracking);

app.mount('#app');