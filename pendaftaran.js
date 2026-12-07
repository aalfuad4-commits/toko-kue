const formPesanan = document.getElementById("form-pesanan");

formPesanan.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const produk = document.getElementById("produk").value;
  const jumlah = document.getElementById("jumlah").value;
  const tanggal = document.getElementById("tanggal").value;
  const pengiriman = document.getElementById("pengiriman").value;
  const alamat = document.getElementById("alamat").value.trim();
  const catatan = document.getElementById("catatan").value.trim();

  const pesan =
    "Halo Kue Mas Al,\n\n" +
    "Saya ingin memesan:\n" +
    "*Nama:* " + nama + "\n" +
    "*Nomor WhatsApp:* " + telepon + "\n" +
    "*Produk:* " + produk + "\n" +
    "*Jumlah:* " + jumlah + "\n" +
    "*Tanggal dibutuhkan:* " + tanggal + "\n" +
    "*Cara menerima:* " + pengiriman + "\n" +
    "*Alamat:* " + (alamat || "-") + "\n" +
    "*Catatan:* " + (catatan || "-");

  const tautanCadangan = document.getElementById("tautan-cadangan");
  const tautanWhatsApp = document.getElementById("tautan-whatsapp");
  const formWhatsApp = document.createElement("form");
  const inputPesan = document.createElement("input");

  tautanWhatsApp.href = "https://wa.me/6285772029919?text=" + encodeURIComponent(pesan);
  tautanCadangan.hidden = false;

  formWhatsApp.action = "https://wa.me/6285772029919";
  formWhatsApp.method = "get";
  formWhatsApp.target = "_blank";
  inputPesan.type = "hidden";
  inputPesan.name = "text";
  inputPesan.value = pesan;
  formWhatsApp.appendChild(inputPesan);
  document.body.appendChild(formWhatsApp);
  formWhatsApp.submit();
  formWhatsApp.remove();
});
