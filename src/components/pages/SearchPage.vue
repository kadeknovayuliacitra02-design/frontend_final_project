<template>
    <div>
        <WebHeader @search="filterProducts" @reset="resetSearch" ref="headerRef"></WebHeader>
        <div v-if="filteredProducts.length === 0">
            <div class="d-flex justify-content-between m-3">
                <h3>Item</h3>
                <div>
                    <div class="card" style="height: 32px; background-color: #FFFFFF;">
                        <div>
                            <p style="padding: 2px;">Name of Product</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="text-center">
                <img src="../../assets/images/bag-cross.png" alt="bag">
                <h3>Product not found</h3>
                <p>We cannot find what you looking for, try to use other keywords or reset keyword.</p>
                <button type="button" class="btn btn-primary mt-3" style="color: white;" @click="resetSearch">
                    Reset Keyword
                </button>
            </div>
        </div>
    </div>

</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import WebHeader from '../header/WebHeader.vue';
import { store } from '@/store';

const searchProduct = computed(() => {
    return store.state.product.products
})
const searchQuery = ref('')

const filteredProducts = computed(() => {
    if (!searchQuery.value) return searchProduct.value
    return searchProduct.value.filter(product =>
        product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
})

const filterProducts = (query: string) => {
    searchQuery.value = query
}

const resetSearch = () => {
    searchQuery.value = ''
}
</script>