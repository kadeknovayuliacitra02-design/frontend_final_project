<template>
    <div class="row mt-3 d-flex">
        <div class="col-9">
            <div v-if="cartProducts.length > 0">
                <div class="d-flex justify-content-between m-3">
                <h3>Cart</h3>
                <div>
                    <div class="card" style="height: 32px; background-color: #FFFFFF;">
                        <div>
                            <p v-if="cartProducts.length > 1" style="padding: 2px;">{{ totalCart }} Items</p>
                            <p v-else style="padding: 2px;">{{ totalCart }} Item</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="container-fluid">
                <div style="height: 32px; background-color: #F5F5F5;">
                    <div>
                        <i class="fa-solid fa-location-dot p-2"></i>Shipping to <b>kuta,Badung</b>
                    </div>
                </div>
            </div>
            </div>
            <div v-if="cartProducts.length == 0">
                <div class="d-flex justify-content-between m-3">
                    <h3>Cart</h3>
                    <div>
                        <div class="card" style="height: 32px; background-color: #FFFFFF;">
                            <div>
                                <p style="padding: 2px;">You don’t have any item yet</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-center">
                    <img src="../../assets/images/shopping-cart.png" alt="cartlogo">
                    <h3>Your cart still empty</h3>
                    <p>Find your favorite items and add to cart before check out.</p>
                    <router-link to="allProducts"><button type="button" class="btn btn-primary mt-3" style="color: white;">Find
                        Products</button></router-link>
                </div>
            </div>
            <div v-else v-for="produk in cartProducts" :key="produk.id" class="container-fluid mt2">
                <div class="card p-2" style="height: 160px;">
                    <div>
                        <div class="d-flex">
                            <div>
                                <img :src="produk.imageLink" alt="all cloath" class="me-3 cartImage ">
                            </div>
                            <div>
                                <p>{{ produk.productName }}</p>
                                <p>{{ produk.size }}</p>
                                <b>Rp.{{ produk.price }}</b>
                            </div>
                        </div>
                        <div class="d-flex justify-content-between">
                            <b style="color: red; cursor: pointer;" @click="removeProduct(produk.id)">Remove</b>
                            <div class="d-flex">
                                <div>
                                    <button type="button"
                                        @click="store.dispatch('product/decrementQty', produk.id)">-</button>
                                </div>
                                <div class="card" style="width: 23px; height: 23px;">
                                    <input type="text" v-model="produk.qty">
                                </div>
                                <div class="card">
                                    <button type="button"
                                        @click="store.dispatch('product/incrementQty', produk.id)">+</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-12">
                    <div class="row">
                        <h4 class="mt-3">Other Products</h4>
                        <div v-for="produk in popularItems" :key="produk.id" class="col-3 position-relative"
                            style="padding-top: 12px; padding-bottom: 12px;">
                            <div class="card text-decoration-none" style="height: 350px; width: 225px;">
                                <img :src="produk.imageLink" class="card-img-top" alt="Food" height="240" width="285"
                                    style="object-fit: cover" />
                                <div class="card-body" style="color: #0a0a0a">
                                    <p class="mb-0" style="color: #0D6B6F">Rp.{{produk.price  }}</p>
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
                            <div
                                class="position-absolute text-secondary bg-light px-2 py-1 rounded-circle top-0 end-0 m-4 like-icon">
                                <i class="fas fa-heart"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3">
            <div class="container-fluid" style="padding-top: 20px; padding-bottom: 12px;">
                <div class="card position-relative" id="cart">
                    <div class="card-body p-3" style="height: 190px;">
                        <div class="mb-2 d-flex justify-content-between">
                            <h5 class=" mb-0">Order Sumary</h5>
                            <h5>Rp.{{ totalSum }}</h5>
                        </div>
                        <div class="d-flex justify-content-between">
                            <p v-if="cartProducts.length > 1">{{ totalItem }} items</p>
                            <p v-else>{{ totalItem }} Item</p>
                            <p>Not include shipping fee</p>
                        </div>
                        <router-link v-if="cartProducts.length > 0" to="/order"> <button type="button"
                                class="btn btn-primary w-100 mt-3" style="color: white;">Checkout</button>
                        </router-link>
                        <button v-else type="button" class="btn btn-secondary w-100 mt-3"
                            style="color: white;">Checkout</button>

                    </div>
                    <div class="position-absolute text-danger bg-light px-2 py-1 rounded-circle end-0 m-2">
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
const cartProducts = computed(() => {
    return store.state.product.cartProducts
})

const productList = computed (() => {
return store.state.product.products
})

const popularItems = computed(() => {
  return productList.value.slice().sort((a, b) => b.like - a.like).slice(0, 8);
})


const totalSum = computed(() => {
    return cartProducts.value.reduce((accumulator, produk) => accumulator + produk.price * produk.qty, 0);
})
const totalItem = computed(() => {
    return cartProducts.value.reduce((accumulator, produk) => accumulator + produk.qty, 0);
})
const totalCart = computed(() => {
    return cartProducts.value.length
})

function removeProduct(payload) {
    store.dispatch('product/removeProduct', payload)
}
</script>
