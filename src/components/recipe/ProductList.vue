<template>
  <div class="product__list-product row g-1">
    <div v-for="produk in popularItems" :key="produk.id" class="col-2 col-lg-2 col-sm-3 position-relative"
      style="padding-top: 12px; padding-bottom: 12px;">
      <div class="card text-decoration-none" style="height: 370px; width: 170px;">
        <img :src="produk.imageLink" class="card-img-top" alt="cloths" height="240" width="285"
          style="object-fit: cover" />
        <div class="card-body" style="color: #0a0a0a">
          <h5 class="mb-0" style="color: #0D6B6F">Rp. {{ produk.price }} </h5>
          <router-link class="routes-p" :to="`/detail/${produk.id}`">
            <p>{{ produk.productName }}</p>
          </router-link>
          <div class="d-flex p-2 margin-love justify-content-between align-items-center">
            <p class="padding-love m-0">{{ produk.size }}</p>
            <div class="d-flex align-items-center">
              <i class="fas fa-heart"></i>
              <p class="m-0">{{ produk.like }}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="position-absolute text-secondary bg-light px-2 py-1 rounded-circle top-0 end-0 m-4 like-icon">
        <i class="fas fa-heart"></i>
      </div>
    </div>
    <div v-if="isHomePage" class="col-2 col-lg-2 col-sm-3 position-relative" style="padding-top: 12px; padding-bottom: 12px;">
      <div class="card text-decoration-none" style="height: 370px; width: 170px;">

        <div class="card-body" style="background-color: #EBFEFF">
          <router-link style="text-decoration: none;" to="/allproducts">
            <h5 style="color: #009499; margin-top: 125px;" class="text-center p-3">See All Products</h5>
          </router-link>

          <div class="h-50">
          </div>
        </div>
      </div>
    </div>
    <div>

    </div>
    <div v-if="isHomePage" class="container-md my-4">
      <div class="shop_by_brand">
        <h3>Shop by brand</h3>
      </div>
      <div class="shop_by_brand d-flex mb-3">
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-outlined">
          <label class=" btn btn-category" for="btn-check-outlined">
            Vans</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-2-outlined">
          <label class=" btn btn-category" for="btn-check-2-outlined">
            Boho</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-3-outlined">
          <label class=" btn btn-category" for="btn-check-3-outlined">
            Manggo</label>
        </div>

        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-4-outlined">
          <label class=" btn btn-category" for="btn-check-4-outlined">
            Reebok</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-5-outlined">
          <label class=" btn btn-category" for="btn-check-5-outlined">
            Convers</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-6-outlined">
          <label class=" btn btn-category" for="btn-check-6-outlined">
            Sandro</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-7-outlined">
          <label class=" btn btn-category" for="btn-check-7-outlined">
            Nike</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-8-outlined">
          <label class=" btn btn-category" for="btn-check-8-outlined">
            Addidas</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-9-outlined">
          <label class=" btn btn-category" for="btn-check-9-outlined">
            Dior</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-10-outlined">
          <label class=" btn btn-category" for="btn-check-10-outlined">
            Puma</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-11-outlined">
          <label class=" btn btn-category" for="btn-check-11-outlined">
            Zara</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-12-outlined">
          <label class=" btn btn-category" for="btn-check-12-outlined">
            Berska</label>
        </div>
        <div class="px-2 mb-2">
          <input type="checkbox" class="btn-check" id="btn-check-13-outlined">
          <label class=" btn btn-category" for="btn-check-13-outlined">
            American Eagle </label>
        </div>
      </div>
    </div>
    <div v-if="isHomePage" class="justify-content-between d-flex">
      <h3>New Products</h3>
      <p style=" color: #009499; margin-right: 15px;">See All</p>
    </div>
    <div v-if="isHomePage" class="d-flex">
      <div v-for="produk in newItems" :key="produk.id" class="col-2 col-lg-2 col-sm-3 position-relative"
        style="padding-top: 12px; padding-bottom: 12px;">
        <div class="card text-decoration-none" style="height: 370px; width: 170px;">
          <img :src="produk.imageLink" class="card-img-top" alt="cloths" height="240" width="285"
            style="object-fit: cover" />
          <div class="card-body" style="color: #0a0a0a">
            <h5 class="mb-0" style="color: #0D6B6F">Rp. {{ produk.price }} </h5>
            <router-link class="routes-p" :to="`/detail/${produk.id}`">
              <p>{{ produk.productName }}</p>
            </router-link>
            <div class="d-flex p-2 margin-love justify-content-between align-items-center">
              <p class="padding-love m-0">{{ produk.size }}</p>
              <div class="d-flex align-items-center">
                <i class="fas fa-heart"></i>
                <p class="m-0">{{ produk.like }}</p>
              </div>
            </div>
            <div class="h-50">
            </div>
          </div>
        </div>
        <div class="position-absolute text-secondary bg-light px-2 py-1 rounded-circle top-0 end-0 m-4 like-icon">
          <i class="fas fa-heart"></i>
        </div>
      </div>
      <div v-if="isHomePage" class="col-2 col-lg-2 col-sm-3 position-relative"
        style="padding-top: 12px; padding-bottom: 12px;">
        <div class="card text-decoration-none" style="height: 370px; width: 170px;">

          <div class="card-body" style="background-color: #EBFEFF">
            <h5 style="color: #009499; margin-top: 125px;" class="text-center p-3">See All Products</h5>

            <div class="h-50">
            </div>
          </div>
        </div>
      </div>
    </div>


  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
const store = useStore() 

// import BaseInput from '../ui/BaseInput.vue';
/* eslint-disable */
defineProps({
  products: {
    type: Array,
    required: true
  },
  isHomePage: {
    type: Boolean,
    default: true
  }
})



const productList = computed (() => {
return store.state.product.products
})

const popularItems = computed(() => {
  return productList.value.sort((a, b) => b.like - a.like).slice(0, 5);
})
const newItems = computed(() => {
  return productList.value.slice(0, 5);
})


</script>
