const StockTable = {
    template: '#tpl-stock-table',
    components: {
        'status-badge': StatusBadge
    },
    data() {
        return {
            upbjjList: this.$root.sharedState.upbjjList,
            kategoriList: this.$root.sharedState.kategoriList,
            stokBuku: this.$root.sharedState.stok,
            
            hoveredKode: null,
            filterDaerah: '',
            filterKategori: '',
            sortBy: 'judul',
            hanyaPerluReorder: false,
            
            isEditMode: false,
            editIndex: -1,
            errorForm: '',
            newBuku: { kode: '', judul: '', upbjj: '', kategori: '', lokasiRak: '', harga: 0, qty: 0, safety: 0 }
        };
    },
    watch: {
        filterDaerah(newVal) {
            if (!newVal) {
                this.filterKategori = '';
            }
        }
    },
    computed: {
        filteredBuku() {
            let records = [...this.stokBuku];

            if (this.filterDaerah) {
                records = records.filter(b => b.upbjj === this.filterDaerah);
            }
            if (this.filterDaerah && this.filterKategori) {
                records = records.filter(b => b.kategori === this.filterKategori);
            }
            if (this.hanyaPerluReorder) {
                records = records.filter(b => b.qty <= b.safety || b.qty === 0);
            }

            records.sort((x, y) => {
                if (this.sortBy === 'judul') {
                    return x.judul.localeCompare(y.judul);
                }
                return x[this.sortBy] - y[this.sortBy];
            });

            return records;
        }
    },
    methods: {
        formatRupiah(val) {
            return 'Rp ' + Number(val).toLocaleString('id-ID');
        },
        simpanData() {
            this.errorForm = '';
            const b = this.newBuku;
            if (!b.kode || !b.judul || !b.upbjj || !b.kategori || !b.lokasiRak) {
                this.errorForm = 'Mohon lengkapi data isian formulir kode, judul, UPBJJ, kategori & rak!';
                return;
            }

            if (this.isEditMode) {
                const targetIdx = this.stokBuku.findIndex(item => item.kode === b.kode);
                if (targetIdx !== -1) {
                    this.stokBuku[targetIdx] = { ...b };
                }
                this.isEditMode = false;
            } else {
                if (this.stokBuku.some(item => item.kode.toUpperCase() === b.kode.toUpperCase())) {
                    this.errorForm = 'Kode Mata Kuliah tersebut sudah terdaftar di gudang!';
                    return;
                }
                this.stokBuku.push({
                    ...b,
                    catatanHTML: '<em>Buku modul cetakan baru siap edar</em>'
                });
            }
            this.resetForm();
        },
        pemicuEdit(buku) {
            this.isEditMode = true;
            this.newBuku = { ...buku };
        },
        pemicuHapus(kode) {
            this.$root.$refs.dialogModal.bukaDialog(kode, () => {
                const idx = this.stokBuku.findIndex(item => item.kode === kode);
                if (idx !== -1) {
                    this.stokBuku.splice(idx, 1);
                }
            });
        },
        resetForm() {
            this.isEditMode = false;
            this.errorForm = '';
            this.newBuku = { kode: '', judul: '', upbjj: '', kategori: '', lokasiRak: '', harga: 0, qty: 0, safety: 0 };
        },
        resetFilter() {
            this.filterDaerah = '';
            this.filterKategori = '';
            this.sortBy = 'judul';
            this.hanyaPerluReorder = false;
        }
    }
};