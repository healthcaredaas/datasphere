export const getPages = () => import.meta.glob('@/views/**/*.vue')
/// <reference types="vite/client" />
declare module '*.vue' { import type { DefineComponent } from 'vue'; const component: DefineComponent<{}, {}, any>; export default component }
