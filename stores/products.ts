import { useApi } from "~/composable/api";
import type { Product } from "~/types/helpers";

export const useProductStore = defineStore('product', () => {

    const {fetchDataClient} = useApi()

    function getProducts() {
        return new Promise((res, rej) => {
            fetchDataClient('/products', {}, "GET")
                .then((data) => res(data.data))
                .catch((err) => rej(err))
        })
    }


    return {
        getProducts
    }
})