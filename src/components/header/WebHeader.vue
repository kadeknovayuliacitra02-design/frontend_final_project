<template>
    <header class="bg-white py-3 border-bottom top-0 z-3">
        <div class="container-md d-flex justify-content-between align-items-center">
            <div class="d-flex align-items-center">
                <RouterLink to="/"><img src="../../assets/images/Logo Horizontal.png" alt="logo" width="140px"
                        height="36px"></RouterLink>
            </div>
            <div class="col-8 py-0 d-none d-sm-block m-2">
                <div class="header__searchbar input-group align-items-center border rounded-start-pill
                    rounded-end-pill">
                    <span class="px-2">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </span>
                    
                        <input type="text" v-model="searchText" @input="handleSearch"
                            class="form-control form-control-sm border-0 rounded-end-pill"
                            placeholder="Search Product" />


                </div>
                <div class="" v-if="searchText != ''">
                    <div :key="value.id" v-for="value in filterData">
                        <p class="card searchh">
                            {{ value.productName }}
                        </p>
                    </div>
                </div>
            </div>
            <div class="header__navbar row  align-items-center">
                <ProfileMenu v-if="isLogin" :user="userLogin" />

                <div v-else class="col-9 col-lg-9 col-sm-11 d-flex align-items-center">

                    <button type="button" class="btn btn-outline-primary me-1"><router-link class="routes-l"
                            to="/login">Login</router-link></button>
                    <button type="button" class="btn btn-primary" style="color: white;"><router-link class="routes-s"
                            to="/signup">Sign up</router-link></button>
                </div>
                <hr class="vertical" style="margin-top: -35px;">
                <div>
                    <ul class="navbar-nav en-nav" style="margin-bottom: -15px;">
                        <li class="nav-item dropdown">
                            <p class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                                style="margin-left: 40px;">
                                EN
                            </p>
                            <ul class="dropdown-menu">
                                <li class="dropdown-item" style="cursor: pointer;">English</li>
                                <li class="dropdown-item" style="cursor: pointer;"> Indonesia </li>
                                <li class="dropdown-item" style="cursor: pointer;">German</li>
                                <li class="dropdown-item" style=" cursor: pointer;">Rusian</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div class="col-5 d-block d-sm-none border-end text-end">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </div>
            </div>
        </div>
    </header>

</template>

<script setup>
import { useStore } from 'vuex';
import ProfileMenu from './ProfileMenu.vue';
import { computed } from 'vue';
import { ref } from 'vue';

/* eslint-disable */
const emit = defineEmits(['search'])
const store = useStore()
const searchText = ref('')

const handleSearch = () => {
    emit('search', searchText.value)
}
const filterData = computed(()=> {
    return store.state.product.products.filter((item) => {
        return item.productName.toLowerCase().includes(searchText.value.toLowerCase())
    })
})

const resetInput = () => {
    searchText.value = ''
    emit('search', '')
}
const isLogin = computed(() => {
    console.log(store.state.auth.isLogin)
    return store.state.auth.isLogin
})
const userLogin = computed(() => store.state.auth.userLogin)
</script>