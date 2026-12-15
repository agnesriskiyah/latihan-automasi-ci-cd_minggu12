const { tambah } = require("./main");

test("menjumlahkan dua angka", () => {
  expect(tambah(2, 3)).toBe(5);
});
