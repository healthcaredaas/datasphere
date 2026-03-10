export const getPages = () => import.meta.glob('@/views/**/*.vue')
declare module '*.vue' { import type { DefineComponent } from 'vue'; const component: DefineComponent<{}, {}, any>; export default component }
