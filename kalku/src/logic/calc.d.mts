export declare function formatNumber(n: number): string;
export declare function pretty(expr: string): string;
export declare function safeEval(expr: string): number;
export declare class Kalkulator {
  ekspresi: string;
  terakhir: string;
  riwayat: string[];
  selesai: boolean;
  galat: string;
  atas: string;
  besar: string;
  constructor();
  tekan(key: string): void;
  masukkan(key: string): void;
  hitung(): void;
  tampilkan(): void;
}
