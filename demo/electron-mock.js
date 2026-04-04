// ══════════════════════════════════════════════════════════
//  SHOWROOM DRIVE — DEMO MOCK (replaces Electron IPC)
//  Simulates window.electronAPI with realistic Algerian data
// ══════════════════════════════════════════════════════════

(function () {
  'use strict';

  // ── FIX: Reset URL to "/" so BrowserRouter routes work correctly ──
  // Without this, the React Router sees the current path (e.g. /demo/ or
  // file:///path/demo/index.html) and no defined route matches it,
  // causing the wildcard 404 route to render and the app to appear blank.
  try {
    if (window.location.pathname !== '/') {
      window.history.replaceState({}, document.title, '/');
    }
  } catch (e) { /* ignore – sandboxed iframe or restricted env */ }


  // ── helpers ──────────────────────────────────────────────
  function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }
  function delay(ms = 120) { return new Promise(r => setTimeout(r, ms)); }
  function now() { return new Date().toISOString(); }
  function daysAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString(); }

  // ── SEED DATA ─────────────────────────────────────────────

  const CARS = [
    { id: 'c001', make: 'Toyota', model: 'Corolla', year: 2023, mileage: 12400, purchasePrice: 3200000, sellingPrice: 3650000, customsCost: 180000, shippingCost: 120000, chassisNumber: 'JT2BF22K1W0141234', status: 'available', engine: '1.8L', fuelType: 'petrol', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: 'سيارة بحالة ممتازة', createdAt: daysAgo(60), updatedAt: daysAgo(5) },
    { id: 'c002', make: 'Hyundai', model: 'Tucson', year: 2022, mileage: 28000, purchasePrice: 4500000, sellingPrice: 5100000, customsCost: 250000, shippingCost: 160000, chassisNumber: '5NPE24AF8FH012345', status: 'reserved', engine: '2.0L', fuelType: 'hybrid', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(90), updatedAt: daysAgo(3) },
    { id: 'c003', make: 'Kia', model: 'Sportage', year: 2023, mileage: 8200, purchasePrice: 4800000, sellingPrice: 5450000, customsCost: 270000, shippingCost: 175000, chassisNumber: 'KNAFZ4A89F5123456', status: 'available', engine: '2.0L', fuelType: 'petrol', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(45), updatedAt: daysAgo(1) },
    { id: 'c004', make: 'Volkswagen', model: 'Golf', year: 2022, mileage: 31500, purchasePrice: 3900000, sellingPrice: 4350000, customsCost: 210000, shippingCost: 140000, chassisNumber: 'WVWZZZ1KZ4M234567', status: 'sold', engine: '1.5L', fuelType: 'diesel', transmission: 'manual', images: '[]', thumbnailUrl: null, notes: 'مباع', createdAt: daysAgo(120), updatedAt: daysAgo(15) },
    { id: 'c005', make: 'Renault', model: 'Duster', year: 2024, mileage: 4100, purchasePrice: 2800000, sellingPrice: 3200000, customsCost: 150000, shippingCost: 100000, chassisNumber: 'VF1HSR00X53456789', status: 'available', engine: '1.6L', fuelType: 'petrol', transmission: 'manual', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(30), updatedAt: daysAgo(2) },
    { id: 'c006', make: 'Mercedes-Benz', model: 'C200', year: 2023, mileage: 15700, purchasePrice: 9500000, sellingPrice: 10800000, customsCost: 520000, shippingCost: 340000, chassisNumber: 'WDD2050011F567890', status: 'available', engine: '2.0L Turbo', fuelType: 'petrol', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(50), updatedAt: daysAgo(4) },
    { id: 'c007', make: 'BMW', model: 'X3', year: 2022, mileage: 22300, purchasePrice: 8200000, sellingPrice: 9300000, customsCost: 450000, shippingCost: 290000, chassisNumber: '5UXTR7C51KLG78901', status: 'reserved', engine: '2.0L', fuelType: 'diesel', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(75), updatedAt: daysAgo(2) },
    { id: 'c008', make: 'Kia', model: 'Cerato', year: 2024, mileage: 2800, purchasePrice: 2600000, sellingPrice: 2950000, customsCost: 140000, shippingCost: 95000, chassisNumber: 'KNAFX4A66F5890123', status: 'available', engine: '1.6L', fuelType: 'petrol', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: 'وارد كوريا', createdAt: daysAgo(20), updatedAt: daysAgo(1) },
    { id: 'c009', make: 'Toyota', model: 'RAV4', year: 2023, mileage: 18200, purchasePrice: 5800000, sellingPrice: 6600000, customsCost: 320000, shippingCost: 210000, chassisNumber: 'JTMRFREV4JD012389', status: 'available', engine: '2.5L', fuelType: 'hybrid', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(40), updatedAt: daysAgo(3) },
    { id: 'c010', make: 'Hyundai', model: 'Elantra', year: 2024, mileage: 5600, purchasePrice: 2400000, sellingPrice: 2750000, customsCost: 130000, shippingCost: 88000, chassisNumber: '5NPD84LF4JH023456', status: 'sold', engine: '1.6L', fuelType: 'petrol', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(55), updatedAt: daysAgo(20) },
    { id: 'c011', make: 'Peugeot', model: '3008', year: 2023, mileage: 11000, purchasePrice: 4200000, sellingPrice: 4750000, customsCost: 230000, shippingCost: 155000, chassisNumber: 'VF3MCBHZWKS123456', status: 'available', engine: '1.6L', fuelType: 'petrol', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: 'فرنسي الأصل', createdAt: daysAgo(35), updatedAt: daysAgo(1) },
    { id: 'c012', make: 'Chevrolet', model: 'Trailblazer', year: 2023, mileage: 9800, purchasePrice: 3600000, sellingPrice: 4100000, customsCost: 195000, shippingCost: 130000, chassisNumber: '3GNEC12A5VG234567', status: 'available', engine: '1.3L Turbo', fuelType: 'petrol', transmission: 'automatic', images: '[]', thumbnailUrl: null, notes: '', createdAt: daysAgo(28), updatedAt: daysAgo(2) },
  ];

  const CUSTOMERS = [
    { id: 'cu001', fullName: 'عبد الرحمن قاسمي', phone: '0551 234 567', email: 'kassemi@gmail.com', nationalId: '10098765432100', passportNumber: null, address: 'حي النصر، الجزائر العاصمة', notes: 'عميل دائم', createdAt: daysAgo(180), updatedAt: daysAgo(5) },
    { id: 'cu002', fullName: 'فاطمة الزهراء بن علي', phone: '0662 345 678', email: 'fatima.benali@yahoo.fr', nationalId: '20099876543211', passportNumber: null, address: 'شارع زيغود يوسف، وهران', notes: '', createdAt: daysAgo(120), updatedAt: daysAgo(10) },
    { id: 'cu003', fullName: 'يوسف بوزيان', phone: '0770 456 789', email: null, nationalId: '10097654321022', passportNumber: null, address: 'حي سيدي منصور، قسنطينة', notes: '', createdAt: daysAgo(90), updatedAt: daysAgo(22) },
    { id: 'cu004', fullName: 'نور الدين حمادي', phone: '0555 567 890', email: 'nhamadi@hotmail.com', nationalId: '10096543210933', passportNumber: null, address: 'دائرة العلمة، سطيف', notes: 'يفضل التواصل مساءً', createdAt: daysAgo(150), updatedAt: daysAgo(8) },
    { id: 'cu005', fullName: 'سمية بلقاسم', phone: '0561 678 901', email: 'soumia.b@gmail.com', nationalId: '20095432109844', passportNumber: null, address: 'حي المدينة الجديدة، عنابة', notes: '', createdAt: daysAgo(60), updatedAt: daysAgo(15) },
    { id: 'cu006', fullName: 'خالد مهداوي', phone: '0697 789 012', email: null, nationalId: '10094321098755', passportNumber: null, address: 'شارع أول نوفمبر، بجاية', notes: 'مهتم بالسيارات الأوروبية', createdAt: daysAgo(200), updatedAt: daysAgo(3) },
    { id: 'cu007', fullName: 'أمينة خلاف', phone: '0773 890 123', email: 'amina.khalaf@gmail.com', nationalId: '20093210987666', passportNumber: null, address: 'حي المرسى، تلمسان', notes: '', createdAt: daysAgo(45), updatedAt: daysAgo(45) },
    { id: 'cu008', fullName: 'صالح بن سالم', phone: '0558 901 234', email: 'salah.bensalem@yahoo.com', nationalId: '10092109876577', passportNumber: null, address: 'القبة، الجزائر العاصمة', notes: 'عميل VIP - اشترى 3 سيارات', createdAt: daysAgo(365), updatedAt: daysAgo(1) },
  ];

  const SALES = [
    { id: 's001', carId: 'c004', customerName: 'عبد الرحمن قاسمي', customerPhone: '0551 234 567', customerAddress: 'حي النصر، الجزائر', customerEmail: 'kassemi@gmail.com', customerIdNumber: '10098765432100', salePrice: 4350000, depositAmount: 4350000, remainingAmount: 0, costPrice: 4250000, margin: 100000, saleDate: daysAgo(15), paymentMethod: 'cash', paymentStatus: 'Paid', saleStatus: 'Completed', notes: '', contractGenerated: 1, invoiceGenerated: 1, createdAt: daysAgo(15) },
    { id: 's002', carId: 'c010', customerName: 'فاطمة الزهراء بن علي', customerPhone: '0662 345 678', customerAddress: 'وهران', customerEmail: 'fatima.benali@yahoo.fr', customerIdNumber: '20099876543211', salePrice: 2750000, depositAmount: 2750000, remainingAmount: 0, costPrice: 2618000, margin: 132000, saleDate: daysAgo(20), paymentMethod: 'bank_transfer', paymentStatus: 'Paid', saleStatus: 'Completed', notes: 'تحويل بنكي BNA', contractGenerated: 1, invoiceGenerated: 0, createdAt: daysAgo(20) },
    { id: 's003', carId: 'c002', customerName: 'نور الدين حمادي', customerPhone: '0555 567 890', customerAddress: 'سطيف', customerEmail: 'nhamadi@hotmail.com', customerIdNumber: '10096543210933', salePrice: 5100000, depositAmount: 2000000, remainingAmount: 3100000, costPrice: 4910000, margin: 190000, saleDate: daysAgo(3), paymentMethod: 'check', paymentStatus: 'Partial', saleStatus: 'Pending', notes: 'دفع دفعة أولى، الباقي خلال أسبوع', contractGenerated: 0, invoiceGenerated: 0, createdAt: daysAgo(3) },
    { id: 's004', carId: 'c007', customerName: 'خالد مهداوي', customerPhone: '0697 789 012', customerAddress: 'بجاية', customerEmail: null, customerIdNumber: '10094321098755', salePrice: 9300000, depositAmount: 5000000, remainingAmount: 4300000, costPrice: 8940000, margin: 360000, saleDate: daysAgo(8), paymentMethod: 'bank_transfer', paymentStatus: 'Partial', saleStatus: 'Pending', notes: 'BMW X3 - دفعة أولى', contractGenerated: 1, invoiceGenerated: 0, createdAt: daysAgo(8) },
    { id: 's005', carId: 'c006', customerName: 'صالح بن سالم', customerPhone: '0558 901 234', customerAddress: 'الجزائر', customerEmail: 'salah.bensalem@yahoo.com', customerIdNumber: '10092109876577', salePrice: 10800000, depositAmount: 10800000, remainingAmount: 0, costPrice: 10360000, margin: 440000, saleDate: daysAgo(1), paymentMethod: 'cash', paymentStatus: 'Paid', saleStatus: 'Completed', notes: 'دفع كامل كاش', contractGenerated: 1, invoiceGenerated: 1, createdAt: daysAgo(1) },
  ];

  const IMPORT_ORDERS = [
    { id: 'i001', vin: 'JTMHX3JH0N4012345', carModel: 'Land Cruiser', make: 'Toyota', year: 2024, orderDate: daysAgo(45), supplier: 'Al Futtaim UAE', depositAmount: 3000000, estimatedPrice: 15000000, status: 'shipping', departurePort: 'Jebel Ali - دبي', arrivalPort: 'ميناء وهران', containerNumber: 'MSCU1234567', shippingCompany: 'MSC Shipping', estimatedArrivalDate: '2026-04-15', linkedCarId: null, purchasePrice: 12500000, customsCost: 1200000, shippingCost: 480000, sellingPrice: 15000000, mileage: 0, engine: '3.5L V6', fuelType: 'petrol', transmission: 'automatic', customerName: null, customerPhone: null, customerEmail: null, customerIdType: null, customerIdNumber: null, customerAddress: null, createdAt: daysAgo(45), updatedAt: daysAgo(2) },
    { id: 'i002', vin: '5MSZT3LB0NH023456', carModel: 'Santa Fe', make: 'Hyundai', year: 2024, orderDate: daysAgo(38), supplier: 'HAOS Korea', depositAmount: 2000000, estimatedPrice: 7500000, status: 'shipping', departurePort: 'Busan - كوريا', arrivalPort: 'ميناء الجزائر', containerNumber: 'HLCU7654321', shippingCompany: 'Hyundai Glovis', estimatedArrivalDate: '2026-04-20', linkedCarId: null, purchasePrice: 6200000, customsCost: 620000, shippingCost: 240000, sellingPrice: 7500000, mileage: 0, engine: '2.5L', fuelType: 'petrol', transmission: 'automatic', customerName: null, customerPhone: null, customerEmail: null, customerIdType: null, customerIdNumber: null, customerAddress: null, createdAt: daysAgo(38), updatedAt: daysAgo(1) },
    { id: 'i003', vin: '5UXCR6C01N9034567', carModel: 'X5 xDrive40i', make: 'BMW', year: 2023, orderDate: daysAgo(55), supplier: 'Munich Motors DE', depositAmount: 5000000, estimatedPrice: 18000000, status: 'customs', departurePort: 'Hamburg - ألمانيا', arrivalPort: 'ميناء بجاية', containerNumber: 'MAEU2345678', shippingCompany: 'Maersk', estimatedArrivalDate: '2026-04-02', linkedCarId: null, purchasePrice: 15000000, customsCost: 1800000, shippingCost: 650000, sellingPrice: 18000000, mileage: 0, engine: '3.0L Turbo', fuelType: 'petrol', transmission: 'automatic', customerName: 'صالح بن سالم', customerPhone: '0558 901 234', customerEmail: null, customerIdType: 'national_id', customerIdNumber: '10092109876577', customerAddress: 'الجزائر', createdAt: daysAgo(55), updatedAt: daysAgo(1) },
    { id: 'i004', vin: 'W1K2G1EBXNA045678', carModel: 'GLE 350', make: 'Mercedes-Benz', year: 2024, orderDate: daysAgo(50), supplier: 'Stuttgart AG', depositAmount: 6000000, estimatedPrice: 22000000, status: 'customs', departurePort: 'Bremen - ألمانيا', arrivalPort: 'ميناء الجزائر', containerNumber: 'MSCU3456789', shippingCompany: 'MSC', estimatedArrivalDate: '2026-04-05', linkedCarId: null, purchasePrice: 18000000, customsCost: 2200000, shippingCost: 750000, sellingPrice: 22000000, mileage: 0, engine: '2.0L Turbo', fuelType: 'petrol', transmission: 'automatic', customerName: null, customerPhone: null, customerEmail: null, customerIdType: null, customerIdNumber: null, customerAddress: null, createdAt: daysAgo(50), updatedAt: daysAgo(2) },
    { id: 'i005', vin: 'KNDE341MXSA056789', carModel: 'EV6 GT-Line', make: 'Kia', year: 2024, orderDate: daysAgo(25), supplier: 'Kia Motors Korea', depositAmount: 3500000, estimatedPrice: 11000000, status: 'ordered', departurePort: 'Incheon - كوريا', arrivalPort: 'ميناء وهران', containerNumber: 'ONEQ4567890', shippingCompany: 'ONE Lines', estimatedArrivalDate: '2026-04-28', linkedCarId: null, purchasePrice: 9000000, customsCost: 950000, shippingCost: 380000, sellingPrice: 11000000, mileage: 0, engine: 'Electric 77kWh', fuelType: 'electric', transmission: 'automatic', customerName: null, customerPhone: null, customerEmail: null, customerIdType: null, customerIdNumber: null, customerAddress: null, createdAt: daysAgo(25), updatedAt: daysAgo(5) },
    { id: 'i006', vin: 'WVGZZZ5NZPW067890', carModel: 'Tiguan R-Line', make: 'Volkswagen', year: 2024, orderDate: daysAgo(30), supplier: 'Autohaus Berlin', depositAmount: 2500000, estimatedPrice: 8500000, status: 'customs', departurePort: 'Hamburg - ألمانيا', arrivalPort: 'ميناء الجزائر', containerNumber: 'CMAU5678901', shippingCompany: 'CMA CGM', estimatedArrivalDate: '2026-04-10', linkedCarId: null, purchasePrice: 7000000, customsCost: 730000, shippingCost: 295000, sellingPrice: 8500000, mileage: 0, engine: '2.0L TSI', fuelType: 'petrol', transmission: 'automatic', customerName: null, customerPhone: null, customerEmail: null, customerIdType: null, customerIdNumber: null, customerAddress: null, createdAt: daysAgo(30), updatedAt: daysAgo(3) },
  ];

  const COMPANY_SETTINGS = {
    id: '1',
    showroomName: 'معرض النجوم للسيارات',
    address: 'شارع زيغود يوسف رقم 15، الجزائر العاصمة',
    phone: '0558 088 314',
    email: 'showroomdrive@gmail.com',
    logoPath: null,
    updatedAt: daysAgo(30),
  };

  const NOTIFICATIONS = [
    { id: 'n001', type: 'import_arrived', title: 'وصلت شحنة', message: 'الحاوية MAEU2345678 — BMW X5 وصلت ميناء بجاية وتنتظر الجمارك', isRead: 0, createdAt: daysAgo(1) },
    { id: 'n002', type: 'payment_due', title: 'دفعة معلقة', message: 'نور الدين حمادي — باقي 3,100,000 دج على Hyundai Tucson', isRead: 0, createdAt: daysAgo(3) },
    { id: 'n003', type: 'sale_completed', title: 'بيع مكتمل', message: 'تم بيع Mercedes C200 لصالح بن سالم بقيمة 10,800,000 دج', isRead: 1, createdAt: daysAgo(1) },
    { id: 'n004', type: 'low_stock', title: 'تنبيه المخزون', message: 'تبقى 3 سيارات فقط من فئة السيدان', isRead: 0, createdAt: daysAgo(2) },
  ];

  const ACTIVITY_LOGS = [
    { id: 'al001', action: 'sale_completed', description: 'تم بيع Mercedes-Benz C200 2023 لصالح بن سالم بقيمة 10,800,000 دج', entityType: 'sale', entityId: 's005', createdAt: daysAgo(1) },
    { id: 'al002', action: 'import_status_update', description: 'تحديث حالة طلب BMW X5 — وصلت ميناء بجاية (جمارك)', entityType: 'import', entityId: 'i003', createdAt: daysAgo(1) },
    { id: 'al003', action: 'car_added', description: 'إضافة سيارة جديدة: Kia Cerato 2024 — رقم الهيكل KNAFX4A66F5890123', entityType: 'car', entityId: 'c008', createdAt: daysAgo(2) },
    { id: 'al004', action: 'payment_received', description: 'تلقي دفعة من خالد مهداوي: 5,000,000 دج على BMW X3', entityType: 'sale', entityId: 's004', createdAt: daysAgo(8) },
    { id: 'al005', action: 'customer_added', description: 'تسجيل عميل جديد: أمينة خلاف — تلمسان', entityType: 'customer', entityId: 'cu007', createdAt: daysAgo(10) },
    { id: 'al006', action: 'import_ordered', description: 'طلب استيراد جديد: Kia EV6 2024 من كوريا — الوصول المتوقع 28 أبريل', entityType: 'import', entityId: 'i005', createdAt: daysAgo(25) },
    { id: 'al007', action: 'sale_completed', description: 'تم بيع Volkswagen Golf 2022 لعبد الرحمن قاسمي بقيمة 4,350,000 دج', entityType: 'sale', entityId: 's001', createdAt: daysAgo(15) },
    { id: 'al008', action: 'car_added', description: 'إضافة سيارة: Peugeot 3008 2023 — وارد فرنسا', entityType: 'car', entityId: 'c011', createdAt: daysAgo(35) },
  ];

  // ── LOCAL STATE (mutable for demo CRUD) ──────────────────
  let _cars = JSON.parse(JSON.stringify(CARS));
  let _customers = JSON.parse(JSON.stringify(CUSTOMERS));
  let _sales = JSON.parse(JSON.stringify(SALES));
  let _imports = JSON.parse(JSON.stringify(IMPORT_ORDERS));
  let _notifications = JSON.parse(JSON.stringify(NOTIFICATIONS));
  let _logs = JSON.parse(JSON.stringify(ACTIVITY_LOGS));
  let _settings = JSON.parse(JSON.stringify(COMPANY_SETTINGS));
  let _loggedIn = false;

  function addLog(action, desc, type, entityId) {
    _logs.unshift({ id: uuid(), action, description: desc, entityType: type, entityId, createdAt: now() });
  }

  // ── MOCK API ──────────────────────────────────────────────
  window.electronAPI = {

    // ── AUTH ─────────────────────────────────────────────────
    hasAccount: async () => { await delay(); return true; },
    login: async (username, password) => {
      await delay(400);
      // demo credentials: admin / admin123
      if ((username === 'admin' || username === 'مدير') && (password === 'admin123' || password === '123456')) {
        _loggedIn = true;
        return { success: true };
      }
      return { success: false, error: 'بيانات الدخول غير صحيحة' };
    },
    changeCredentials: async () => { await delay(); return { success: true }; },

    // ── LICENSE ──────────────────────────────────────────────
    checkLicense: async () => { await delay(300); return { activated: true, expiresAt: null, type: 'lifetime', showroomName: 'معرض النجوم — نسخة تجريبية' }; },
    activateLicense: async (key) => { await delay(600); return { success: true }; },
    getMachineId: async () => { await delay(); return 'DEMO-MACHINE-0000-XXXX'; },

    // ── CARS ─────────────────────────────────────────────────
    getAllCars: async () => { await delay(); return JSON.parse(JSON.stringify(_cars)); },
    addCar: async (data) => {
      await delay();
      const car = { ...data, id: uuid(), createdAt: now(), updatedAt: now(), images: data.images || '[]' };
      _cars.unshift(car);
      addLog('car_added', `إضافة سيارة: ${car.make} ${car.model} ${car.year}`, 'car', car.id);
      return car;
    },
    updateCar: async (id, updates) => {
      await delay();
      const idx = _cars.findIndex(c => c.id === id);
      if (idx !== -1) { _cars[idx] = { ..._cars[idx], ...updates, updatedAt: now() }; return _cars[idx]; }
      return null;
    },
    deleteCar: async (id) => {
      await delay();
      _cars = _cars.filter(c => c.id !== id);
      return { success: true };
    },

    // ── SALES ────────────────────────────────────────────────
    getAllSales: async () => { await delay(); return JSON.parse(JSON.stringify(_sales)); },
    addSale: async (data) => {
      await delay();
      const sale = { ...data, id: uuid(), createdAt: now() };
      _sales.unshift(sale);
      const car = _cars.find(c => c.id === data.carId);
      if (car) { const idx = _cars.indexOf(car); _cars[idx] = { ..._cars[idx], status: 'sold', updatedAt: now() }; }
      addLog('sale_completed', `بيع ${car ? car.make + ' ' + car.model : ''} لـ ${data.customerName}`, 'sale', sale.id);
      return sale;
    },
    updateSale: async (id, updates) => {
      await delay();
      const idx = _sales.findIndex(s => s.id === id);
      if (idx !== -1) { _sales[idx] = { ..._sales[idx], ...updates }; return _sales[idx]; }
      return null;
    },
    deleteSale: async (id) => { await delay(); _sales = _sales.filter(s => s.id !== id); return { success: true }; },

    // ── IMPORT ORDERS ────────────────────────────────────────
    getAllImportOrders: async () => { await delay(); return JSON.parse(JSON.stringify(_imports)); },
    addImportOrder: async (data) => {
      await delay();
      const order = { ...data, id: uuid(), createdAt: now(), updatedAt: now() };
      _imports.unshift(order);
      addLog('import_ordered', `طلب استيراد جديد: ${order.make} ${order.carModel}`, 'import', order.id);
      return order;
    },
    updateImportOrder: async (id, updates) => {
      await delay();
      const idx = _imports.findIndex(o => o.id === id);
      if (idx !== -1) { _imports[idx] = { ..._imports[idx], ...updates, updatedAt: now() }; return _imports[idx]; }
      return null;
    },
    deleteImportOrder: async (id) => { await delay(); _imports = _imports.filter(o => o.id !== id); return { success: true }; },

    // ── CUSTOMERS ────────────────────────────────────────────
    getAllCustomers: async () => { await delay(); return JSON.parse(JSON.stringify(_customers)); },
    addCustomer: async (data) => {
      await delay();
      const customer = { ...data, id: uuid(), createdAt: now(), updatedAt: now() };
      _customers.unshift(customer);
      addLog('customer_added', `تسجيل عميل جديد: ${customer.fullName}`, 'customer', customer.id);
      return customer;
    },
    updateCustomer: async (id, updates) => {
      await delay();
      const idx = _customers.findIndex(c => c.id === id);
      if (idx !== -1) { _customers[idx] = { ..._customers[idx], ...updates, updatedAt: now() }; return _customers[idx]; }
      return null;
    },
    deleteCustomer: async (id) => { await delay(); _customers = _customers.filter(c => c.id !== id); return { success: true }; },

    // ── SETTINGS ─────────────────────────────────────────────
    getCompanySettings: async () => { await delay(); return JSON.parse(JSON.stringify(_settings)); },
    updateCompanySettings: async (data) => { await delay(); _settings = { ..._settings, ...data, updatedAt: now() }; return _settings; },

    // ── LOGS & NOTIFICATIONS ─────────────────────────────────
    getActivityLogs: async (limit = 20) => { await delay(); return _logs.slice(0, limit); },
    getNotifications: async () => { await delay(); return JSON.parse(JSON.stringify(_notifications)); },
    markNotificationRead: async (id) => { await delay(); const n = _notifications.find(n => n.id === id); if (n) n.isRead = 1; return { success: true }; },
    markAllNotificationsRead: async () => { await delay(); _notifications.forEach(n => n.isRead = 1); return { success: true }; },
    deleteNotification: async (id) => { await delay(); _notifications = _notifications.filter(n => n.id !== id); return { success: true }; },

    // ── FILES (no-op in browser) ─────────────────────────────
    // FIXED: was returning null which caused "Cannot read properties of null
    // (reading 'success')" crash in the uploadCarImage store action.
    uploadCarImage: async () => { await delay(); return { success: false, path: null }; },
    uploadCarImages: async () => { await delay(); return []; },
    deleteCarImage: async () => { await delay(); return { success: true }; },
    selectImage: async () => { await delay(); return null; },
    selectImages: async () => { await delay(); return []; },

    // ── SEARCH ───────────────────────────────────────────────
    // FIXED: was returning { cars, customers, sales } object but the UI calls
    // .map() directly on the result expecting a flat array where each item
    // has a _type field → was crashing with "d.map is not a function" → white screen.
    globalSearch: async (query) => {
      await delay();
      const q = query.toLowerCase();
      const cars = _cars
        .filter(c => `${c.make} ${c.model} ${c.chassisNumber}`.toLowerCase().includes(q))
        .slice(0, 5)
        .map(c => ({ ...c, _type: 'car' }));
      const customers = _customers
        .filter(c => `${c.fullName} ${c.phone}`.toLowerCase().includes(q))
        .slice(0, 5)
        .map(c => ({ ...c, _type: 'customer' }));
      const sales = _sales
        .filter(s => `${s.customerName} ${s.carId}`.toLowerCase().includes(q))
        .slice(0, 5)
        .map(s => ({ ...s, _type: 'sale' }));
      const imports = _imports
        .filter(o => `${o.make} ${o.carModel} ${o.vin}`.toLowerCase().includes(q))
        .slice(0, 5)
        .map(o => ({ ...o, _type: 'import_order' }));
      return [...cars, ...customers, ...sales, ...imports];
    },

    // ── EXPORT (limited in demo) ─────────────────────────────
    exportData: async () => { await delay(); return { success: true, message: 'غير متاح في النسخة التجريبية' }; },
    importData: async () => { await delay(); return { success: false, message: 'غير متاح في النسخة التجريبية' }; },
    exportExcel: async () => { await delay(); return { success: true, message: 'غير متاح في النسخة التجريبية' }; },
    clearData: async () => { await delay(); return { success: true }; },

    // FIXED: was a no-op. Now opens the HTML document in a new tab so the
    // user can view and print / save-as-PDF via the browser print dialog.
    generatePDF: async (htmlContent, filename) => {
      await delay(300);
      try {
        const win = window.open('', '_blank', 'width=900,height=1050,scrollbars=yes');
        if (win) {
          win.document.open();
          win.document.write(htmlContent);
          win.document.close();
          win.document.title = filename || 'Document';
          // Give the document a moment to render then trigger print dialog
          win.setTimeout(() => {
            try { win.print(); } catch (e) { /* ignore */ }
          }, 600);
        }
        return { success: true };
      } catch (e) {
        console.warn('generatePDF demo fallback:', e);
        return { success: true };
      }
    },
  };

  // ── DEMO BANNER ──────────────────────────────────────────────
  window.addEventListener('DOMContentLoaded', () => {
    const banner = document.createElement('div');
    banner.id = 'demo-top-banner';
    banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:linear-gradient(90deg,#1a56db,#7c3aed);color:#fff;text-align:center;padding:8px 48px 8px 16px;font-size:13px;font-weight:600;font-family:Tajawal,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.2)';
    banner.innerHTML = '🎯 نسخة تجريبية (Demo) — بيانات وهمية &nbsp;|&nbsp; للدخول: <strong>admin</strong> / <strong>admin123</strong> &nbsp;<button onclick="this.parentElement.remove()" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.2);border:none;color:#fff;padding:2px 10px;border-radius:100px;cursor:pointer;font-size:12px">✕</button>';
    document.body.prepend(banner);
    // push content down
    document.documentElement.style.paddingTop = '36px';
  });

  console.log('%c🚗 Showroom Drive — Demo Mode', 'color:#1a56db;font-size:16px;font-weight:bold');
  console.log('%cCredentials: admin / admin123', 'color:#10b981;font-size:13px');

})();
