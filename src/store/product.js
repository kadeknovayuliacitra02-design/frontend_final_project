
import axios from "axios"


export default {
    namespaced: true,

    state() {
        return {
            products: [],
            favoriteProducts: [],
            cartProducts: [],
            selectedProduct: {},
            transactionHistory: []
        }


    },
    mutations: {
        setProductsData(state, payload) {
            state.products = payload
        },
        setProductDetail(state, payload) {
            state.selectedProduct = payload
        },
        addProductCart(state, payload) {
            if (state.cartProducts.filter((item) => item.id == payload.id).length > 0) {
                state.cartProducts.find((item) => item.id == payload.id).qty++
            } else {
                payload.qty = 1
                state.cartProducts.push(payload)
            }
        },
        addFavoriteProduct(state, payload) {
            state.favoriteProducts.push(payload)
        },
        removeProduct(state, payload) {
            state.cartProducts = state.cartProducts.filter(p => p.id !== payload)
        },
        incrementQty(state, payload) {
            const product = state.cartProducts.find(p => p.id === payload)
            if (product) {
                product.qty++
            }
        },
        decrementQty(state, payload) {
            const product = state.cartProducts.find(p => p.id === payload)
            if (product && product.qty > 1) {
                product.qty--
            }
        },
        addTransaction(state, payload) {
            state.transactionHistory = payload
            console.log(state.transactionHistory)
        },
        clearCart(state) {
            state.cartProducts = []
        }
    },

    actions: {
        async getProductsData({ commit }) {
            try {
                const { data } = await axios.get("https://final-exam-17ecb-default-rtdb.firebaseio.com/products.json")

                const arr = []
                for (let key in data) {
                    if (data[key]) {
                        arr.push({ id: key, ...data[key] })
                    }
                }
                commit("setProductsData", arr)
            } catch (err) {
                console.log(err)
            }
        },
        async getProductDetail({ commit }, payload) {
            try {
                const { data } = await axios.get(
                    `https://final-exam-17ecb-default-rtdb.firebaseio.com/products/${payload}.json`
                )
                commit("setProductDetail", data)

            } catch (err) {
                console.log(err)
            }
        },
        removeProduct({ commit }, payload) {
            commit('removeProduct', payload)
        },
        incrementQty({ commit }, payload) {
            commit('incrementQty', payload)
        },
        decrementQty({ commit }, payload) {
            commit('decrementQty', payload)
        }
    }
}

