import Product from '#models/product'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class ProductSeeder extends BaseSeeder {
  public async run() {
    await Product.createMany([
      {
        image: 'Assets-2/tas-samping-pria-new-product-removebg-preview.png',
        title_Product: 'Tas kerja kulit premium',
        description: 'Tas kerja berbahan kulit premium dengan desain klasik dan elegan. Dilengkapi banyak ruang penyimpanan sehingga cocok untuk membawa laptop, dokumen, maupun kebutuhan harian. Sangat pas untuk tampilan profesional maupun kasual.',
        price: 600000,
      },
      {
        image: 'Assets-2/tas-wanita-3-new-product-removebg-preview.png',
        title_Product: 'Tas wanita elegan',
        description: 'Tas wanita elegan berbahan kulit sintetis berkualitas, ringan dan praktis digunakan sehari-hari. Desain stylish dengan kompartemen rapi, cocok menemani aktivitas kerja, kuliah, atau sekadar hangout santai bersama teman.',
        price: 800000,
      },
      {
        image: 'Assets-2/kacamata-p-new-product-2-removebg-preview.png',
        title_Product: 'Kacamata aviator klasik',
        description: 'Kacamata aviator klasik dengan frame metal tipis dan lensa bening, memberikan kesan elegan sekaligus sporty. Cocok untuk melengkapi gaya kasual maupun formal, sekaligus memberi perlindungan optimal pada mata.',
        price: 800000,
      },
      {
        image: 'Assets-2/kacamata-p-new-product-3-removebg-preview.png',
        title_Product: 'Kacamata oversize',
        description: 'Kacamata oversize dengan bingkai kokoh dan lensa anti-UV, melindungi mata sekaligus memperkuat penampilan. Desain chic modern membuatnya cocok dipakai saat bepergian, hangout, maupun aktivitas luar ruangan penuh gaya.',
        price: 800000,
      },
      {
        image: 'Assets-2/jam-p-new-product.webp',
        title_Product: 'Jam tangan sporty',
        description: 'Jam tangan sporty kasual dengan angka bold dan strap karet fleksibel, nyaman dipakai sepanjang hari. Desain trendi sekaligus fungsional, menjadikannya pilihan tepat untuk gaya aktif maupun santai.',
        price: 800000,
      },
      {
        image: 'Assets-2/jam-p-new-product-2.webp',
        title_Product: 'Jam tangan analog minimalis',
        description: 'Jam tangan analog minimalis dengan dial simpel dan strap kulit premium, menghadirkan kesan elegan dalam setiap kesempatan. Cocok digunakan untuk aktivitas harian, acara formal, maupun pertemuan santai bergaya.',
        price: 800000,
      },
      {
        image: 'Assets-2/tas_anak-p-new_product-removebg-preview.png',
        title_Product: 'Tas sekolah anak',
        description:'Tas sekolah anak dengan desain karakter lucu dan warna ceria, berbahan ringan serta kuat. Dilengkapi banyak kantong untuk buku dan perlengkapan, membuat belajar lebih semangat dan menyenangkan setiap hari.',
        price: 800000,
      },
      {
        image: 'Assets-2/tas_anak-p-new-product-2-removebg-preview.png',
        title_Product: 'Tas ransel mini anak',
        description: 'Tas ransel mini anak dengan motif warna-warni unik, cocok untuk jalan-jalan maupun sekolah. Bahannya ringan, nyaman dipakai, serta memiliki ruang cukup luas menyimpan mainan, bekal, maupun perlengkapan favorit.',
        price: 800000,
      },
    ])
  }
}
