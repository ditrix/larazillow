<template>
  <div class="text-blue-700">
    Main page! {{ message }}
  </div>
</template>

<script setup>
defineProps({
    message: { type: String, default: "unset" },
});
</script>
<script>
import MainLayout from "@/Layouts/MainLayout.vue";
export default {
    layout: MainLayout,
};
</script>
