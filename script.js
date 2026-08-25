function filterData() {
    const sesiVal = document.getElementById('filterSesi').value;
    const statusVal = document.getElementById('filterStatus').value;
    const searchVal = document.getElementById('searchInput').value.toLowerCase();
    
    const rows = document.querySelectorAll('#jadwalTable tbody tr');

    rows.forEach(row => {
        const rowSesi = row.getAttribute('data-sesi');
        const rowStatus = row.getAttribute('data-status');
        const rowText = row.innerText.toLowerCase();

        const matchSesi = (sesiVal === 'semua' || rowSesi === sesiVal);
        const matchStatus = (statusVal === 'semua' || rowStatus === statusVal);
        const matchSearch = rowText.includes(searchVal);

        if (matchSesi && matchStatus && matchSearch) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}