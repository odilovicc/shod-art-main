import type { RouterConfig } from "nuxt/schema";
import { RouterPaths } from "~/types/router";

export default <RouterConfig>{
    routes: (_routes) => {
        return [
            {
                path: "/",
                name: RouterPaths.DASHBOARD,
                component: () => import('~/pages/index.vue'),
            },
            {
                path: "/product",
                name: RouterPaths.ACTIVEPRODUCT,
                component: () => import('~/pages/product/index.vue'),
            },
            {
                path: "/order",
                name: RouterPaths.ORDER,
                component: () => import("~/pages/order/index.vue")
            },
            {
                path: "/order/register",
                name: RouterPaths.REGISTERORDER,
                component: () => import("~/pages/order/register.vue")
            }
        ];
    }
}