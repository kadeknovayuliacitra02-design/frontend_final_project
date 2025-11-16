<template>
    <main class="container">
        <div class="d-flex p-1 row">
            <div class="left col-6">
                <div class="d-flex col-12">
                    <img class="img-detail" :src="product.imageLink" alt="all cloath">
                </div>
            </div>
            <div class="right col-6 card">
                <div style="padding-top: 1px; padding-bottom: 10px;">
                    <div class="card-detail position-relative">
                        <div class="card-body">
                            <div class="d-flex justify-content-between">
                                <div class="h-5">
                                    <h4 class="fs-5 mb-0">Rp.{{ product.price }}</h4>
                                    <h6>{{ product.productName }}</h6>
                                </div>
                                <i @click="addFavoriteProduct()" class="fas fa-heart"></i>
                            </div>
                            <hr>
                            <p>Items Deskripsion</p>
                            <h6>size XL but seems like M looser fit has a view minor marks (picture)</h6>
                            <div class="d-flex justify-content-between">
                                <h6>Category</h6>
                                <p>{{ product.category }}</p>
                            </div>
                            <div class="d-flex justify-content-between">
                                <h6>Size</h6>
                                <p>{{ product.size }}</p>
                            </div>
                            <div class="d-flex justify-content-between">
                                <h6>Condition</h6>
                                <p>{{ product.Condition }}</p>
                            </div>
                            <div class="d-flex justify-content-between">
                                <h6>color</h6>
                                <p>{{ product.color }}</p>
                            </div>
                            <div class="d-flex justify-content-between">
                                <h6>Uploaded</h6>
                                <p>{{ product.Uploaded }}</p>
                            </div>
                            <div class="d-flex justify-content-between">
                                <h6>Shipping</h6>
                                <p>Rp.{{ product.Shipping }}</p>
                            </div>
                            <hr>
                            <div class="col-12 p-3 mt-6">
                                <button type="button" class="btn btn-primary col-12">Buy now</button>
                                <button type="button" class="btn btn-outline-primary col-12 mt-1"
                                    @click="addToCart()">Add to cart</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="modal" tabindex="-1" id="modalSuccessCart" ref="sucsessModal">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div style="background-color: #ffffff; width: 400px;" class="p-5 m-auto login-form">
                        <div class="text-center">
                            <img src="../../assets/images/cart.png" alt="send">
                            <h3>Product successfully added to cart</h3>
                            <p>“Vintage chicago cubs white” successfully added to cart. Check now on the cart or
                                continue
                                shopping.
                            </p>
                            <button type="button" class="btn btn-outline-primary" style="width: 305px; color: #009499;"
                                @click="home">Continue Shopping</button>
                           <button  @click="gotoChart" type="button" class="btn btn-primary mt-2"
                                    style="width: 305px; color: white;">Go to
                                    Cart</button>


                        </div>

                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-6">
                <div class="row">
                    <h4 class="mt-3">Other Products</h4>
                    <div v-for="produk in popularItems" :key="produk.id" class="col-3 position-relative"
                        style="padding-top: 12px; padding-bottom: 12px;">
                        <div class="card text-decoration-none" style="height: 355px; width: 135px;">
                            <img :src="produk.imageLink" class="card-img-top" alt="Food" height="240" width="285" style="object-fit: cover" />
                            <div class="card-body" style="color: #0a0a0a">
                                <p class="mb-0" style="color: #0D6B6F">Rp.{{ produk.price }}</p>
                                <router-link class="routes-p" :to="`/detail/${produk.id}`">
                                    <p>{{ produk.productName }}</p>
                                </router-link>
                                <div class="d-flex p-2 margin-love justify-content-between align-items-center">
                                    <p class="padding-love m-0">{{ produk.size }}</p>
                                    <div class="d-flex align-items-center">
                                        <i class="fas fa-heart"></i>
                                        <p class="m-0">{{ product.like }}</p>
                                    </div>
                                </div>
                                <div class="h-50">
                                </div>
                            </div>
                        </div>
                        <div
                            class="position-absolute text-secondary bg-light px-2 py-1 rounded-circle top-0 end-0 m-4 like-icon">
                            <i class="fas fa-heart"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>
<script setup>
/* eslint-disable */

import { ref, onMounted, computed } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useStore } from "vuex"
import { Modal } from 'bootstrap';

const router = useRouter()
const route = useRoute()
const store = useStore()
const sucsessModal = ref(null)
let modalSucsessInstance = null
onMounted(() => {
  modalSucsessInstance = new Modal(sucsessModal.value, {
    keyboard: false,
  })
})
const sucsess = () => {
   modalSucsessInstance.show()
}
const home = () => {
    modalSucsessInstance.hide()
    router.push('/')
}

const gotoChart = () => {
    console.log("fff")
    modalSucsessInstance.hide()
    router.push('/cart')
}


const product = computed(() => {
    return store.state.product.selectedProduct
})
onMounted(() => {
    const productId = route.params.id
    store.dispatch("product/getProductDetail", productId);

})
const addToCart = () => {
    store.commit("product/addProductCart", product.value);
    modalSucsessInstance.show()
}
const addFavoriteProduct = () => {
    store.commit("product/addFavoriteProduct", product.value)
}

const productList = computed (() => {
return store.state.product.products
})

const popularItems = computed(() => {
  return productList.value.sort((a, b) => b.like - a.like).slice(0, 8);
})
</script>