
export function homepage() {
  document.querySelector('#app').innerHTML = `
    <!-- พื้นหลังทั้งหน้า -->
    
<div
  class="min-h-screen bg-cover bg-center bg-fixed"
  style="
    background-image:
      linear-gradient(
        rgba(255,255,255,0.35),
        rgba(255,255,255,0.35)
      ),
      url('/images/111.jpg');"
    >

      <!-- ชื่อร้าน -->
      <div class="py-16 text-center">

        <h1 class="text-4xl font-bold text-green-800">
          🌿 Green Garden
        </h1>

        <p class="mt-2 text-gray-700">
          ร้านจำหน่ายต้นไม้และเพิ่มพื้นที่สีเขียวให้บ้านของคุณ
        </p>

      </div>

      <!-- สินค้าแนะนำ -->
      <div class="px-5 pb-8">

        <h2 class="text-xl font-bold text-green-800 mb-4">
          🌿 สินค้าแนะนำ
        </h2>

        <div class="grid grid-cols-2 gap-4">

          <!-- สินค้า 1 -->
          <div class="bg-white/90 rounded-xl overflow-hidden shadow">

            <img
              src="/images/1.jpg"
              alt="มอนสเตอร่า"
              class="w-full h-36 object-contain bg-white p-2"
            >

            <div class="p-3">
              <h3 class="font-bold">มอนสเตอร่า</h3>
              <p class="text-green-700">150 บาท</p>
            </div>

          </div>

          <!-- สินค้า 2 -->
          <div class="bg-white/90 rounded-xl overflow-hidden shadow">

            <img
              src="/images/2.jpg"
              alt="กระบองเพชร"
              class="w-full h-36 object-contain bg-white p-2"
            >

            <div class="p-3">
              <h3 class="font-bold">กระบองเพชร</h3>
              <p class="text-green-700">50 บาท</p>
            </div>

          </div>

        </div>

        <!-- ดูสินค้าทั้งหมด -->
        <a
          href="#/products"
          class="block text-center mt-5 text-green-800 font-bold"
        >
          ดูสินค้าทั้งหมด →
        </a>

      </div>

      <!-- เกี่ยวกับร้าน -->
      <div class="bg-green-800/95 text-white p-6 text-center">

        <h2 class="text-xl font-bold">
          เกี่ยวกับ Green Garden
        </h2>

        <p class="mt-3 text-sm text-green-100">
          ร้านจำหน่ายต้นไม้สวย ๆ สำหรับตกแต่งบ้าน
          และเพิ่มพื้นที่สีเขียวให้กับทุกพื้นที่
        </p>

      </div>

    </div>
  `
}
