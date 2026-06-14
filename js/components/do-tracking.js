const DoTracking = {
    template: '#tpl-do-tracking',
    data() {
        return {
            daftarPaket: this.$root.sharedState.paket,
            pengirimanList: this.$root.sharedState.pengirimanList,
            trackingRaw: this.$root.sharedState.tracking,
            
            searchQuery: '',
            searchResult: null,
            searchActive: false,
            
            errorTracking: '',
            formDO: { nim: '', nama: '', ekspedisi: '', paketDipilih: '', tanggalKirim: '', totalHarga: 0 }
        };
    },

    watch: {
        searchQuery(newVal) {
            if (!newVal.trim()) {
                this.clearPencarian();
            }
        },
        'formDO.paketDipilih'(newPaket) {
            if (newPaket) {
                this.formDO.totalHarga = newPaket.harga;
            } else {
                this.formDO.totalHarga = 0;
            }
        }
    },
    computed: {
        nomorDoOtomatis() {
            const tahun = new Date().getFullYear();
            const urutan = String(this.riwayatDO.length + 1).padStart(4, '0');
            return `DO${tahun}-${urutan}`;
        },
        riwayatDO() {
            const list = [];
            this.trackingRaw.forEach(obj => {
                const keyDO = Object.keys(obj)[0];
                const val = obj[keyDO];
                
                const findPkt = this.daftarPaket.find(p => p.kode === val.paket);
                list.push({
                    noDO: keyDO,
                    nim: val.nim,
                    nama: val.nama,
                    ekspedisi: val.ekspedisi,
                    kodePaket: val.paket,
                    namaPaket: findPkt ? findPkt.name || findPkt.nama : 'Paket UT Custom',
                    tanggalKirim: val.tanggalKirim,
                    totalHarga: val.total
                });
            });
            return list;
        }
    },
    methods: {
        formatRupiah(val) {
            return 'Rp ' + Number(val).toLocaleString('id-ID');
        },
        eksekusiCari() {
            this.searchActive = true;
            const target = this.searchQuery.trim().toLowerCase();
            if (!target) return;

            let found = null;
            for (let item of this.trackingRaw) {
                const currentKey = Object.keys(item)[0];
                const currentData = item[currentKey];
                
                if (currentKey.toLowerCase() === target || currentData.nim === target) {
                    found = { id: currentKey, data: currentData };
                    break;
                }
            }
            this.searchResult = found;
        },
        clearPencarian() {
            this.searchQuery = '';
            this.searchResult = null;
            this.searchActive = false;
        },
        simpanDO() {
            this.errorTracking = '';
            const f = this.formDO;
            if (!f.nim || !f.nama || !f.ekspedisi || !f.paketDipilih || !f.tanggalKirim) {
                this.errorTracking = 'Harap isi seluruh field formulir DO mahasiswa dengan lengkap!';
                return;
            }
            if (f.nim.length < 9) {
                this.errorTracking = 'Format NIM Mahasiswa tidak valid (minimal harus 9 digit)!';
                return;
            }

            const noBaru = this.nomorDoOtomatis;
            const payload = {};
            payload[noBaru] = {
                nim: f.nim,
                nama: f.nama,
                status: "Diproses di Gudang UT",
                ekspedisi: f.ekspedisi,
                tanggalKirim: f.tanggalKirim,
                paket: f.paketDipilih.kode,
                total: f.paketDipilih.harga,
                perjalanan: [
                    {
                        waktu: new Date().toISOString().replace('T', ' ').substring(0, 19),
                        keterangan: "Manifes DO Berhasil Diterbitkan Oleh Sistem SITTA Utama."
                    }
                ]
            };

            this.trackingRaw.push(payload);
            alert(`Sukses! Manifest pengiriman baru ${noBaru} untuk mahasiswa berhasil disimpan.`);
            
            this.formDO = { nim: '', nama: '', ekspedisi: '', paketDipilih: '', tanggalKirim: '', totalHarga: 0 };
        }
    }
};