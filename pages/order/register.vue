<template>
    <div class="order-register-container">

        <div class="order-register-form-wrapper">
            <div class="order-register-form-container">
                <h1 class="order-register-form-title">Shod-Art</h1>
                <p class="order-register-form-description">Buyurtma berishdan oldin, ma`lumotlaringizni taqdim etishni
                    iltimos qilamiz.</p>

                <AppForm :fields="userInfoFields" :submit-action="onSubmitInfo" :form-loading="isOrderFormLoading">
                    <template #footer="{ submitAction, disabled, loading }">
                        <AppButton label="Keyingi bosqichga o'tish" :disabled="disabled" :loading="loading" @click="submitAction"
                            type="ui-primary" />
                    </template>
                </AppForm>
            </div>
        </div>

        <div class="order-register-cart-wrapper">
            <div class="order-register-cart-container">
                <!-- <img src="/images/registerOrderSide.jpg"/> -->
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { FormFieldType, ValidationRuleType, type FormField } from '~/types/form';
import { NotificationType, type IAnyObject } from '~/types/helpers';
import { RouterPaths } from '~/types/router';

const {userCart} = useProductStore()
const {onCreateOrder} = useOrderStore()
const {setNotification} = useMainStore()

const removeFromCart = () => 1
const isOrderFormLoading = ref(false)


const userInfoFields = ref<FormField[][]>([
    [
        {
            type: FormFieldType.TEXT,
            label: "Ismingiz",
            key: "name",
            validationRules: [ValidationRuleType.REQUIRED],
            placeholder: "Ismingiz"
        },
        {
            type: FormFieldType.PHONE,
            label: "Telefon raqamingiz",
            key: "phoneNumber",
            params: {
                mask: "+999 (99) 999-99-99"
            },
            placeholder: "Telefon raqamingiz",
            validationRules: [ValidationRuleType.REQUIRED]
        },
        {
            type: FormFieldType.TEXT,
            label: "Manzilingiz (Tuman, Dom, Xonadon)",
            key: "location",
            placeholder: "Iltimos, aniq manzilingizni kiriting",
            validationRules: [ValidationRuleType.REQUIRED]
        },
        {
            type: FormFieldType.SELECT,
            label: "To'lov turi",
            key: "paymentMethod",
            list: [
                {
                    label: "Karta",
                    value: "card"
                },
                {
                    label: "Naqd",
                    value: "cash"
                }
            ],
            validationRules: [ValidationRuleType.REQUIRED]
        }
    ]
])

function onSubmitInfo(fields: IAnyObject) {
    isOrderFormLoading.value = true
    onCreateOrder(fields)
        .then((data) => {
            setNotification({
                type: NotificationType.SUCCESS,
                message: "Buyurtma qabul qilindi. Tez orada operatorimiz siz bilan aloqaga chiqadi"
            })
            navigateTo({name: RouterPaths.DASHBOARD})
        })
        .catch((err) => console.log(err))
        .finally(() => isOrderFormLoading.value = false)
}

const subtotal = computed(() => userCart.reduce((sum, product) => sum + product.price, 0).toFixed(2))
const total = computed(() => (Number(subtotal.value) + 5).toFixed(2))


onMounted(() => {
    if(userCart.length === 0) navigateTo({name: RouterPaths.DASHBOARD})
})

</script>
<style src="~/assets/scss/pages/order.scss"></style>