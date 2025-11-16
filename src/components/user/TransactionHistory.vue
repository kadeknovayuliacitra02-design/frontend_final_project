<template>
  <div>
    <div v-if="transactionHistory.length > 0" class="d-flex justify-content-center">
      <div class="container-md card m-5 p-3 mt-1" style=" width: 728px;">
        <p>My Order</p>
        <div v-for="produk in transactionHistory" :key="produk.id" class="container-fluid card p-2 mt-3">
          <div class="d-flex">
            <img src="../../assets/images/bag1.png" alt="bagshoope" style="height: 20px; width: 25px;" class="pe-2">
            <div>
              <div class="d-flex">
                <b class="me-3">Shooping</b>
                <p class="me-3">order date</p>
                <div class="bdone me-3">done</div>
                <p class="me-3">no:order</p>
              </div>
              <div>
                <div class="d-flex">
                  <div>
                    <img :src="produk.imageLink" alt="all cloath" class="me-3 cartImage ">
                  </div>
                  <div>
                    <b>{{produk.productName}}</b>
                    <div class="d-flex">
                      <p class="pe-2">{{ produk.qty }} product</p>
                      <p class="pe-2">x</p>
                      <p>Rp.{{produk.price}}</p>
                    </div>
                    <p> {{produk.size}}</p>
                  </div>
                  <hr class="vertical_h" style="margin-top: 10px;">
                  <div>
                    <p style="margin-top: 7px;">Total Price</p>
                    <h6 style="margin-top: -17px;"> Rp.{{ produk.qty * produk.price }}</h6>
                  </div>
                </div>
                <p>+ 2 more Products</p>
                <hr width="650">
                <div class="d-flex justify-content-end">
                  <button type="button" class="btn btn-primary mt-2" style="color: white;">Buy Again</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="d-flex justify-content-center">
      <div class="container-md card m-5 p-3 mt-1" style=" height: 365px; width: 728px;">
        <p>My Order</p>
        <div class="text-center">
          <img class="bag" src="../../assets/images/bag-2.png" alt="bag">
          <h3>No orders yet</h3>
          <p>When you buy an item, your order about it will appear here.</p>
          <router-link to="/allproducts"><button type="button" class="btn btn-primary mt-3" style="color: white; width: 200px;">Shop Now</button></router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';



const store = useStore()
const transactionHistory = computed(() => {
  return store.state.product.transactionHistory
})

</script>
