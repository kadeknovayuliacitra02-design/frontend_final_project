<template>
  <div class="row fw-semibold d-flex text-decoration-none" style="text-align: right">
    <div class=" col-3 header__signup fw-semibold d-flex align-items-center text-decoration-none">
      <router-link to="/cart" class="position-relative me-1" style="margin-left: 5px; margin-top: 3px;"> <i
          class="fa-solid fa-cart-shopping  me-2 icon"></i><span v-if="productCarts.length > 0" class="badge-notif">{{
            productCarts.length }}</span> </router-link>
      <router-link to="/favorite" class="position-relative me-1"><i class="fa-solid fa-heart me-2 icon"></i><span
          v-if="favoriteProduct.length > 0" class="badge-notif">{{ favoriteProduct.length }}</span></router-link>
    </div>
    <div class="col-3">
      <ul class="navbar-nav">
        <li class="nav-item dropdown">
          <p class="nav-link dropdown-toggle nav-p" href="#" role="button" data-bs-toggle="dropdown">
            <img :src="profile" alt="P" class="rounded-circle profile-notif"
              style="object-fit: cover" />
          </p>
          <ul class="dropdown-menu">
            <router-link to="/user/profile-detail" style="text-decoration: none;">
              <li class="dropdown-item"><i class="fa-regular fa-user me-1"></i>Profile</li>
            </router-link>
            <li class="dropdown-item" style="cursor: pointer;"> <i class="fa-solid fa-file-invoice me-1"></i>Cart </li>
            <li>
              <hr class="dropdown-divider" />
            </li>
            <li class="dropdown-item" style="color: red; cursor: pointer;" @click="triggerModalLogout()"><i
                class="fa-solid fa-right-from-bracket me-1"></i>Logout</li>
          </ul>
        </li>
      </ul>
    </div>
    <div>

      <div class="modal" tabindex="-1" id="modalLogout" ref="logoutModal">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header align-items-centerr d-flex">
              <h5 class="modal-title">Logout</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <p>Are you sure want to logout from Vintage?</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" style="background-color: #EDEDED; color: black;"
                data-bs-dismiss="modal">Close</button>
              <button type="button" class="btn btn-primary" @click="logout"
                style="background-color: red; color: white;">Logout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>
<script setup>
/* eslint-disable */
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
// window.bootstrap = require('bootstrap/dist/js/bootstrap.bundle.js');
import { Modal } from 'bootstrap';
import product from '@/store/product';
const logoutModal = ref(null)
const store = useStore()
const router = useRouter()
let modalInstance = null
onMounted(() => {
  modalInstance = new Modal(logoutModal.value, {
    keyboard: false,
  })
})
const logout = () => {
  store.commit("auth/setUserLogout")
  modalInstance.hide()
  router.push("/login")
}

const triggerModalLogout = () => {
  modalInstance.show()
}

const productCarts = computed(() => {
  return store.state.product.cartProducts
})
const favoriteProduct = computed(() => {
  return store.state.product.favoriteProducts
})
</script>