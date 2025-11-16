<template>
    <div class="all__products-product row g-1">
        <h3>Items</h3>
        <div v-for="produk in products" :key="produk.id" class="col-2 col-lg-2 col-sm-3 position-relative"
            style="padding-top: 12px; padding-bottom: 12px;">
            <div class="card text-decoration-none" style="height: 370px; width: 189px;">
                <img :src="produk.imageLink"  alt="cloths" class="card-img-top" height="240" width="285" style="object-fit: cover" />
                <div class="card-body" style="color: #0a0a0a">
                    <h5 class="mb-0" style="color: #0D6B6F">Rp.{{ produk.price }}</h5>
                    <router-link class="routes-p" to="/detail">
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
    </div>
</template>
<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore()

const products = computed (() => {
return store.state.product.products
})

</script>