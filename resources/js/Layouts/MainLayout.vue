<template>
  <Link href="/">
    Index
  </Link>&nbsp;
  <Link href="/hello">
    Show
  </Link>
  <hr>
  <br>
  Timer: {{ timer }}
  <hr>
  <slot>Default</slot>
</template>
<script setup>
import { Link } from "@inertiajs/vue3";
import { ref } from "vue";

const timer = ref(0);
setInterval(() => {
    timer.value++;
}, 1000);
</script>
