<template>
    <div id="bgheader">
        <div class="container-fluid" style="padding-top: 20px; padding-bottom: 12px;">
            <div class="card position-relative" id="cardshop">
                <div class="card-body p-3" style="height: 190px;">
                    <div class="mb-2">
                        <h2 class=" mb-0">Ready to declutter your closet?</h2>
                    </div>
                    <RouterLink to="/allproducts"><button type="button" class="btn btn-primary w-100 mt-3" style="color: white;">Shop now</button></RouterLink>
                </div>
                <div class="position-absolute text-danger bg-light px-2 py-1 rounded-circle end-0 m-2">
                </div>
            </div>
        </div>
    </div><i class="fa-light fa-eye"></i>
    <div class="container-md my-5 py-5">
        <div class="all__product text-left">
            <div class="justify-content-between d-flex">
                <h3 style="margin-top: -103px;">Popular item</h3>
                <p style="margin-top: -93px; color: #009499; margin-right: 15px;">See All</p>
            </div>
            <div style="margin-top: -63px;">
                <ProductList :products="productList"></ProductList>
            </div>
        </div>
    </div>
</template>
<script setup>
import { computed } from 'vue';
import ProductList from '../recipe/ProductList.vue';
import { useStore } from 'vuex';

const store = useStore() 

const productList = computed (() => {
return store.state.product.products
})
const getPoducts =(() => {
    store.dispatch("product/getProductsData")
}) 
getPoducts()
</script>