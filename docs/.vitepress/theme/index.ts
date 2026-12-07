import DefaultTheme from 'vitepress/theme'
import { onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import mediumZoom from 'medium-zoom'
import type { Theme } from 'vitepress'
import './custom.css'

export default {
  extends: DefaultTheme,
  setup() {
    const route = useRoute()
    // Click any image in a doc page to view it full-size
    const initZoom = () => {
      mediumZoom('.vp-doc img:not(.no-zoom)', { background: 'var(--vp-c-bg)', margin: 24 })
    }
    onMounted(initZoom)
    watch(
      () => route.path,
      () => nextTick(initZoom)
    )
  }
} satisfies Theme
