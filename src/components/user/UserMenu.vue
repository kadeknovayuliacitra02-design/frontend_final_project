<template>
  <div class="col-lg-3 mb-4">
    <div class="list-group">
      <div>
        <div class="d-flex align-items-center">
          <h3>Settings</h3>
          <!-- <div class="ps-3">
            <p class="my-0 fs-5 fw-semibold">{{ userData.fullname }} {{ userData.username }}</p>
            <p class="my-0 fs-6 text-secondary">j{{ userData.email }}</p>
            <p class="my-0 fs-6 text-secondary">j{{ userData.email }}</p>
          </div> -->
        </div>
      </div>
      <div class=" user-menu mt-3"
      :class="{ active: activeMenu === 'profile-detail' }"
      @click="menuClicked('profile-detail')">
        Profile detail
      </div>
      <div class=" user-menu mt-3"
       :class="{ active: activeMenu === 'change-password' }"
      @click="menuClicked('change-password')">
        Change Password
      </div>
      <div class=" user-menu mt-3"
       :class="{ active: activeMenu === 'transaction-history' }"
      @click="menuClicked('transaction-history')">
        Transaction History
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'

/* eslint-disable */
const emit = defineEmits(['changeComponent'])
const activeMenu = ref('profile-detail') 
const menuClicked = option => {
    activeMenu.value = option
    emit ("changeComponent",option)
}
/* eslint-disable */
defineProps({
  userData: Object
})
</script>

<style scoped>
.user-menu:hover {
  cursor: pointer;
}

.active-color {
  color: #4c4ddc;
}

.inactive-color {
  color: #404040;
}
.user-menu.active {
  color: #010102;
  font-weight: bold;
}
</style>