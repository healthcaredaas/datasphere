export const getPages = () => {
  return import.meta.glob('@/views/**/*.vue')
}