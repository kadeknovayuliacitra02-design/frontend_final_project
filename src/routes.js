import Cookies from "js-cookie"
import AllProducts from "./components/pages/AllProducts.vue"
import DetailProduct from "./components/pages/DetailProduct.vue"
import HomePage from "./components/pages/HomePage.vue"
import LoginPage from "./components/pages/LoginPage.vue"
import SignupPage from "./components/pages/SignupPage.vue"
import UserPage from "./components/pages/UserPage.vue"
import { store } from "./store"
import CartPage from "./components/pages/CartPage.vue"
import OrderConfirmation from "./components/pages/OrderConfirmation.vue"
import FavoritePage from "./components/pages/FavoritePage.vue"
import TransactionHistory from "./components/user/TransactionHistory.vue"

const checkAuth = () => {
  const jwtCookie = Cookies.get("jwt");
  const expirationDate = Cookies.get("tokenExpirationDate");
  const userId = Cookies.get("UID")
  if (jwtCookie) {
    if (new Date().getTime() < +expirationDate) {
      store.commit("auth/setToken", {
        idToken: jwtCookie,
        expiresIn: expirationDate,
      });
      store.dispatch("auth/getUser", userId);
      return true;
    } else {
      store.commit("auth/setUserLogout");
      return false;

    }
  } else {
    return false;
  }
}

const routes = [
    { path: "/", name: "home", component: HomePage, beforeEnter: (to, from, next) => {
    checkAuth() ? next() : next({name: "login"}) }},
     
    { path: "/signup", name: "signup", component: SignupPage },
    { path: "/login", name: "login", component: LoginPage },
    { path: "/detail/:id", name: "detail", component: DetailProduct},
    { path: "/allproducts", name:"allproducts", component: AllProducts},
    { path: "/cart", name: "cart", component: CartPage},
    { path: "/user/:component", name: "user", component:UserPage},
    { path: "/order", name: "order", component: OrderConfirmation},
    { path: "/favorite", name:"favorite", component: FavoritePage},
    { path: "/history", name: "history", component: TransactionHistory}
]


export default routes