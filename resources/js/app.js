import "./bootstrap";
import { createInertiaApp } from "@inertiajs/vue3";
//import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { createApp, h } from "vue";

import MainLayout from "./Layouts/MainLayout.vue";

createInertiaApp({
    title: (title) => `${title} - Laravel`,
    // resolve: (name) =>
    // resolvePageComponent(
    //     `./Pages/${name}.vue`,
    //     import.meta.glob("./Pages/**/*.vue"),

    // ),
    resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.vue", { eager: true });
        let page = pages[`./Pages/${name}.vue`];
        page.default.layout = page.default.layout || MainLayout;
        return page;
    },
    setup({ el, App, props, plugin }) {
        createApp({ render: () => h(App, props) })
            .use(plugin)
            .mount(el);
    },
});
