import { defineStore } from 'pinia'
import { ref } from 'vue'

import { DEFAULT_SCENE, type WeatherScene } from '@/domain/weather-scene'

/** The ambient background; pages set it from the weather they show. */
export const useSceneStore = defineStore('scene', () => {
  const scene = ref<WeatherScene>(DEFAULT_SCENE)

  function set(next: WeatherScene) {
    scene.value = next
  }

  function reset() {
    scene.value = DEFAULT_SCENE
  }

  return { scene, set, reset }
})
