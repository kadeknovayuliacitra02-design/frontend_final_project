<template>
    <div class="row">
        <div class="row container mt-3 d-flex">
            <div class="card p-2 w-100 m-2">
                <p>Edit profile</p>
                <div class="d-flex justify-content-between me-3 align-items-center">
                    <p class="fw-bold">Photo</p>
                    <div class="d-flex me-3 align-items-center">
                        <div class="card-rounded fs-2 back-notif">
                            <i class="fa-solid fa-user icon-user"></i>
                        </div>
                        <div>
                            <button type="button" class="btn btn-secondary user me-3 ms-3">Choose</button>
                        </div>
                        <p class="me-3 mb-0">jpg, jpeg,or png, 1 mb max.</p>
                        <div class="ms-5">
                            <i class="fa-regular fa-trash-can"></i>
                        </div>
                    </div>
                </div>
                <hr>
                <div>
                    <BaseInput type="text" identity="fullname" placeholder="enter your fullname" label="Fullname" v-model="dataProfile.fullname">
                    </BaseInput>
                </div>
                <div class="mt-3">
                    <BaseInput type="text" identity="username" placeholder="enter your username" label="Username" v-model="dataProfile.username">
                    </BaseInput>
                </div>
                <div class="mt-3">
                    <BaseInput type="email" identity="email" placeholder="enter your email" label="Email" v-model="dataProfile.email"></BaseInput>
                </div>
                <div class="d-flex justify-content-end">
                    <button type="button" class="btn btn-primary col-2 mt-2" style="color: white;">Update Profile</button>
                </div>
            </div>
        </div>
    </div>


</template>
<script setup>
import Cookies from 'js-cookie';
import BaseInput from '../ui/BaseInput.vue';
import { useStore } from 'vuex';
import { computed, reactive, } from 'vue';

const store = useStore()
const userId = Cookies.get("UID")
const userData = computed(() => {
    return store.state.auth.userLogin
})

const getUserData = async () => {
    await store.dispatch("auth/getUser", userId)
    dataProfile.email = userData.value.email
    dataProfile.fullname = userData.value.fullname
    dataProfile.username = userData.value.username
}
const dataProfile = reactive({
    fullname: "",
    username: "",
    email: ""
}
)
getUserData()

</script>