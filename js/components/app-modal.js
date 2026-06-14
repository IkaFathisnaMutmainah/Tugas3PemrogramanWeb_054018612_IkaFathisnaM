const AppModal = {
    template: '#tpl-app-modal',
    data() {
        return {
            isOpen: false,
            targetKode: '',
            onConfirmCallback: null
        };
    },
    methods: {
        bukaDialog(kode, callback) {
            this.targetKode = kode;
            this.onConfirmCallback = callback;
            this.isOpen = true;
        },
        closeModal() {
            this.isOpen = false;
            this.targetKode = '';
            this.onConfirmCallback = null;
        },
        confirmAction() {
            if (this.onConfirmCallback) {
                this.onConfirmCallback();
            }
            this.closeModal();
        }
    }
};