// 1. MENGAMBIL DATA DARI PENYIMPANAN BROWSER (localStorage)
// Jika ada data lama, kita ambil. Jika belum ada (masih kosong), kita siapkan array kosong [].
let dataAnggota = JSON.parse(localStorage.getItem("dataKomunitas")) || [];

// 2. FUNGSI UNTUK MENAMPILKAN TABEL (Hanya jalan di index.html)
let tabel = document.getElementById("tabelAnggota");

function tampilkanTabel() {
    // Pastikan tabel ada di halaman ini
    if (tabel) {
        tabel.innerHTML = ""; // Bersihkan tabel sebelum diisi ulang agar datanya tidak ganda
        
        // Ulangi / Looping semua data yang ada di array
        for (let i = 0; i < dataAnggota.length; i++) {
            tabel.innerHTML += `
                <tr>
                    <td>${dataAnggota[i].nama}</td>
                    <td>${dataAnggota[i].email}</td>
                    <td>${dataAnggota[i].minat}</td>
                    <td>
                        <button onclick="hapusData(${i})" style="background-color: #dc3545; padding: 6px 12px; font-size: 14px;">Hapus</button>
                    </td>
                </tr>
            `;
        }
    }
}

// Panggil fungsi ini agar tabel langsung terisi saat website pertama kali dibuka
tampilkanTabel();

// 3. FUNGSI UNTUK MENGHAPUS DATA
function hapusData(nomorUrut) {
    // Munculkan pop-up konfirmasi
    let yakin = confirm("Apakah kamu yakin ingin menghapus anggota ini?");
    
    if (yakin) {
        // Hapus 1 data dari array berdasarkan nomor urutnya
        dataAnggota.splice(nomorUrut, 1);
        
        // Simpan ulang array yang baru ke dalam penyimpanan browser (localStorage)
        localStorage.setItem("dataKomunitas", JSON.stringify(dataAnggota));
        
        // Perbarui tampilan tabel
        tampilkanTabel();
    }
}

// 4. FUNGSI UNTUK MENAMBAH DATA DARI FORM (Hanya jalan di form.html)
let formDaftar = document.getElementById("formDaftar");

if (formDaftar) {
    formDaftar.onsubmit = function(event) {
        event.preventDefault(); // Jangan refresh halaman

        // Ambil teks dari form
        let nama = document.getElementById("inputNama").value;
        let email = document.getElementById("inputEmail").value;
        let minat = document.getElementById("inputMinat").value;

        // Tambahkan ke dalam array
        dataAnggota.push({ nama: nama, email: email, minat: minat });

        // SIMPAN KE DALAM BROWSER agar data permanen
        // JSON.stringify mengubah array menjadi teks yang bisa disimpan browser
        localStorage.setItem("dataKomunitas", JSON.stringify(dataAnggota));

        // Munculkan notifikasi sukses
        alert("Data Berhasil Disimpan!\nNama: " + nama);

        // Tampilkan konfirmasi teks di bawah form
        let hasilInput = document.getElementById("hasilInput");
        hasilInput.style.display = "block";
        hasilInput.innerHTML = `
            <h3 style="margin-top:0">Data Terakhir yang Disimpan:</h3>
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Minat:</strong> ${minat}</p>
        `;

        // Bersihkan form
        formDaftar.reset();
    };
}