import pluginVue from "eslint-plugin-vue";
import globals from "globals";

export default [
    ...pluginVue.configs["flat/recommended"],
    {
        files: ["**/*.{js,vue}"],
        languageOptions: {
            sourceType: "module",
            globals: {
                ...globals.browser,
            },
        },
        rules: {
            // Inertia компоненты часто однословные — отключаем правило
            "vue/multi-word-component-names": "off",
            // Отключаем no-undef для глобальных переменных Laravel/Inertia
            "no-undef": "off",
        },
    },
    {
        ignores: [
            "vendor/",
            "node_modules/",
            "public/build/",
            "bootstrap/ssr/",
        ],
    },
];
