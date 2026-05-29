import { defineStore } from 'pinia';
import { ref, reactive, computed } from 'vue';
import api from '../api';

export const useGlobalStore = defineStore('global', () => {

        const user = ref({
	    token: localStorage.getItem('token'),
	    email: "",
	    isAdmin: false
})


        async function getUserDetails(token) {
    if (!token) {
        user.value.token = "";
        user.value.email = "";
        user.value.isAdmin = false;
        return;
    }
    
    let { data } = await api.get('/users/details');
    
    // ↓ Add the guard here, right after the API call
    if (!data || !data.user) {
        console.error("Unexpected response structure:", data);
        return;
    }
    
    user.value.token = token;
    user.value.email = data.user.email;
    user.value.isAdmin = data.user.isAdmin;
}


       /* let userCart = reactive({
                items: [],
                totalAmount: 0,
        });
        const cartItemCount = computed(() => userCart.items?.length ?? 0)
        async function getUserCart() {
                try {
                        const res = await api.get('/cart/get-cart');
                        
                        
                        if (res.data.cart) {
                                userCart.items = res.data.cart.cartItems;
                                userCart.totalAmount = res.data.cart.totalPrice;
                        } else {
                                userCart.items = [];
                                userCart.totalAmount = 0;
                        }
                } catch (error) {
                        console.log(error);
                }
        }*/




        if (user.token) {
                getUserDetails(user.token);
        }
        return {
                user,
                getUserDetails
 
        }


})
state: () => ({
  showResetModal: false, 

})


