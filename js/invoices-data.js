const INVOICES = [
  // ===== Belum lunas (mirrors dueAmount/dueDate on each outlet) =====
  { id: "PSI101-202511-1047", outletId: "OUT-001", invoiceDate: "2025-11-28", dueDate: "2026-08-12", amount: 5188800, status: "belum_lunas" },
  { id: "PSI101-202511-2010", outletId: "OUT-002", invoiceDate: "2025-11-30", dueDate: "2026-08-03", amount: 12500000, status: "belum_lunas" },
  { id: "PSI101-202511-4021", outletId: "OUT-004", invoiceDate: "2025-12-02", dueDate: "2026-08-20", amount: 3200000, status: "belum_lunas" },
  { id: "PSI101-202511-6032", outletId: "OUT-006", invoiceDate: "2025-12-05", dueDate: "2026-08-02", amount: 21400000, status: "belum_lunas" },
  { id: "PSI101-202511-8015", outletId: "OUT-008", invoiceDate: "2025-12-08", dueDate: "2026-08-06", amount: 8300000, status: "belum_lunas" },

  // ===== Lunas (riwayat 3 bulan terakhir) =====
  { id: "PSI101-202605-0371", outletId: "OUT-001", invoiceDate: "2026-05-15", paidDate: "2026-07-06", amount: 7760550, status: "lunas" },
  { id: "PSI101-202605-0370", outletId: "OUT-007", invoiceDate: "2026-05-15", paidDate: "2026-07-06", amount: 1265000, status: "lunas" },
  { id: "PSI101-202605-0260", outletId: "OUT-003", invoiceDate: "2026-05-12", paidDate: "2026-07-06", amount: 1692000, status: "lunas" }
];
