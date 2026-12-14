
export function adminpage() {
  const app = document.querySelector('#app');

  let products = JSON.parse(
    localStorage.getItem('products') || '[]'
  );

  function render() {
    app.innerHTML = `
      <div class="bg-white p-5">

        <h1 class="text-2xl font-bold text-green-800 mb-2">
          ⚙️ ระบบจัดการร้านค้า
        </h1>

        <p class="text-gray-500 mb-5">
          Green Garden Admin
        </p>

        <!-- Dashboard -->
        <div class="bg-green-800 text-white p-5 rounded-xl mb-6">
          <p class="text-sm">สินค้าทั้งหมด</p>
          <h2 class="text-3xl font-bold mt-2">
            ${products.length} รายการ
          </h2>
        </div>

        <!-- ฟอร์มเพิ่มสินค้า -->
        <div class="border rounded-xl p-4 mb-6">

          <h2 class="text-lg font-bold text-green-800 mb-4">
            + เพิ่มสินค้าใหม่
          </h2>

          <form id="productForm">

            <label class="block mb-1">ชื่อสินค้า</label>
            <input
              id="name"
              type="text"
              placeholder="เช่น มอนสเตอร่า"
              required
              class="w-full border rounded-lg p-3 mb-3"
            >

            <label class="block mb-1">ราคาสินค้า (บาท)</label>
            <input
              id="price"
              type="number"
              min="0"
              placeholder="เช่น 250"
              required
              class="w-full border rounded-lg p-3 mb-3"
            >

            <label class="block mb-1">ลิงก์รูปภาพ</label>
            <input
              id="image"
              type="text"
              placeholder="/images/monstera.jpg"
              required
              class="w-full border rounded-lg p-3 mb-4"
            >

            <button
              type="submit"
              class="w-full bg-green-700 text-white
              font-bold py-3 rounded-lg hover:bg-green-800"
            >
              เพิ่มสินค้า
            </button>

          </form>
        </div>

        <!-- รายการสินค้า -->
        <h2 class="text-lg font-bold text-green-800 mb-3">
          รายการสินค้า
        </h2>

        <div class="space-y-3">
          ${
            products.length === 0
              ? '<p class="text-gray-500 text-center py-5">ยังไม่มีสินค้า</p>'
              : products.map(product => `
                <div class="border rounded-xl p-3 flex gap-3 items-center">

                  <img
                    src="${product.image}"
                    alt=""
                    class="w-16 h-16 object-cover rounded-lg"
                  >

                  <div class="flex-1">
                    <p class="font-bold">${product.name}</p>
                    <p class="text-green-700">
                      ${Number(product.price).toLocaleString()} บาท
                    </p>
                  </div>

                  <button
                    data-delete="${product.id}"
                    class="text-red-600 border border-red-200
                    px-3 py-2 rounded-lg"
                  >
                    ลบ
                  </button>

                </div>
              `).join('')
          }
        </div>

      </div>
    `;

    // เพิ่มสินค้า
    app.querySelector('#productForm').addEventListener(
      'submit',
      function(event) {
        event.preventDefault();

        const name = app.querySelector('#name').value.trim();
        const price = Number(app.querySelector('#price').value);
        const image = app.querySelector('#image').value.trim();

        if (!name || !image || price < 0 || !Number.isFinite(price)) {
          alert('กรุณากรอกข้อมูลให้ถูกต้อง');
          return;
        }

        products.push({
          id: Date.now(),
          name,
          price,
          image
        });

        localStorage.setItem('products', JSON.stringify(products));

        render();
        alert('เพิ่มสินค้าเรียบร้อยแล้ว');
      }
    );

    // ลบสินค้า
    app.querySelectorAll('[data-delete]').forEach(button => {
      button.addEventListener('click', function() {
        const id = Number(button.dataset.delete);

        if (confirm('ต้องการลบสินค้านี้หรือไม่?')) {
          products = products.filter(p => p.id !== id);

          localStorage.setItem('products', JSON.stringify(products));

          render();
        }
      });
    });
  }

  render();
}
