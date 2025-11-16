<template>
    <div>
        <div class="d-flex justify-content-center">
            <div class="container-md card m-5 p-3" style=" height: 615px; width: 465px;">
                <h3 class="login fw-semibold">Sign up</h3>
                <p>Enter your details below</p>
                <form class="mt-3" @submit.prevent="register">
                    <div>
                        <BaseInput type="text" identity="fullname" placeholder="enter your fullname" label="Fullname"
                            v-model="signupData.fullname"></BaseInput>
                    </div>
                    <div class="mt-3">
                        <BaseInput type="text" identity="username" placeholder="enter your username" label="Username"
                            v-model="signupData.username"></BaseInput>
                    </div>
                    <div class="mt-3">
                        <BaseInput type="email" identity="email" placeholder="enter your email" label="Email"
                            v-model="signupData.email"></BaseInput>
                    </div>
                    <div class="mt-3">
                        <div class="d-flex align-items-center row">
                            <BaseInput @keyup="passwordCheck" class="col-12" type="text" identity="password"
                                placeholder="enter your password" label="Password" v-model="signupData.password">
                            </BaseInput>
                            <div class="position-absolute" style="left: 410px; top:376px ;">
                                <i class="fa-solid fa-eye"></i>
                            </div>
                        </div>
                        <p class="text-danger mt-1 fw-medium" style="font-size: 11px;"
                            :style="{ display: passwordStatusDisplay }">
                            The password field must be at least 8 characters
                        </p>
                    </div>
                    <div class="mt-3">
                        <div class=" align-items-center justify-content-between row">
                            <BaseInput @keyup="confirmationPasswordCheck" class="col-12" type="text"
                                identity="conirmation password" placeholder="enter your confirmation password"
                                label="Confirmation Password" v-model="signupData.confirmationpassword"></BaseInput>
                            <div class="position-absolute" style="left: 410px; top: 452px;">
                                <i class="fa-solid fa-eye"></i>
                            </div>
                        </div>
                        <p class="text-danger mt-1 fw-medium" style="font-size: 11px;"
                            :style="{ display: confirmPasswordDoesNotMacth }">
                            The password confirmation does not match
                        </p>
                        <P class="text-success mt-1 fw-medium" style="font-size: 11px;"
                            :style="{ display: confirmPasswordMacth }">
                            The password confimation does match
                        </p>
                    </div>
                    <div class="mt-3">
                        <input type="checkbox" name="agree" value="ceklis">
                        By clicking sign up, i here by agree and consent to <span class="cs">Tren and Contition;</span>
                        i confirm if i has reaad <span class="cs">Privacy Policy</span>
                    </div>
                    <button type="submit" class="btn btn-primary mt-2 col-12" style="color: white;"
                        @click="showModal = true">Sign up</button>
                </form>
            </div>
        </div>
        <div class="modal" tabindex="-1" id="exampleModal">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div style="background-color: #ffffff; width: 400px;" class="p-5 m-auto login-form">
                        <div class="text-center">
                            <img src="../../assets/images/send.png" alt="send">
                            <h3>Successfully Register</h3>
                            <p>Thank you for register at vintage. Start find your favorite pre-loved product here.</p>
                            <a href="/"><button type="button" class="btn btn-primary"
                                    style="width: 305px; color: white;">Go to Home
                                    Page</button>
                            </a>

                        </div>

                    </div>
                </div>
            </div>
        </div>

    </div>


</template>

<script setup>
/* eslint-disable */
import { reactive, ref } from 'vue';
import BaseInput from '../ui/BaseInput.vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
window.bootstrap = require('bootstrap/dist/js/bootstrap.bundle.js');
const store = useStore()
const router = useRouter()
const signupData = reactive({
    fullname: "",
    username: "",
    email: "",
    password: "",
    confirmationpassword: "",
    isLogin: false,
    imageLink: "",
});
const passwordStatusDisplay = ref("none")
const confirmPasswordDoesNotMacth = ref("none")
const confirmPasswordMacth = ref("none")
const confirmationPasswordCheck = () => {
    console.log(signupData.confirmationpassword, signupData.password)
    if (signupData.confirmationpassword === "") {
        confirmPasswordDoesNotMacth.value = "none";
        confirmPasswordMacth.value = "none";
        return;
    }
    if (signupData.password !== signupData.confirmationpassword) {
        confirmPasswordDoesNotMacth.value = "block";
        confirmPasswordMacth.value = "none";
        return;
    }
    confirmPasswordDoesNotMacth.value = "none";
    confirmPasswordMacth.value = "block"
};
const passwordCheck = () => {
    console.log(signupData.password.length)
    if (signupData.password.length < 8) {
        passwordStatusDisplay.value = "block"
    } else {
        passwordStatusDisplay.value = "none"
    }
}
const register = async () => {
    if (
        signupData.password !== signupData.confirmationpassword ||
        signupData.password.length < 8
    ) {
        signupData.confirmationpassword = ""
        signupData.password = ""
        confirmPasswordDoesNotMacth.value = "none";
        confirmPasswordMacth.value = "none";
    } else {
        await store.dispatch("auth/getRegisterData", signupData);

        const modal = document.getElementById("exampleModal");
            document.body.appendChild(modal);

            var myModal = new bootstrap.Modal(modal, {
                keyboard: false,
            });  
        myModal.show()
    }
}

</script>