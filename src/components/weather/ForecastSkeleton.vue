<script setup lang="ts">
import SkeletonBlock from '@/components/ui/SkeletonBlock.vue'
</script>

<template>
  <div class="flex flex-col gap-4" role="status" aria-busy="true">
    <div class="flex flex-col items-center gap-3 py-10">
      <SkeletonBlock class="h-9 w-48" />
      <SkeletonBlock class="h-4 w-36" />
      <SkeletonBlock class="mt-4 h-28 w-64" />
      <SkeletonBlock class="h-6 w-40" />
    </div>
    <SkeletonBlock class="h-40 w-full rounded-3xl" />
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <SkeletonBlock v-for="i in 4" :key="i" class="h-24 rounded-3xl" />
    </div>
    <SkeletonBlock class="h-80 w-full rounded-3xl" />
  </div>
</template>
