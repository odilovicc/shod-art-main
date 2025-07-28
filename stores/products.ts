import { useApi } from "~/composable/api";
import type { Product } from "~/types/helpers";

export const useProductStore = defineStore('product', () => {

    const {fetchDataClient} = useApi()
    const userCart = ref<Product[]>([])

    function getProducts() {
        return new Promise((res, rej) => {
            fetchDataClient('/products', {}, "GET")
                .then((data) => res(data.data))
                .catch((err) => rej(err))
        })
    }

    function addToCart(el: Product) {
        userCart.value.push(el)
    }


    return {
        getProducts,
        userCart,
        addToCart
    }
})