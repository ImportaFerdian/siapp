const PRODUCTS = [
  {
    "id": 1,
    "name": "Importa Kursi Kerja Ergonomis ErgoMax",
    "category": "Ruang Kerja",
    "price": 1299000,
    "originalPrice": 1899000,
    "discountPercent": 32,
    "variant": "3 Warna",
    "image": "images/remote/photo-1555041469-a586c61ea9bc-w300.jpg"
  },
  {
    "id": 2,
    "name": "IMP Meja Kerja Minimalis Kayu Jati 120cm",
    "category": "Ruang Kerja",
    "price": 1450000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1567016432779-094069958ea5-w300.jpg"
  },
  {
    "id": 3,
    "name": "Importa Lemari Arsip Metal 2 Pintu",
    "category": "Ruang Kerja",
    "price": 2199000,
    "originalPrice": 2799000,
    "discountPercent": 21,
    "variant": null,
    "image": "images/remote/photo-1567538096630-e0c55bd6374c-w300.jpg"
  },
  {
    "id": 4,
    "name": "IMP Rak Buku Susun 5 Tingkat",
    "category": "Ruang Kerja",
    "price": 649000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": "2 Warna",
    "image": "images/remote/photo-1493663284031-b7e3aefcae8e-w300.jpg"
  },
  {
    "id": 5,
    "name": "Importa Kursi Direktur Kulit Sintetis",
    "category": "Ruang Kerja",
    "price": 2599000,
    "originalPrice": 3499000,
    "discountPercent": 26,
    "variant": null,
    "image": "images/remote/photo-1497215728101-856f4ea42174-w300.jpg"
  },
  {
    "id": 6,
    "name": "IMP Meja Komputer L-Shape",
    "category": "Ruang Kerja",
    "price": 1899000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1497366216548-37526070297c-w300.jpg"
  },
  {
    "id": 7,
    "name": "Importa Laci Kabinet Dorong 3 Susun",
    "category": "Ruang Kerja",
    "price": 899000,
    "originalPrice": 1099000,
    "discountPercent": 18,
    "variant": null,
    "image": "images/remote/photo-1505693416388-ac5ce068fe85-w300.jpg"
  },
  {
    "id": 8,
    "name": "Importa Meja Belajar Anak Adjustable",
    "category": "Ruang Belajar",
    "price": 1199000,
    "originalPrice": 1599000,
    "discountPercent": 25,
    "variant": "3 Tipe",
    "image": "images/remote/photo-1513694203232-719a280e022f-w300.jpg"
  },
  {
    "id": 9,
    "name": "IMP Kursi Belajar Ergonomis Kids",
    "category": "Ruang Belajar",
    "price": 749000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": "4 Warna",
    "image": "images/remote/photo-1519710164239-da123dc03ef4-w300.jpg"
  },
  {
    "id": 10,
    "name": "Importa Rak Buku Dinding Minimalis",
    "category": "Ruang Belajar",
    "price": 399000,
    "originalPrice": 549000,
    "discountPercent": 27,
    "variant": null,
    "image": "images/remote/photo-1586023492125-27b2c045efd7-w300.jpg"
  },
  {
    "id": 11,
    "name": "IMP Meja Lipat Belajar Portable",
    "category": "Ruang Belajar",
    "price": 349000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1522199755839-a2bacb67c546-w300.jpg"
  },
  {
    "id": 12,
    "name": "Importa Lampu Belajar LED Touch",
    "category": "Ruang Belajar",
    "price": 189000,
    "originalPrice": 249000,
    "discountPercent": 24,
    "variant": null,
    "image": "images/remote/photo-1567016376408-0226e4d0c1ea-w300.jpg"
  },
  {
    "id": 13,
    "name": "IMP Papan Tulis Whiteboard Magnetic",
    "category": "Ruang Belajar",
    "price": 299000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": "2 Ukuran",
    "image": "images/remote/photo-1522771739844-6a9f6d5f14af-w300.jpg"
  },
  {
    "id": 14,
    "name": "Importa Organizer Meja Belajar",
    "category": "Ruang Belajar",
    "price": 129000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1533090161767-e6ffed986c88-w300.jpg"
  },
  {
    "id": 15,
    "name": "Importa Kursi Tunggu Ruang Tamu Kantor 3 Seat",
    "category": "Komersial",
    "price": 2299000,
    "originalPrice": 2899000,
    "discountPercent": 21,
    "variant": null,
    "image": "images/remote/photo-1555041469-a586c61ea9bc-w300.jpg"
  },
  {
    "id": 16,
    "name": "IMP Meja Resepsionis Modern",
    "category": "Komersial",
    "price": 3499000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1497366216548-37526070297c-w300.jpg"
  },
  {
    "id": 17,
    "name": "Importa Partisi Kantor Kaca Tempered",
    "category": "Komersial",
    "price": 1799000,
    "originalPrice": 2199000,
    "discountPercent": 18,
    "variant": null,
    "image": "images/remote/photo-1513694203232-719a280e022f-w300.jpg"
  },
  {
    "id": 18,
    "name": "IMP Loker Karyawan 12 Pintu",
    "category": "Komersial",
    "price": 2899000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1560448204-e02f11c3d0e2-w300.jpg"
  },
  {
    "id": 19,
    "name": "Importa Meja Meeting Oval 8 Seat",
    "category": "Komersial",
    "price": 4999000,
    "originalPrice": 5999000,
    "discountPercent": 17,
    "variant": null,
    "image": "images/remote/photo-1567016376408-0226e4d0c1ea-w300.jpg"
  },
  {
    "id": 20,
    "name": "IMP Kursi Kantor Mesh Ergonomis",
    "category": "Komersial",
    "price": 999000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": "3 Warna",
    "image": "images/remote/photo-1567016432779-094069958ea5-w300.jpg"
  },
  {
    "id": 21,
    "name": "Importa Signage Berdiri Akrilik",
    "category": "Komersial",
    "price": 599000,
    "originalPrice": 749000,
    "discountPercent": 20,
    "variant": null,
    "image": "images/remote/photo-1567538096630-e0c55bd6374c-w300.jpg"
  },
  {
    "id": 22,
    "name": "Importa Hiasan Dinding Kanvas Premium",
    "category": "Dekorasi",
    "price": 199000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1493663284031-b7e3aefcae8e-w300.jpg"
  },
  {
    "id": 23,
    "name": "IMP Cermin Dinding Bulat Kayu",
    "category": "Dekorasi",
    "price": 299000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": "2 Var Warna",
    "image": "images/remote/photo-1583847268964-b28dc8f51f92-w300.jpg"
  },
  {
    "id": 24,
    "name": "Importa Vas Bunga Keramik Set 3",
    "category": "Dekorasi",
    "price": 249000,
    "originalPrice": 349000,
    "discountPercent": 29,
    "variant": null,
    "image": "images/remote/photo-1522771739844-6a9f6d5f14af-w300.jpg"
  },
  {
    "id": 25,
    "name": "IMP Lampu Hias Gantung Rotan",
    "category": "Dekorasi",
    "price": 349000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1586023492125-27b2c045efd7-w300.jpg"
  },
  {
    "id": 26,
    "name": "Importa Karpet Bulu Lembut Anti Slip",
    "category": "Dekorasi",
    "price": 449000,
    "originalPrice": 599000,
    "discountPercent": 25,
    "variant": "3 Ukuran",
    "image": "images/remote/photo-1560448204-e02f11c3d0e2-w300.jpg"
  },
  {
    "id": 27,
    "name": "IMP Jam Dinding Minimalis Kayu",
    "category": "Dekorasi",
    "price": 179000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1617806118233-18e1de247200-w300.jpg"
  },
  {
    "id": 28,
    "name": "Importa Bantal Sofa Dekoratif Set 2",
    "category": "Dekorasi",
    "price": 149000,
    "originalPrice": 199000,
    "discountPercent": 25,
    "variant": null,
    "image": "images/remote/photo-1615873968403-89e068629265-w300.jpg"
  },
  {
    "id": 29,
    "name": "Importa Sofa 3 Dudukan Fabric Grey",
    "category": "Ruang Tamu",
    "price": 3799000,
    "originalPrice": 4599000,
    "discountPercent": 17,
    "variant": null,
    "image": "images/remote/photo-1616486338812-3dadae4b4ace-w300.jpg"
  },
  {
    "id": 30,
    "name": "IMP Meja Tamu Kaca Kaki Besi",
    "category": "Ruang Tamu",
    "price": 1099000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1617806118233-18e1de247200-w300.jpg"
  },
  {
    "id": 31,
    "name": "Importa Rak TV Modern Minimalis",
    "category": "Ruang Tamu",
    "price": 1499000,
    "originalPrice": 1899000,
    "discountPercent": 21,
    "variant": "2 Warna",
    "image": "images/remote/photo-1555041469-a586c61ea9bc-w300.jpg"
  },
  {
    "id": 32,
    "name": "IMP Kursi Santai Rotan",
    "category": "Ruang Tamu",
    "price": 899000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1567016432779-094069958ea5-w300.jpg"
  },
  {
    "id": 33,
    "name": "Importa Sofa Bed Multifungsi",
    "category": "Ruang Tamu",
    "price": 2999000,
    "originalPrice": 3599000,
    "discountPercent": 17,
    "variant": null,
    "image": "images/remote/photo-1567538096630-e0c55bd6374c-w300.jpg"
  },
  {
    "id": 34,
    "name": "IMP Meja Sudut Sofa",
    "category": "Ruang Tamu",
    "price": 499000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1493663284031-b7e3aefcae8e-w300.jpg"
  },
  {
    "id": 35,
    "name": "Importa Lemari Hias Kaca",
    "category": "Ruang Tamu",
    "price": 2199000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": "2 Tipe",
    "image": "images/remote/photo-1497215728101-856f4ea42174-w300.jpg"
  },
  {
    "id": 36,
    "name": "Importa Meja Makan 6 Kursi Kayu Jati",
    "category": "Ruang Makan",
    "price": 5499000,
    "originalPrice": 6499000,
    "discountPercent": 15,
    "variant": null,
    "image": "images/remote/photo-1497366216548-37526070297c-w300.jpg"
  },
  {
    "id": 37,
    "name": "IMP Set Kursi Makan Minimalis 4pcs",
    "category": "Ruang Makan",
    "price": 1799000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1505693416388-ac5ce068fe85-w300.jpg"
  },
  {
    "id": 38,
    "name": "Importa Meja Makan Lipat Hemat Ruang",
    "category": "Ruang Makan",
    "price": 899000,
    "originalPrice": 1099000,
    "discountPercent": 18,
    "variant": null,
    "image": "images/remote/photo-1513694203232-719a280e022f-w300.jpg"
  },
  {
    "id": 39,
    "name": "IMP Rak Piring Dapur 3 Tingkat",
    "category": "Ruang Makan",
    "price": 349000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1519710164239-da123dc03ef4-w300.jpg"
  },
  {
    "id": 40,
    "name": "Importa Kabinet Dapur Multifungsi",
    "category": "Ruang Makan",
    "price": 1299000,
    "originalPrice": 1599000,
    "discountPercent": 19,
    "variant": "2 Warna",
    "image": "images/remote/photo-1586023492125-27b2c045efd7-w300.jpg"
  },
  {
    "id": 41,
    "name": "IMP Meja Bar Dapur Tinggi",
    "category": "Ruang Makan",
    "price": 1599000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1522199755839-a2bacb67c546-w300.jpg"
  },
  {
    "id": 42,
    "name": "Importa Set Piring Keramik 12pcs",
    "category": "Ruang Makan",
    "price": 299000,
    "originalPrice": 399000,
    "discountPercent": 25,
    "variant": null,
    "image": "images/remote/photo-1567016376408-0226e4d0c1ea-w300.jpg"
  },
  {
    "id": 43,
    "name": "Importa Lemari Pakaian 3 Pintu Sliding",
    "category": "Ruang Tidur",
    "price": 3299000,
    "originalPrice": 3999000,
    "discountPercent": 18,
    "variant": null,
    "image": "images/remote/photo-1522771739844-6a9f6d5f14af-w300.jpg"
  },
  {
    "id": 44,
    "name": "IMP Kasur Springbed Ukuran 160x200",
    "category": "Ruang Tidur",
    "price": 2799000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": "3 Ukuran",
    "image": "images/remote/photo-1533090161767-e6ffed986c88-w300.jpg"
  },
  {
    "id": 45,
    "name": "Importa Nakas Samping Ranjang",
    "category": "Ruang Tidur",
    "price": 449000,
    "originalPrice": 599000,
    "discountPercent": 25,
    "variant": null,
    "image": "images/remote/photo-1555041469-a586c61ea9bc-w300.jpg"
  },
  {
    "id": 46,
    "name": "IMP Meja Rias Dengan Cermin LED",
    "category": "Ruang Tidur",
    "price": 1399000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1497366216548-37526070297c-w300.jpg"
  },
  {
    "id": 47,
    "name": "Importa Rak Sepatu Susun Tulang",
    "category": "Ruang Tidur",
    "price": 199000,
    "originalPrice": 249000,
    "discountPercent": 20,
    "variant": null,
    "image": "images/remote/photo-1513694203232-719a280e022f-w300.jpg"
  },
  {
    "id": 48,
    "name": "IMP Tempat Tidur Minimalis Kayu",
    "category": "Ruang Tidur",
    "price": 2499000,
    "originalPrice": 2999000,
    "discountPercent": 17,
    "variant": "2 Ukuran",
    "image": "images/remote/photo-1560448204-e02f11c3d0e2-w300.jpg"
  },
  {
    "id": 49,
    "name": "Importa Lemari Laci 4 Susun",
    "category": "Ruang Tidur",
    "price": 899000,
    "originalPrice": null,
    "discountPercent": null,
    "variant": null,
    "image": "images/remote/photo-1567016376408-0226e4d0c1ea-w300.jpg"
  },
  {
    "id": 50,
    "name": "IMP Bantal Guling Set Premium",
    "category": "Ruang Tidur",
    "price": 179000,
    "originalPrice": 229000,
    "discountPercent": 22,
    "variant": null,
    "image": "images/remote/photo-1567016432779-094069958ea5-w300.jpg"
  }
];
