
import './style.css'
import { homepage } from './page/home.js'
import { profilepage } from './page/products.js'
import { cartpage } from './page/cart.js'
import { adminpage } from './page/admin.js'

function render() {
  const path = window.location.hash

  if (path === '' || path === '#/') {
    homepage()
  } else if (path === '#/products') {
    profilepage()
  } else if (path === '#/cart') {
    cartpage()
  } else if (path === '#/admin') {
    adminpage()
  }
}

window.addEventListener('hashchange', render)
render()
