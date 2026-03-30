const ButtonDelete = document.querySelectorAll('.button-detele-data');
const PopUpDelete = document.getElementById('popUpDelete');

let selectedId = null;

ButtonDelete.forEach(btn => {
    btn.addEventListener('click', function() {
        selectedId = this.getAttribute('data-id');
        PopUpDelete.classList.remove('hidden');
        PopUpDelete.classList.add('block');
    });
});
// Klik area luar (overlay) => sembunyikan pop-up juga
PopUpDelete.addEventListener('click', (e) => {
    if (e.target === PopUpDelete) {
        PopUpDelete.classList.add('hidden');
        PopUpDelete.classList.remove('block');
    }
});