export function useInteractive() {
  const interactive = ref(false)
  onMounted(() => { interactive.value = true })
  return interactive
}
