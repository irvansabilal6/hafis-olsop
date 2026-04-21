(() => {
  const PHONE_NUMBER = "6285281534400";
  const PRODUCT_IMAGES = [
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.43.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.44.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.45 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.45.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.46 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.46.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.47 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.47.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.48 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.48 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.48.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.49 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.49.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.50 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.50.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.51 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.51 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.51.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.52.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.53 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.53.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.54 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.54.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.55 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.55 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.55 (3).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.55.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.56 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.56.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.57 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.57 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.57.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.58 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.58.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.59 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.08.59.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.00.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.01 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.01.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.02.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.03 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.03 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.03.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.04 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.04.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.05 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.05.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.06 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.06 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.06.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.07 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.07 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.07.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.08 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.08.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.09 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.09 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.09.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.10.jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.11 (1).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.11 (2).jpeg",
    "foto produk/WhatsApp Image 2026-04-09 at 12.09.11.jpeg",
  ];

  const handukNames = ["Handuk Mandi Katun JR ", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Mandi Katun JR", "Handuk Gucci letonia", 
    "Handuk Taj Mahal", "Haduk Letonia", "Haduk Letonia", "Haduk Letonia", "Haduk Letonia", "Haduk Letonia", "Handuk Anak", "Handuk Microfiber Lap Tangan", "Handuk Leher", "Keset Busa", "Sejadah", "Keset Kaki Diatomet", "Keset Kaki Diatomet", "Keset Kaki Diatomet", "Keset Kaki Diatomet", "Keset Kaki Diatomet", "Keset Kaki Diatomet",
    "Handuk Katun Nabati", "Handuk Katun Nabati", "Handuk Katun Nabati", "Handuk Katun Nabati", "Handuk Katun Nabati"];
  const handukSizes = ["50 x 100 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm", "90 x 160 cm", "85 x 160 cm", "85 x 160 cm", "90 x 160 cm", "90 x 160 cm", "90 x 160 cm", "50 x 100 cm", "28 x 38 cm",
    "35 x 70 cm", "40 x 60 cm", "50 x 100 cm ", "40 x 60 cm", "60 x 40 cm", "60 x 40 cm", "60 x 40 cm", "-", "40 x 60 cm ", "70 x 140 cm", "70 x 140 cm ", "70 x 140 cm", "70 x 140 cm", "70 x 140 cm"];
  const handukMaterials = ["Katun lembut", "Microfiber halus", "Katun tebal", "Serat cepat kering"];

  const curtainNames = ["Tiray Pintu Anti Nyamuk", "Gorden Jendela Motif Kembang", "Gorden Jendela Karakter", "Gorden Dapur", "Gorden Dapur"];
  const curtainSizes = ["80 x 400 cm", "80 x 180 cm", "65 x 150 cm", "-", "-", "200 x 230 cm", "200 x 230 cm" ];
  const curtainMaterials = ["Polymicro", "Katun printing", "Microfiber ringan"];

  const blanketNames = ["Selimut XP Bulu Kelinci", "Selimut HD 3D", "Selimut HD 3D", "Selimut XP Bulu Kelinci", "Selimut Motif Dewasa", "Selimut Motif Dewasa", "Selimut Motif Dewasa", "Selimut Bunga", "Selimut 5D Kupu-kupu", "Selimut Minif", "Selimut Salur Polos", "Selimut Salur Polos", "Selimut Polos Embos", "Selimut Polos Embos",
    "Selimud Brended","Selimud Brended", "Selimut Dewasa","Selimut Bulu Domba", "Selimut Dewasa", "Selimut Bulu Domba", "Handuk Micro Jumbo", "Handuk Micro Jumbo", "Handuk Micro Jumbo"
  ];
  const blanketSizes = ["180 x 200 cm", "130 x 180 cm", "130 x 180 cm", "180 x 200 cm", "180 x 200 cm ", "180 x 200 cm "];
  const blanketMaterials = ["Bulu halus premium", "Embos 3D lembut", "Serat hangat ringan", "Flannel premium"];

  const categoryMeta = [
    { key: "handuk", label: "Handuk", description: "Pilihan handuk mandi, handuk wajah, sampai stok grosir harian.", image: PRODUCT_IMAGES[0] },
    { key: "hordeng", label: "Hordeng", description: "Motif pintu, jendela, dan kolong dapur untuk tampilan rumah lebih rapi.", image: PRODUCT_IMAGES[36] },
    { key: "selimut", label: "Selimut", description: "Selimut lembut untuk keluarga, reseller, dan kebutuhan musiman.", image: PRODUCT_IMAGES[40] },
  ];

  const products = PRODUCT_IMAGES.map((image, index) => {
    if (index <= 33) {
      return {
        id: `produk-${String(index + 1).padStart(2, "0")}`,
        name: `${handukNames[index % handukNames.length]} ${String(index + 1).padStart(2, "0")}`,
        category: "handuk",
        categoryLabel: "Handuk",
        image,
        price: `Rp ${25 + ((index * 7) % 55)}.000`,
        material: handukMaterials[index % handukMaterials.length],
        size: handukSizes[index % handukSizes.length],
        description: "",
        badge: "Data dummy",
      };
    }

    if (index <= 38) {
      const order = index - 33;
      return {
        id: `produk-${String(index + 1).padStart(2, "0")}`,
        name: `${curtainNames[(index - 34) % curtainNames.length]} ${String(order).padStart(2, "0")}`,
        category: "hordeng",
        categoryLabel: "Hordeng",
        image,
        price: `Rp ${45 + (((index - 34) * 9) % 40)}.000`,
        material: curtainMaterials[(index - 34) % curtainMaterials.length],
        size: curtainSizes[(index - 34) % curtainSizes.length],
        description: "Pilihan motif rumahan yang pas untuk dapur, pintu, atau jendela kecil.",
        badge: "Data dummy",
      };
    }

    const order = index - 38;
    return {
      id: `produk-${String(index + 1).padStart(2, "0")}`,
      name: `${blanketNames[(index - 39) % blanketNames.length]} ${String(order).padStart(2, "0")}`,
      category: "selimut",
      categoryLabel: "Selimut",
      image,
      price: `Rp ${85 + (((index - 39) * 11) % 95)}.000`,
      material: blanketMaterials[(index - 39) % blanketMaterials.length],
      size: blanketSizes[(index - 39) % blanketSizes.length],
      description: "Nyaman dipakai harian, cocok untuk reseller maupun kebutuhan keluarga di rumah.",
      badge: "Data dummy",
    };
  });

  function buildWhatsAppLink(product) {
    const lines = [
      "Halo Hafis Olshop, saya ingin pesan produk berikut:",
      `- Nama: ${product.name}`,
      `- Kategori: ${product.categoryLabel}`,
      `- Harga produk: ${product.price} (data dummy)`,
      `- Ukuran: ${product.size}`,
      "",
      "Mohon info stok dan detail lanjut ya.",
    ];
    return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function buildGeneralWhatsAppLink() {
    const message = "Halo Hafis Olshop, saya ingin tanya katalog, stok, dan harga terbaru.";
    return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  window.HafisCatalog = {
    phoneNumber: PHONE_NUMBER,
    products,
    categoryMeta,
    buildWhatsAppLink,
    buildGeneralWhatsAppLink,
  };
})();
