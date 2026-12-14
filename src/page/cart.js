
export function cartpage() {
  const app = document.querySelector('#app');

  // อ่านข้อมูลสินค้าในตะกร้า
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');

  // แสดงหน้าตะกร้าสินค้า
  function renderCart() {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const shipping = total > 0 ? 40 : 0;
    const grandTotal = total + shipping;

    app.innerHTML = `
      <div class="bg-white p-5">

        <h1 class="text-2xl font-bold text-green-800 mb-5">
          🛒 ตะกร้าสินค้าของฉัน
        </h1>

        ${
          cart.length === 0
            ? `
              <div class="text-center py-12">
                <p class="text-5xl mb-4">🛒</p>
                <h2 class="text-lg font-bold text-gray-700">
                  ยังไม่มีสินค้าในตะกร้า
                </h2>
                <p class="text-gray-500 mt-2">
                  เลือกต้นไม้ที่ชอบแล้วเพิ่มลงตะกร้าได้เลย
                </p>
                <a href="#/products"
                  class="inline-block mt-5 bg-green-700 text-white
                  px-6 py-3 rounded-lg">
                  เลือกชมสินค้า
                </a>
              </div>
            `
            : `
              <div class="space-y-4">
                ${cart.map(item => `
                  <div class="flex gap-4 border rounded-xl p-3">

                    <img
                      src="${item.image}"
                      class="w-24 h-24 object-cover rounded-lg"
                      alt="${item.name}"
                    >

                    <div class="flex-1">
                      <h2 class="font-bold text-gray-800">
                        ${item.name}
                      </h2>

                      <p class="text-green-700 mt-1">
                        ${item.price.toLocaleString()} บาท
                      </p>

                      <div class="flex items-center gap-3 mt-3">
                        <button
                          data-action="minus"
                          data-id="${item.id}"
                          class="bg-gray-200 px-3 py-1 rounded">
                          -
                        </button>

                        <span>${item.quantity}</span>

                        <button
                          data-action="plus"
                          data-id="${item.id}"
                          class="bg-gray-200 px-3 py-1 rounded">
                          +
                        </button>

                        <button
                          data-action="remove"
                          data-id="${item.id}"
                          class="text-red-500 text-sm ml-auto">
                          ลบสินค้า
                        </button>
                      </div>
                    </div>

                  </div>
                `).join('')}
              </div>

              <div class="mt-6 border rounded-xl p-4">
                <h2 class="font-bold text-lg mb-3">
                  สรุปคำสั่งซื้อ
                </h2>

                <div class="flex justify-between mb-2">
                  <span>ราคารวมสินค้า</span>
                  <span>${total.toLocaleString()} บาท</span>
                </div>

                <div class="flex justify-between mb-3">
                  <span>ค่าจัดส่ง</span>
                  <span>${shipping.toLocaleString()} บาท</span>
                </div>

                <hr>

                <div class="flex justify-between mt-3">
                  <span class="font-bold">ยอดรวมสุทธิ</span>
                  <span class="font-bold text-green-700 text-xl">
                    ${grandTotal.toLocaleString()} บาท
                  </span>
                </div>

                <button
                  id="checkout"
                  class="w-full bg-green-700 hover:bg-green-800
                  text-white font-bold py-3 rounded-lg mt-5">
                  ยืนยันคำสั่งซื้อ
                </button>
              </div>
            `
        }

        <a href="#/products"
          class="block text-center text-green-700 mt-6">
          ← เลือกซื้อสินค้าต่อ
        </a>

      </div>
    `;
  }

  // บันทึกข้อมูลลง localStorage
  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  }

  // กดปุ่มเพิ่ม ลด หรือลบสินค้า
  app.addEventListener('click', function(event) {
    const button = event.target.closest('button[data-action]');

    if (button) {
      const id = button.dataset.id;
      const item = cart.find(p => String(p.id) === id);

      if (button.dataset.action === 'plus' && item) {
        item.quantity++;
      }

      if (button.dataset.action === 'minus' && item) {
        item.quantity--;

        if (item.quantity <= 0) {
          cart = cart.filter(p => String(p.id) !== id);
        }
      }

      if (button.dataset.action === 'remove') {
        cart = cart.filter(p => String(p.id) !== id);
      }

      saveCart();
    }

    if (event.target.closest('#checkout')) {
      alert('ระบบรับคำสั่งซื้อยังไม่ได้เชื่อมต่อ');
    }
  });

  renderCart();
}
