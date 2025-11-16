<template>
    <div>
        <div v-if="favoriteProduct.length > 0">
            <div class="d-flex justify-content-between m-3">
                <h3>Favorite Items</h3>
                <div>
                    <div class="card" style="height: 32px; background-color: #FFFFFF;">
                        <div>
                            <p style="padding: 2px;">{{ totalItem }} Items</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div v-for="produk in favoriteProduct" :key="produk.id" class="col-2 col-lg-2 col-sm-3 position-relative"
                    style="padding-top: 12px; padding-bottom: 12px;">
                    <div class="card text-decoration-none" style="height: 370px; width: 180px;">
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
                    <div
                        class="position-absolute text-secondary bg-light px-2 py-1 rounded-circle top-0 end-0 m-4 like-icon">
                        <i class="fas fa-heart"></i>
                    </div>
                </div>
            </div>
        </div>
        <div v-else>
            <div class="d-flex justify-content-between m-3">
                <h3>Favorite Items</h3>
                <div>
                    <div class="card" style="height: 32px; background-color:#FFFFFF;">
                        <div>
                            <p class="m-1">You don’t have any favorite item yet</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="text-center">
                <img src="../../assets/images/favorite.png" alt="favorite">
                <h3>No favorite items yet</h3>
                <p>When add item to favorite, the item will appear on the favorite list.</p>
                <RouterLink to="/allproducts"> <button type="button" class="btn btn-primary mt-3"
                        style="color: white; width: 275px;">Find Products</button> </RouterLink>
            </div>

        </div>
    </div>
</template>
<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';




const store = useStore()
const favoriteProduct = computed(() => {
    return store.state.product.favoriteProducts
})

//  const totalItem = computed(() => {
//     return favoriteProductProducts.value.reduce((accumulator, produk) => accumulator + produk.qty, 0);
// })

</script>