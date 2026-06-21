export type Language = "bn" | "en";

const STORAGE_KEY = "stockflow-lang";
let _currentLang: Language =
  (typeof localStorage !== "undefined"
    ? (localStorage.getItem(STORAGE_KEY) as Language)
    : null) ?? "bn";

export function getLanguage(): Language {
  return _currentLang;
}

export function setLanguage(lang: Language) {
  _currentLang = lang;
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(STORAGE_KEY, lang);
    document.cookie = `${STORAGE_KEY}=${lang};path=/;max-age=31536000`;
  }
}

export function setServerLang(lang: Language) {
  _currentLang = lang;
}

export type TranslationMap = Record<string, { bn: string; en: string }>;

const translations: TranslationMap = {
  "app.name": { bn: "স্টকফ্লো", en: "StockFlow" },
  "app.tagline": { bn: "ইনভেন্টরি ম্যানেজমেন্ট", en: "Inventory Management" },

  "nav.dashboard": { bn: "ড্যাশবোর্ড", en: "Dashboard" },
  "nav.suppliers": { bn: "সরবরাহকারী", en: "Suppliers" },
  "nav.purchase": { bn: "ক্রয়", en: "Purchase" },
  "nav.products": { bn: "পণ্য", en: "Products" },
  "nav.inventory": { bn: "ইনভেন্টরি", en: "Inventory" },
  "nav.sales": { bn: "বিক্রয়", en: "Sales" },
  "nav.customers": { bn: "গ্রাহক", en: "Customers" },
  "nav.reports": { bn: "রিপোর্ট", en: "Reports" },
  "nav.settings": { bn: "সেটিংস", en: "Settings" },
  "nav.expenses": { bn: "খরচ", en: "Expenses" },

  "dashboard.title": { bn: "ড্যাশবোর্ড", en: "Dashboard" },
  "dashboard.todaySales": { bn: "আজকের বিক্রয়", en: "Today's Sales" },
  "dashboard.todayProfit": { bn: "আজকের লাভ", en: "Today's Profit" },
  "dashboard.cashBalance": { bn: "নগদ ব্যালেন্স", en: "Cash Balance" },
  "dashboard.customerDue": { bn: "গ্রাহক বাকি", en: "Customer Due" },
  "dashboard.supplierDue": { bn: "সরবরাহকারী বাকি", en: "Supplier Due" },
  "dashboard.totalProducts": { bn: "মোট পণ্য", en: "Total Products" },
  "dashboard.totalStockValue": { bn: "মোট স্টক মূল্য", en: "Total Stock Value" },
  "dashboard.monthlySales": { bn: "মাসিক বিক্রয়", en: "Monthly Sales" },
  "dashboard.monthlyProfit": { bn: "মাসিক লাভ", en: "Monthly Profit" },
  "dashboard.totalCustomers": { bn: "মোট গ্রাহক", en: "Total Customers" },
  "dashboard.lowStockAlert": { bn: "কম স্টক সতর্কতা", en: "Low Stock Alert" },
  "dashboard.recentSales": { bn: "সাম্প্রতিক বিক্রয়", en: "Recent Sales" },
  "dashboard.recentPurchases": { bn: "সাম্প্রতিক ক্রয়", en: "Recent Purchases" },
  "dashboard.inventoryHealth": { bn: "ইনভেন্টরি স্বাস্থ্য", en: "Inventory Health" },
  "dashboard.topSelling": {
    bn: "সর্বাধিক বিক্রীত পণ্য",
    en: "Top Selling Products",
  },

  "auth.login": { bn: "লগইন", en: "Login" },
  "auth.email": { bn: "ইমেইল", en: "Email" },
  "auth.password": { bn: "পাসওয়ার্ড", en: "Password" },
  "auth.forgotPassword": { bn: "পাসওয়ার্ড ভুলে গেছেন?", en: "Forgot Password?" },
  "auth.logout": { bn: "লগআউট", en: "Logout" },
  "auth.adminLogin": { bn: "এডমিন লগইন", en: "Admin Login" },

  "common.add": { bn: "যোগ করুন", en: "Add" },
  "common.edit": { bn: "সম্পাদনা", en: "Edit" },
  "common.delete": { bn: "মুছুন", en: "Delete" },
  "common.search": { bn: "অনুসন্ধান", en: "Search" },
  "common.save": { bn: "সংরক্ষণ", en: "Save" },
  "common.cancel": { bn: "বাতিল", en: "Cancel" },
  "common.loading": { bn: "লোড হচ্ছে...", en: "Loading..." },
  "common.noData": { bn: "কোন তথ্য নেই", en: "No Data" },
  "common.status": { bn: "স্ট্যাটাস", en: "Status" },
  "common.actions": { bn: "অ্যাকশন", en: "Actions" },
  "common.active": { bn: "সক্রিয়", en: "Active" },
  "common.inactive": { bn: "নিষ্ক্রিয়", en: "Inactive" },
  "common.overview": { bn: "ওভারভিউ", en: "Overview" },
  "common.saveChanges": { bn: "সংরক্ষণ করুন", en: "Save Changes" },
  "common.all": { bn: "সব", en: "All" },
  "common.filter": { bn: "ফিল্টার", en: "Filter" },
  "common.export": { bn: "এক্সপোর্ট", en: "Export" },
  "common.print": { bn: "প্রিন্ট", en: "Print" },
  "common.back": { bn: "পিছনে", en: "Back" },
  "common.confirm": { bn: "নিশ্চিত করুন", en: "Confirm" },
  "common.close": { bn: "বন্ধ করুন", en: "Close" },
  "common.confirmDelete": { bn: "নিশ্চিত করুন", en: "Confirm Delete" },
  "common.deleteWarning": { bn: "আপনি কি নিশ্চিত?", en: "Are you sure?" },
  "inventory.updateStock": { bn: "স্টক আপডেট", en: "Update Stock" },

  "product.title": { bn: "পণ্য", en: "Products" },
  "product.subtitle": {
    bn: "আপনার পণ্যের তালিকা পরিচালনা করুন",
    en: "Manage your product inventory",
  },
  "product.name": { bn: "পণ্যের নাম", en: "Product Name" },
  "product.sku": { bn: "এসকেইউ", en: "SKU" },
  "product.barcode": { bn: "বারকোড", en: "Barcode" },
  "product.category": { bn: "ক্যাটাগরি", en: "Category" },
  "product.brand": { bn: "ব্র্যান্ড", en: "Brand" },
  "product.costPrice": { bn: "ক্রয় মূল্য", en: "Cost Price" },
  "product.sellingPrice": { bn: "বিক্রয় মূল্য", en: "Selling Price" },
  "product.profitMargin": { bn: "লাভের মার্জিন", en: "Profit Margin" },
  "product.stockQty": { bn: "স্টক পরিমাণ", en: "Stock Qty" },
  "product.supplier": { bn: "সরবরাহকারী", en: "Supplier" },
  "product.addProduct": { bn: "পণ্য যোগ করুন", en: "Add Product" },
  "product.editProduct": { bn: "পণ্য সম্পাদনা", en: "Edit Product" },

  "inventory.title": { bn: "ইনভেন্টরি", en: "Inventory" },
  "inventory.subtitle": {
    bn: "পণ্যের স্টক ও প্রাপ্যতা পরিচালনা করুন",
    en: "Manage product stock and availability",
  },
  "inventory.currentStock": { bn: "বর্তমান স্টক", en: "Current Stock" },
  "inventory.stockValue": { bn: "স্টক মূল্য", en: "Stock Value" },
  "inventory.lowStock": { bn: "কম স্টক", en: "Low Stock" },
  "inventory.outOfStock": { bn: "স্টক নেই", en: "Out of Stock" },
  "inventory.addStock": { bn: "স্টক যোগ করুন", en: "Add Stock" },
  "inventory.adjustStock": { bn: "স্টক সামঞ্জস্য", en: "Adjust Stock" },

  "purchase.title": { bn: "ক্রয়", en: "Purchase" },
  "purchase.orderList": { bn: "ক্রয় অর্ডার তালিকা", en: "Purchase Orders" },
  "purchase.newOrder": { bn: "নতুন ক্রয় অর্ডার", en: "New Purchase Order" },
  "purchase.totalCost": { bn: "মোট খরচ", en: "Total Cost" },
  "purchase.pending": { bn: "অপেক্ষমান", en: "Pending" },
  "purchase.received": { bn: "প্রাপ্ত", en: "Received" },
  "purchase.cancelled": { bn: "বাতিল", en: "Cancelled" },

  "sales.title": { bn: "বিক্রয়", en: "Sales" },
  "sales.records": { bn: "বিক্রয় রেকর্ড", en: "Sales Records" },
  "sales.summary": { bn: "বিক্রয় সারসংক্ষেপ", en: "Sales Summary" },
  "sales.daily": { bn: "দৈনিক বিক্রয়", en: "Daily Sales" },
  "sales.monthly": { bn: "মাসিক বিক্রয়", en: "Monthly Sales" },
  "sales.invoice": { bn: "ইনভয়েস", en: "Invoice" },

  "supplier.title": { bn: "সরবরাহকারী", en: "Suppliers" },
  "supplier.addSupplier": { bn: "সরবরাহকারী যোগ করুন", en: "Add Supplier" },
  "supplier.contact": { bn: "যোগাযোগ", en: "Contact" },
  "supplier.outstanding": { bn: "বকেয়া পরিশোধ", en: "Outstanding Payment" },

  "customer.title": { bn: "গ্রাহক", en: "Customers" },
  "customer.addCustomer": { bn: "গ্রাহক যোগ করুন", en: "Add Customer" },
  "customer.totalPurchases": { bn: "মোট ক্রয়", en: "Total Purchases" },
  "customer.dueAmount": { bn: "বাকি টাকা", en: "Due Amount" },
  "customer.notes": { bn: "নোট", en: "Notes" },

  "reports.title": { bn: "রিপোর্ট", en: "Reports" },
  "reports.inventory": { bn: "ইনভেন্টরি রিপোর্ট", en: "Inventory Report" },
  "reports.sales": { bn: "বিক্রয় রিপোর্ট", en: "Sales Report" },
  "reports.profit": { bn: "লাভের রিপোর্ট", en: "Profit Report" },
  "reports.purchase": { bn: "ক্রয় রিপোর্ট", en: "Purchase Report" },
  "reports.supplier": { bn: "সরবরাহকারী রিপোর্ট", en: "Supplier Report" },

  "settings.title": { bn: "সেটিংস", en: "Settings" },
  "settings.company": { bn: "কোম্পানির তথ্য", en: "Company Information" },
  "settings.logo": { bn: "লোগো", en: "Logo" },
  "settings.currency": { bn: "মুদ্রা", en: "Currency" },
  "settings.language": { bn: "ভাষা", en: "Language" },
  "settings.invoice": { bn: "ইনভয়েস সেটিংস", en: "Invoice Settings" },
  "settings.users": { bn: "ব্যবহারকারী", en: "User Settings" },

  "common.quickActions": { bn: "দ্রুত অ্যাকশন", en: "Quick Actions" },
  "common.sku": { bn: "এসকেইউ", en: "SKU" },
  "common.select": { bn: "নির্বাচন করুন", en: "Select" },
  "common.phone": { bn: "ফোন", en: "Phone" },
  "common.email": { bn: "ইমেইল", en: "Email" },
  "common.address": { bn: "ঠিকানা", en: "Address" },
  "common.qty": { bn: "পরিমাণ", en: "Qty" },
  "common.unitCost": { bn: "ইউনিট খরচ", en: "Unit Cost" },
  "common.price": { bn: "দাম", en: "Price" },
  "common.total": { bn: "মোট", en: "Total" },
  "common.lineItems": { bn: "পণ্য তালিকা", en: "Line Items" },
  "common.orderNumber": { bn: "অর্ডার নং", en: "Order #" },
  "common.product": { bn: "পণ্য", en: "Product" },
  "common.invoice": { bn: "ইনভয়েস", en: "Invoice" },
  "common.customer": { bn: "গ্রাহক", en: "Customer" },
  "common.amount": { bn: "পরিমাণ", en: "Amount" },
  "common.date": { bn: "তারিখ", en: "Date" },
  "common.outOfStockText": { bn: " — স্টক শেষ", en: " — out of stock" },
  "common.unitsRemaining": { bn: " ইউনিট বাকি", en: " units remaining" },

  "common.slNo": { bn: "ক্রমিক নং", en: "SL No" },
  "common.inStock": { bn: "স্টকে আছে", en: "In Stock" },
  "common.lowStock": { bn: "স্টক সীমিত", en: "Low Stock" },
  "common.stockValue": { bn: "স্টক মূল্য", en: "Stock Value" },
  "inventory.stockStatus": { bn: "স্টক অবস্থা", en: "Stock Status" },
  "inventory.adjustQty": { bn: "পরিমাণ সামঞ্জস্য", en: "Adjust Qty" },
  "inventory.currentQty": { bn: "বর্তমান পরিমাণ", en: "Current Qty" },
  "inventory.newQty": { bn: "নতুন পরিমাণ", en: "New Qty" },
  "inventory.addOne": { bn: "এক যোগ করুন", en: "Add One" },
  "inventory.removeOne": { bn: "এক কমিয়ে দিন", en: "Remove One" },
  "inventory.allItems": { bn: "সব আইটেম", en: "All Items" },

  "common.addProductShort": { bn: "পণ্য যোগ", en: "Add Product" },
  "common.newPurchase": { bn: "নতুন ক্রয়", en: "New Purchase" },
  "common.addSupplierShort": { bn: "সরবরাহকারী যোগ", en: "Add Supplier" },
  "common.recordSale": { bn: "বিক্রয় রেকর্ড", en: "Record Sale" },
  "common.reportsShort": { bn: "রিপোর্ট", en: "Reports" },
  "common.customersShort": { bn: "গ্রাহক", en: "Customers" },
  "common.inventoryShort": { bn: "ইনভেন্টরি", en: "Inventory" },
  "common.settingsShort": { bn: "সেটিংস", en: "Settings" },
  "common.more": { bn: "আরও", en: "More" },

  "supplier.editSupplier": { bn: "সরবরাহকারী সম্পাদনা", en: "Edit Supplier" },
  "customer.editCustomer": { bn: "গ্রাহক সম্পাদনা", en: "Edit Customer" },
  "purchase.editOrder": { bn: "ক্রয় অর্ডার সম্পাদনা", en: "Edit Purchase Order" },
  "sales.editSale": { bn: "বিক্রয় সম্পাদনা", en: "Edit Sale" },
  "sales.recordSale": { bn: "বিক্রয় রেকর্ড", en: "Record Sale" },

  "expenses.title": { bn: "খরচ", en: "Expenses" },
  "expenses.addExpense": { bn: "খরচ যোগ করুন", en: "Add Expense" },
  "expenses.editExpense": { bn: "খরচ সম্পাদনা", en: "Edit Expense" },
  "expenses.category": { bn: "খরচের ধরণ", en: "Expense Category" },
  "expenses.description": { bn: "বিবরণ", en: "Description" },
  "expenses.amount": { bn: "পরিমাণ", en: "Amount" },
  "expenses.date": { bn: "তারিখ", en: "Date" },
  "expenses.paidBy": { bn: "পরিশোধকারী", en: "Paid By" },
  "expenses.totalExpenses": { bn: "মোট খরচ", en: "Total Expenses" },
  "expenses.monthlyExpenses": { bn: "মাসিক খরচ", en: "Monthly Expenses" },
  "expenses.todayExpenses": { bn: "আজকের খরচ", en: "Today's Expenses" },
  "expenses.rent": { bn: "ভাড়া", en: "Rent" },
  "expenses.electricity": { bn: "বিদ্যুৎ", en: "Electricity" },
  "expenses.salary": { bn: "বেতন", en: "Salary" },
  "expenses.utilities": { bn: "ইউটিলিটিস", en: "Utilities" },
  "expenses.transport": { bn: "পরিবহন", en: "Transport" },
  "expenses.others": { bn: "অন্যান্য", en: "Others" },
};

export function t(key: string): string {
  const entry = translations[key];
  if (!entry) return key;
  return entry[_currentLang] || key;
}

export function tLang(key: string, lang: Language): string {
  const entry = translations[key];
  if (!entry) return key;
  return entry[lang] || key;
}
