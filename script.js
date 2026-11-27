console.log("Test Script");
alert("Hai, selamat bersimulasi!");

//UNTUK HARGA JENIS BBM

//mengambil isi dari option select
const selectJenisBBM = document.getElementById('jenisBBM');

//mengambil span dari id
const hargaSpan = document.getElementById('harga-jenisBBM');

//diletak di luar agar dapat di hoisting oleh function yang lain
let hargaBBM = 0;

//mengambil tindakan spesifik dari 'jenis bbm' melalui variabel 'selectJenisBBM'. Pada addEventListener "change" untuk optionselect
selectJenisBBM.addEventListener('change', function() {

 //mengambil elemen option yang dipilih oleh user
    const selectedOption = this.options[this.selectedIndex];

 //mengambil secara spesifik atribut dari selected option
    hargaBBM = selectedOption.getAttribute('data-price');

 //memastikan output dalam number dan menjadikannya sesuai standar negara yang diinput (mis. Rupiah Indonesia)    
    hargaSpan.textContent = 'Rp ' + Number(hargaBBM).toLocaleString('id-ID');
});



//UNTUK JUMLAH LITER

//mengambil nilai dari input
const nominal = document.getElementById('nominal');

//mengambil span dari id
const jumlahLiterSpan = document.getElementById('jumlahLiter');

nominal.addEventListener('input', function() {

    //mengambil nilai yang diinput dari input html, dan merubahnya dari string menjadi number
    const totalPengisian = Number(nominal.value);

    if (hargaBBM === 0 && totalPengisian !== "") {

        nominal.value = "";
        
        alert("Harap pilih Jenis BBM dahulu");
        
        return;};

    const jumlahLiter = totalPengisian / Number(hargaBBM);

    //menjadikan digit desimal dalam hasil tidak lebih dari 2
    const literFix = jumlahLiter.toFixed(2);

    jumlahLiterSpan.textContent = literFix.toLocaleString('id-ID');
});