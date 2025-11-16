<template>
  <div class="container-fluid py-5" style="background-color: #f5f5f5;">
    <div style="background-color: #ffffff; width: 400px; min-height: 100vh;" class="p-5 m-auto login-form">
      <div>
        <h2 class="mt-4">Log in to Vintage</h2>
        <p>Enter your details bellow.</p>
      </div>
      <form @submit.prevent="login">
        <div class="my-4">
          <BaseInput type="email" identity="email" placeholder="enter your email" label="Email" v-model="loginData.email">
          </BaseInput>
        </div>
        <div class="my-4">
          <BaseInput type="password" identity="password" placeholder="enter your password" label="Password" v-model="loginData.password">
          </BaseInput>
          <i class="fa-solid fa-eye position-absolute eyep"></i>
        </div>
      <button type="submit" class="btn btn-primary" style="width: 305px; color: white;">Continue</button>
      </form>
    </div>
  </div>
</template>


<script setup >
import { reactive } from 'vue';
import BaseInput from '../ui/BaseInput.vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';


const loginData = reactive ({
  email: "",
  password: "",
  isLogin: true
})

const store = useStore()
const router = useRouter()
const login = async () => {
  await store.dispatch("auth/getLoginData", loginData);
  router.push("/")
}
</script>