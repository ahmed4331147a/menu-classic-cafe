// داتا المنيو الكاملة مقسمة لفئات
const fullMenuData = [
  // المشروبات الساخنة
  { name: "Espresso", price: "$3.00", category: "hot", desc: "A strong, concentrated shot of coffee.", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=100&q=80" },
  { name: "Cappuccino", price: "$4.50", category: "hot", desc: "Espresso combined with steamed milk and foam.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=100&q=80" },
  { name: "Classic Latte", price: "$4.00", category: "hot", desc: "Creamy steamed milk poured over rich espresso.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=100&q=80" },
  
  // المشروبات الباردة
  { name: "Iced Macchiato", price: "$5.00", category: "cold", desc: "Cold milk and vanilla syrup topped with espresso.", image: "https://images.unsplash.com/photo-1499961024600-ad0f4dd3bb1c?auto=format&fit=crop&w=100&q=80" },
  { name: "Cold Brew", price: "$4.50", category: "cold", desc: "Slow-steeped, cold-processed coffee.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=100&q=80" },
  { name: "Iced Mocha", price: "$5.50", category: "cold", desc: "Espresso, milk, and chocolate syrup over ice.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=100&q=80" },

  // الحلويات والمعجنات
  { name: "Butter Croissant", price: "$3.50", category: "pastry", desc: "Flaky, buttery, and freshly baked.", image: "https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?auto=format&fit=crop&w=100&q=80" },
  { name: "Cheesecake", price: "$6.00", category: "pastry", desc: "Creamy New York style cheesecake.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=100&q=80" },
  { name: "Chocolate Muffin", price: "$3.00", category: "pastry", desc: "Rich chocolate muffin with chocolate chips.", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=100&q=80" }
];

// دالة رسم (عرض) المنيو
function renderMenu(category) {
  const menuContainer = document.getElementById('classic-menu-grid');
  menuContainer.innerHTML = ''; // تنظيف المنيو القديم

  // فلترة الداتا
  const filteredData = category === 'all' 
    ? fullMenuData 
    : fullMenuData.filter(item => item.category === category);

  // رسم العناصر الجديدة
  filteredData.forEach(item => {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-item-details">
        <div class="item-header">
          <span class="item-name">${item.name}</span>
          <span class="item-dots"></span>
          <span class="item-price">${item.price}</span>
        </div>
        <p class="item-desc">${item.desc}</p>
      </div>
    `;
    menuContainer.appendChild(menuItem);
  });
}

// دالة تشغيل الفلتر (لما تدوس على زراير التصنيفات)
function filterMenu(category) {
  // تغيير لون الزرار الفعال (Active)
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => tab.classList.remove('active'));
  event.currentTarget.classList.add('active');

  // استدعاء دالة الرسم
  renderMenu(category);
}

// أول ما الصفحة تفتح، اعرض كل المنيو
window.onload = () => {
  renderMenu('all');
};