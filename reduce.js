let angka = [1, 2, 3, 4, 5];

let total = angka.reduce((total, akumulasi) => {
  return total + akumulasi;
}, 0);
console.log(total);

let harga = [5000, 10000, 15000, 20000];

let totalHarga = harga.reduce((tot, aku) => {
  return tot + aku;
}, 0);

console.log(totalHarga);

let kata = ['aku', 'kamu', 'kita'];

let totalHuruf = kata.reduce((total, acc) => {
  return total + acc.length;
}, 0);
console.log(totalHuruf);

let kata2 = ['Belajar', 'JavaScript', 'itu', 'seru'];

let kalimat = kata2.reduce((tot, acc) => {
  return tot + ' ' + acc;
}, 0);
console.log(kalimat);

let angka1 = [5, 2, 9, 1, 7];

let terbesar = angka1.reduce((acc, cur) => {
  return cur > acc ? cur : acc;
}, 0);
console.log(terbesar);

let keranjang = [
  { nama: 'Apel', harga: 5000 },
  { nama: 'Jeruk', harga: 7000 },
  { nama: 'Mangga', harga: 8000 },
];

let toalK = keranjang.reduce((acc, cur) => {
  return acc + cur.harga;
}, 0);
console.log(toalK);
