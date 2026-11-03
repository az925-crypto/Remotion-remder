// Port of the Kalkulator logic in Lampiran A. No eval() anywhere.
const OPERATORS = "+-*/";

const isDigit = (c) => c >= "0" && c <= "9";

export function formatNumber(n) {
  if (Number.isInteger(n)) {
    if (Math.abs(n) < 1e15) return String(n);
    return String(n);
  }
  if (!Number.isFinite(n)) return String(n);
  const s = n.toPrecision(10);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
}

export function pretty(expr) {
  return expr.replaceAll("*", "×").replaceAll("/", "÷").replaceAll("-", "−");
}

class Parser {
  constructor(text) {
    this.text = text;
    this.i = 0;
  }
  peek() {
    return this.text[this.i];
  }
  skip() {
    while (this.peek() === " ") this.i++;
  }
  parse() {
    const v = this.expr();
    this.skip();
    if (this.i !== this.text.length) throw new Error("Ekspresi tidak valid");
    return v;
  }
  expr() {
    let v = this.term();
    for (;;) {
      this.skip();
      const c = this.peek();
      if (c !== "+" && c !== "-") return v;
      this.i++;
      const r = this.term();
      v = c === "+" ? v + r : v - r;
    }
  }
  term() {
    let v = this.unary();
    for (;;) {
      this.skip();
      const c = this.peek();
      if (c !== "*" && c !== "/") return v;
      this.i++;
      const r = this.unary();
      if (c === "*") v *= r;
      else {
        if (r === 0) throw new Error("division by zero");
        v /= r;
      }
    }
  }
  unary() {
    this.skip();
    const c = this.peek();
    if (c === "+") {
      this.i++;
      return this.unary();
    }
    if (c === "-") {
      this.i++;
      return -this.unary();
    }
    return this.primary();
  }
  primary() {
    this.skip();
    if (this.peek() === "(") {
      this.i++;
      const v = this.expr();
      this.skip();
      if (this.peek() !== ")") throw new Error("Ekspresi tidak valid");
      this.i++;
      return v;
    }
    const start = this.i;
    while (this.peek() === "." || isDigit(this.peek() ?? "")) this.i++;
    if (start === this.i) throw new Error("Ekspresi tidak valid");
    const raw = this.text.slice(start, this.i);
    if (raw === "." || raw.split(".").length > 2) throw new Error("Ekspresi tidak valid");
    return Number(raw);
  }
}

export function safeEval(expr) {
  if (!expr) throw new Error("Ekspresi tidak valid");
  return new Parser(expr).parse();
}

export class Kalkulator {
  constructor() {
    this.ekspresi = "";
    this.terakhir = "";
    this.riwayat = [];
    this.selesai = false;
    this.galat = "";
  }

  tekan(key) {
    this.galat = "";
    if (key === "clear") {
      this.ekspresi = "";
      this.selesai = false;
    } else if (key === "back") {
      this.ekspresi = this.selesai ? "" : this.ekspresi.slice(0, -1);
      this.selesai = false;
    } else if (key === "percent") {
      this.ekspresi = this.ekspresi.replace(/(\d+\.?\d*)$/, (m) =>
        formatNumber(Number(m) / 100),
      );
    } else if (key === "equals") {
      this.hitung();
    } else {
      this.masukkan(key);
    }
    this.tampilkan();
  }

  masukkan(key) {
    if (this.selesai && !OPERATORS.includes(key)) {
      this.ekspresi = "";
    }
    this.selesai = false;

    const angka = this.ekspresi.split(/[+\-*/]/).at(-1) ?? "";
    if (OPERATORS.includes(key)) {
      if (this.ekspresi && OPERATORS.includes(this.ekspresi.at(-1))) {
        this.ekspresi = this.ekspresi.slice(0, -1);
      }
      if (!this.ekspresi && key !== "-") return;
    } else if (key === ".") {
      if (angka.includes(".")) return;
      if (angka === "") key = "0.";
    } else if (angka === "0") {
      this.ekspresi = this.ekspresi.slice(0, -1);
    }
    this.ekspresi += key;
  }

  hitung() {
    if (!this.ekspresi) return;
    let hasil;
    try {
      hasil = formatNumber(safeEval(this.ekspresi));
    } catch (e) {
      // Python distinguishes ZeroDivisionError from syntax/value errors.
      this.galat = String(e.message).includes("division")
        ? "Tidak bisa dibagi 0"
        : "Ekspresi tidak valid";
      return;
    }
    this.riwayat = [...this.riwayat, `${pretty(this.ekspresi)} = ${hasil}`].slice(-2);
    this.terakhir = this.ekspresi;
    this.ekspresi = hasil;
    this.selesai = true;
  }

  tampilkan() {
    let atas;
    let besar;
    if (this.selesai) {
      atas = `${pretty(this.terakhir)} =`;
      besar = this.ekspresi;
    } else {
      atas = pretty(this.ekspresi);
      try {
        besar = this.ekspresi
          ? formatNumber(safeEval(this.ekspresi.replace(/[+\-*/]+$/, "")))
          : "0";
      } catch {
        besar = "…";
      }
    }
    if (this.galat) besar = this.galat;
    this.atas = atas;
    this.besar = besar;
  }
}
