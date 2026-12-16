<template>
    <main class="px-6 py-6">
        <Link class="text-blue-500" href="/"> Index </Link>&nbsp;
        <Link class="text-blue-500" href="/hello"> Show </Link>
        <hr />
        Timer: {{ timer }}
        <br />
        <hr />
        <slot>Default</slot>
    </main>
</template>
<script setup>
import { Link } from "@inertiajs/vue3";
import { ref } from "vue";

const timer = ref(0);
setInterval(() => {
    timer.value++;
}, 1000);
</script>
