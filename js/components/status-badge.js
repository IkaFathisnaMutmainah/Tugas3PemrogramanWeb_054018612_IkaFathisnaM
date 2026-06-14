const StatusBadge = {
    template: '#tpl-status-badge',
    props: {
        qty: { type: Number, required: true },
        safety: { type: Number, required: true }
    },
    computed: {
        badgeClass() {
            if (this.qty === 0) return 'merah';
            if (this.qty < this.safety) return 'orange';
            return 'hijau';
        },
        badgeText() {
            if (this.qty === 0) return '🔴 Kosong';
            if (this.qty < this.safety) return '🟠 Menipis';
            return '🟢 Aman';
        }
    }
};