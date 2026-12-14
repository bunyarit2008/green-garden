
export function profilepage() {
  document.querySelector('#app').innerHTML = `
    <div class="bg-green-50 min-h-screen p-6">

    <h1 class="text-3xl font-bold text-green-800 text-center">
     🌿 Green Garden
    </h1>

    <p class="text-center mt-2 text-gray-600">
     จำหน่ายต้นไม้สวยๆจ้าาา
    </p>

      <h2 class="text-xl font-bold mt-8 mb-4">
        สินค้า
      </h2>

      <div class="grid grid-cols-2 gap-4">

        <!-- สินค้า 1 -->
        <div class="w-[94%] justify-self-center bg-white rounded-xl shadow overflow-hidden">
          <div class="h-36 p-1 flex items-center justify-center">
            <img
              src="/images/1.jpg"
              alt="มอนสเตอร่า"
              class="w-full h-full object-contain"
            >
          </div>
          <div class="p-2">
            <h3 class="font-bold">มอนสเตอร่า</h3>
            <p class="text-green-700">ราคา 150 บาท</p>
          </div>
        </div>

        <!-- สินค้า 2 -->
        <div class="w-[94%] justify-self-center bg-white rounded-xl shadow overflow-hidden">
          <div class="h-36 p-1 flex items-center justify-center">
            <img
              src="/images/2.jpg"
              alt="กระบองเพชร"
              class="w-full h-full object-contain"
            >
          </div>
          <div class="p-2">
            <h3 class="font-bold">กระบองเพชร</h3>
            <p class="text-green-700">ราคา 50 บาท</p>
          </div>
        </div>

        <!-- สินค้า 3 -->
        <div class="w-[94%] justify-self-center bg-white rounded-xl shadow overflow-hidden">
          <div class="h-36 p-1 flex items-center justify-center">
            <img
              src="/images/3.jpg"
              alt="ต้นลิ้นมังกร"
              class="w-full h-full object-contain"
            >
          </div>
          <div class="p-2">
            <h3 class="font-bold">ต้นไทรเกาหลี</h3>
            <p class="text-green-700">ราคา 100 บาท</p>
          </div>
        </div>

      </div>

      <a href="#/"
        class="mt-6 inline-block bg-green-700
        px-6 py-3 rounded-lg text-white">
        กลับหน้าแรก
      </a>

    </div>
  `
}
