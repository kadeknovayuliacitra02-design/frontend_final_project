<template>
    <div class="row mt-3 d-flex">
        <div class="col-9">
            <div class="container-fluid">
                <div class="card p-2">
                    <div>
                        <p>Order</p>
                        <div v-for="produk in cartProducts" :key="produk.id" class="mt-3">
                            <div class="d-flex">
                                <div>
                                    <img :src="produk.imageLink" alt="all cloath" class="me-3 cartImage">
                                </div>
                                <div style="width: 100%;">
                                    <div class="d-flex justify-content-between">
                                        <p>{{ produk.productName }}</p>
                                        <b>x{{produk.qty}}</b>
                                    </div>
                                    <p>{{ produk.size }}</p>
                                    <b>Rp.{{ produk.price }}</b>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="container-fluid mt-3">
                <div class="card p-2" style="height: 150px;">
                    <p>Address</p>
                    <div class="container-fluid card p-2">
                        <div class="d-flex">
                            <div class=" del-notif"> 
                                 <i class="fa-solid fa-location-dot fs-4 m-adress" ></i>
                            </div>
                            <div style="margin-left: 55px;">
                                <b>PT.Timedoor Indonesia</b>
                                <p>Jl. Tukad Yeh Aya IX No.46, Renon, Denpasar Selatan, Kota Denpasar, Bali 80226</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="container-fluid mt-3">
                <div class="card p-2" style="height: 180px;">
                    <p>Delivery Details</p>
                    <div class="container-fluid card p-2">
                        <div class="d-flex">
                            <div class="del-notif">
                                <i class="fa-solid fa-square-check p-2 fs-4 m-del"></i>
                            </div>
                            <div style="margin-left: 55px;">
                                <b>Fedex Express Shipping</b>
                                <p>Shipping</p>
                                <div>
                                    <i class="fa-solid fa-clock p-2" style="color: #757575;"></i>
                                    Home delivery in 1-3 working days
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="container-fluid mt-3">
                <div class="card p-2">
                    <p>Payment</p>
                    <div class="container-fluid card p-2">
                        <div class="d-flex">
                            <i class="fa-brands fa-cc-visa p-2 fs-3" style="color: #00579F;"></i>
                            <div>
                                <b>0819283210323</b>
                                <p>23/12 123</p>
                                <div>
                                    <i class="fa-solid fa-credit-card p-2" style="color: #757575;"></i>
                                    Jack Daniel Arya
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3">
            <div class="container-fluid" style="padding-top: 20px; padding-bottom: 12px;">
                <div class="card position-relative" id="cart">
                    <div class="card-body p-3" style="height: 300px;">
                        <p class=" mb-0" style="padding-right: 65px;">Order Sumary</p>
                        <div class="d-flex mt-2 justify-content-between">
                            <p style="padding-right: 65px;">Order</p>
                            <p>Rp.{{totalSum}}</p>
                        </div>
                        <div class="d-flex justify-content-between">
                            <p style="padding-right: 65px;">Protection Fee</p>
                            <p>Rp.{{ protectionFee }}</p>
                        </div>
                        <div class="d-flex justify-content-between">
                            <p style="padding-right: 65px;">Shipping</p>
                            <p>Rp.{{totalShip}}</p>
                        </div>
                        <hr>
                        <div class="d-flex justify-content-between">
                            <b>Total to pay</b>
                            <p>Rp.{{ totalPay }}</p>
                        </div>
                        <button type="button" class="btn btn-primary w-100 mt-3" style="color: white;"
                            @click="modalOrder()">Order
                            Now</button>
                    </div>
                    <div class="position-absolute text-danger bg-light px-2 py-1 rounded-circle end-0 m-2">
                    </div>
                </div>
            </div>
        </div>
        <div>
        </div>

        <div class="modal" tabindex="-1" id="modalOrder" ref="orderModal">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="container-fluid py-5" style="background-color: #f5f5f5;">
                        <div class="p-5 m-auto login-form">
                            <div class="text-center">
                                <img src="../../assets/images/payment-success.png" alt="send">
                                <h3>Order #ORD-89123-823 placed successfully</h3>
                                <p>Thank you for do online shopping at Vintage. You can track and see your order on
                                    transaction
                                    history menu.</p>
                                <button type="button" class="btn btn-outline-primary"
                                    style="width: 305px; color: #009499;" @click="home()">Continue
                                    Shopping</button>
                                <button type="button" class="btn btn-primary mt-2" style="width: 305px; color: white;"
                                    @click="history()">Go to History
                                    transaction</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>
<script setup>
import { Modal } from 'bootstrap';
import { computed } from 'vue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

const router = useRouter()
const store = useStore()

const cartProducts = computed(() => {
    return store.state.product.cartProducts
})

const orderModal = ref(null)
let modalOrderInstance = null
onMounted(() => {
    modalOrderInstance = new Modal(orderModal.value, {
        keyboard: false,
    })
})
const modalOrder = () => {
    store.commit("product/addTransaction",cartProducts.value)
    store.commit("product/clearCart")
    modalOrderInstance.show()
}
const home = () => {
    modalOrderInstance.hide()
    router.push("/")
}
const history = () => {
    modalOrderInstance.hide()
    router.push("/user/transaction-history")
}
const totalSum = computed(() => {
    return cartProducts.value.reduce((accumulator, produk) => accumulator + produk.price * produk.qty, 0);
})

const totalShip = computed(() => {
    return cartProducts.value.reduce((accumulator, produk) => accumulator + produk.Shipping, 0);
})
const protectionFee = computed(()=> {
    return cartProducts.value.reduce((accumulator, produk) => accumulator + produk.protectionfee, 0);
})
const totalPay = computed(()=>{
    return totalSum.value+totalShip.value+protectionFee.value
})
</script>