const ORDERS_SEED = [
  {
    id: "PO-20260730-01",
    outletId: "OUT-007",
    date: "2026-07-30T09:20:00",
    status: "menunggu_approval",
    items: [
      { name: "Rak Sepatu Susun Tulang Sandal Plastik Tertutup", image: "images/remote/photo-1560448204-e02f11c3d0e2-w150.jpg", qty: 1 }
    ],
    total: 60700
  },
  {
    id: "PO-20260726-03",
    outletId: "OUT-003",
    date: "2026-07-26T11:05:00",
    status: "menunggu_konfirmasi",
    items: [
      { name: "Importa Meja Meeting Oval 8 Seat", image: "images/remote/photo-1567016376408-0226e4d0c1ea-w150.jpg", qty: 2 }
    ],
    total: 9998000
  },
  {
    id: "PO-20260710-02",
    outletId: "OUT-006",
    date: "2026-07-10T14:40:00",
    status: "ditolak",
    items: [
      { name: "IMP Loker Karyawan 12 Pintu", image: "images/remote/photo-1560448204-e02f11c3d0e2-w150.jpg", qty: 3 }
    ],
    total: 8697000
  },
  {
    id: "PO-20260607-01",
    outletId: "OUT-001",
    date: "2026-06-07T10:00:00",
    status: "disetujui",
    items: [
      { name: "IMP SC-C18 BT - Lemari Arsip Grey-Beige", image: "images/remote/photo-1519710164239-da123dc03ef4-w150.jpg", qty: 1 }
    ],
    total: 1224000
  },
  {
    id: "PO-20251229-01",
    outletId: "OUT-004",
    date: "2025-12-29T09:15:00",
    status: "selesai",
    items: [
      { name: "Kursi Kerja Ergonomis Adjustable Sandaran Tinggi", image: "images/remote/photo-1567016432779-094069958ea5-w150.jpg", qty: 1 }
    ],
    total: 1257800
  },
  {
    id: "PO-20251225-01",
    outletId: "OUT-008",
    date: "2025-12-25T16:30:00",
    status: "selesai",
    items: [
      { name: "Storage Box 2 Susun Tempat Penyimpanan Komponen", image: "images/remote/photo-1497366216548-37526070297c-w150.jpg", qty: 1 }
    ],
    total: 189000
  },
  {
    id: "PO-20260715-02",
    outletId: "OUT-002",
    date: "2026-07-15T10:30:00",
    status: "selesai",
    items: [
      { name: "Importa Sofa 3 Dudukan Fabric Grey", image: "images/remote/photo-1616486338812-3dadae4b4ace-w150.jpg", qty: 8 },
      { name: "Importa Kursi Kerja Ergonomis ErgoMax", image: "images/remote/photo-1555041469-a586c61ea9bc-w150.jpg", qty: 6 }
    ],
    total: 42500000
  },
  {
    id: "PO-20260708-01",
    outletId: "OUT-006",
    date: "2026-07-08T13:45:00",
    status: "selesai",
    items: [
      { name: "IMP Loker Karyawan 12 Pintu", image: "images/remote/photo-1560448204-e02f11c3d0e2-w150.jpg", qty: 4 },
      { name: "Importa Meja Belajar Anak Adjustable", image: "images/remote/photo-1513694203232-719a280e022f-w150.jpg", qty: 10 }
    ],
    total: 38750000
  },
  {
    id: "PO-20260722-01",
    outletId: "OUT-003",
    date: "2026-07-22T09:00:00",
    status: "disetujui",
    items: [
      { name: "Importa Meja Meeting Oval 8 Seat", image: "images/remote/photo-1567016376408-0226e4d0c1ea-w150.jpg", qty: 6 },
      { name: "IMP Kursi Kantor Mesh Ergonomis", image: "images/remote/photo-1567016432779-094069958ea5-w150.jpg", qty: 20 }
    ],
    total: 58300000
  },
  {
    id: "PO-20260620-01",
    outletId: "OUT-007",
    date: "2026-06-20T11:20:00",
    status: "selesai",
    items: [
      { name: "UD Sumber Rezeki - Restock Rutin", image: "images/remote/photo-1497215728101-856f4ea42174-w150.jpg", qty: 12 }
    ],
    total: 12480000
  },
  {
    id: "PO-20260718-01",
    outletId: "OUT-008",
    date: "2026-07-18T14:10:00",
    status: "disetujui",
    items: [
      { name: "Toko Sentosa Living - Restock Display", image: "images/remote/photo-1513694203232-719a280e022f-w150.jpg", qty: 8 }
    ],
    total: 9920000
  }
];

const ORDER_STATUS_LABEL = {
  diajukan: "Diajukan",
  dikonfirmasi: "Dikonfirmasi",
  menunggu_konfirmasi: "Menunggu Konfirmasi",
  menunggu_approval: "Menunggu Approval",
  ditolak: "Ditolak",
  disetujui: "Disetujui",
  so_released: "SO Released",
  diproses: "Diproses",
  dikirim: "Dikirim",
  invoice: "Invoice",
  dibatalkan: "Dibatalkan",
  selesai: "Selesai"
};

function importaGetAllOrders() {
  let localOrders = [];
  try { localOrders = JSON.parse(localStorage.getItem('importa_orders') || '[]'); } catch (e) { localOrders = []; }
  let gatewayOrders = [];
  if (window.importaApi) {
    const cached = window.importaApi.getCachedBootstrap();
    gatewayOrders = (cached && Array.isArray(cached.orders) ? cached.orders : []).map(order => ({
      id: order.id,
      outletId: order.idMitra || order.outletId,
      date: order.tanggalOrder || order.date || new Date().toISOString(),
      status: String(order.statusOrder || order.status || 'Diajukan').toLowerCase().replace(/\s+/g, '_'),
      items: Array.isArray(order.items) && order.items.length
        ? order.items
        : [{ name: order.namaProduk || 'Order Mitra', image: '', qty: order.qty || 1 }],
      total: Number(order.total || order.nominal || 0)
    }));
  }
  const byId = new Map();
  gatewayOrders.concat(localOrders, ORDERS_SEED).forEach(order => {
    if (!byId.has(String(order.id))) byId.set(String(order.id), order);
  });
  return [...byId.values()].sort((a, b) => new Date(b.date) - new Date(a.date));
}
