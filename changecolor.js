const nut_bam = document.getElementById('check');
const body_elemet = document.body;
nut_bam.addEventListener('click', function() {
    // let du_lieu_nhap = lay_mau.value;
    const lay_mau = document.getElementById('input_nhap');
    const mau_da_nhap = lay_mau.value;
    const body_elemet = document.body;
    body_elemet.style.background = mau_da_nhap;

});