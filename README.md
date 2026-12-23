# KERJAIN · Pasar kerja Indonesia

[**Buka dashboard**](https://kerjain-rrasa.vercel.app/) · [**Notebook Kaggle**](https://www.kaggle.com/code/rasyasamrid/kerjain-can-we-estimate-salaries-from-77-ads) · [Kode analisis](kerjain.ipynb)

![Ringkasan KERJAIN](preview.png)

Buka site/index.html di browser modern atau jalankan python -m http.server 8000 --directory site. Versi satu berkas KERJAIN.html dapat dibuat dengan python pack.py. Tidak perlu koneksi internet untuk memakai dashboard.

## Pertanyaan yang bisa diuji

- Klik Excel di Skill teratas. Daftar berisi 216 iklan. Unduh CSV untuk audit baris.
- Buka daftar wilayah pada peta, lalu pilih Jawa Timur. Peta menunjukkan konteks nasional, sedangkan kartu dan daftar mengikuti provinsi yang dipilih.
- Pilih bidang dan level. Grafik mini memakai urutan alfabet bidang, dari Analisis lainnya hingga System Analyst. Grafik ini membandingkan bidang, bukan perubahan dari waktu ke waktu.
- Di Analisis CV, pilih target, masukkan PDF yang mengandung teks atau TXT, atau tempel teks. Koreksi deteksi otomatis melalui pilihan skill. CV hasil pemindaian memerlukan OCR terpisah. CV diproses secara lokal dan tidak disimpan aplikasi. Hanya pengenal lowongan favorit tersimpan di browser.
- Simulasi gaji memakai profil terpisah. Peta skill menghitung kemunculan berpasangan di seluruh arsip.

## Sumber dan cakupan

[Indonesian Data & Analytics Jobs in JobStreet](https://www.kaggle.com/datasets/raflirizkya/indonesian-data-and-analytics-jobs-in-jobstreet), raflirizkya, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Pengolahan mencakup normalisasi spasi, pengelompokan judul ke tujuh bidang dengan aturan kata kunci, pemilihan kolom, agregasi, dan pelatihan model. Uraian lengkap tidak disertakan. Satu iklan dapat mencantumkan banyak skill. Hanya 343 dari 555 iklan menyebut tools spesifik. Data 25 Agustus hingga 24 September 2025 adalah sampel historis, bukan daftar posisi aktif. Sebanyak 544 iklan memiliki informasi provinsi. Titik adalah perkiraan letak provinsi, bukan alamat kantor.

[Batas wilayah](https://github.com/superpikar/indonesia-geojson) disederhanakan menjadi path SVG dengan Shapely. Peta dasar menggunakan pembagian lama 34 provinsi. Nama wilayah disesuaikan untuk Yogyakarta dan Bangka Belitung. Font Inter berlisensi OFL. PDF.js 4.10.38 berlisensi Apache 2.0, dikemas sebagai skrip lokal agar dapat berjalan tanpa server. Lihat lisensi di site.

## Model dan rekomendasi

CatBoost memprediksi nilai gaji dalam juta rupiah. Hanya 77 baris memiliki gaji. Fitur meliputi bidang, level, provinsi dan jumlah tools. Simulasi memakai median jumlah tools untuk bidang yang dipilih, dibulatkan ke bawah. Lima lipatan GroupKFold memisahkan perusahaan. MAE Rp3,56 juta dibandingkan baseline median Rp3,61 juta. Peningkatan kecil, data sedikit, dan iklan tanpa informasi gaji mungkin berbeda sistematis. Gunakan hasil untuk eksplorasi.

Analisis CV memakai kamus dan alias. Skor menjumlahkan frekuensi iklan dari skill yang cocok, dibagi jumlah frekuensi semua skill sasaran. Sasaran adalah hingga delapan skill yang paling sering disebut dalam bidang atau skill dari iklan tertentu. Rekomendasi latihan memprioritaskan skill yang belum ditemukan berdasarkan frekuensi. Skor tidak menilai kompetensi, pengalaman, atau peluang diterima.

## Reproduksi

Gunakan Python 3.13. Jalankan dari folder proyek.

```sh
python -m pip install pandas numpy requests shapely scikit-learn catboost==1.2.10
python getdata.py
python prepare.py
python map.py
python pack.py
```

File site/jobs.js dan site/map.js sudah tersedia. Sumber eksternal dapat berubah. Jalankan python pack.py sebelum pengujian. Untuk uji antarmuka, pasang playwright-core, gunakan Microsoft Edge, lalu jalankan node tests.cjs. Variabel lingkungan SAMPLE opsional berupa lokasi PDF teks contoh berisi kata Python.

