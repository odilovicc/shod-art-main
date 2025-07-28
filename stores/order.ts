import { useApi } from "~/composable/api";
import type { IAnyObject } from "~/types/helpers";

export const useOrderStore = defineStore('order', () => {

    const productStore = useProductStore()
    const {userCart} = storeToRefs(productStore)
    const {fetchDataClient} = useApi()

    function onCreateOrder(fields: IAnyObject) {
        return new Promise((res, rej) => {
            const el = {
                products: userCart.value,
                customerName: fields.name,
                customerPhoneNumber: fields.phoneNumber,
                customerAddress: fields.location,
                orderType: fields.paymentMethod.value,
                orderResponsible: null
            }

            fetchDataClient('/orders/', el, "POST")
                .then((data) => {
                    res(data)
                    console.log(data)
                })
                .catch((err) => {
                    console.log(err)
                    rej(err)
                })

        })
    }


    return {
        onCreateOrder
    }
})