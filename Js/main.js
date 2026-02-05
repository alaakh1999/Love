function showYes() {
    document.getElementById('yesImg').classList.remove('d-none');
    document.getElementById('noImg').classList.add('d-none');
    // document.getElementById('backBtn').classList.remove('d-none')
};

function showNo() {
    document.getElementById('noImg').classList.remove('d-none');
    document.getElementById('yesImg').classList.add('d-none');
    document.getElementById('backBtn').classList.remove('d-none')
};