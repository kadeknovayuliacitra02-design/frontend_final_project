<template>
    <div class="container-md my-5 py-5">
        <div class="row">
            <user-menu :userData="userData" @changeComponent="$router.push($event)"></user-menu>
            <div class="col-lg-9">
                <component :is="component[getRoute]"></component>
            </div>
        </div>
    </div>
</template>

<script setup>
import UserMenu from '../user/UserMenu.vue';
import { useRoute } from 'vue-router';
import { computed } from 'vue';
import { useStore } from 'vuex';
import ProfileDetail from '../user/ProfileDetail.vue';
import ChangePassword from '../user/ChangePassword.vue';
import TransactionHistory from '../user/TransactionHistory.vue';


const route = useRoute()
const store = useStore()

const userData = computed(() => {
    return store.state.auth.userLogin
})

const component = {
    "profile-detail": ProfileDetail,
    "change-password": ChangePassword,
    "transaction-history": TransactionHistory
    
}
const getRoute = computed(() => {
    return route.params.component
})

</script>