export async function copyToClipboard(toCopy: string, message: string = 'Copied to clipboard') {
  const toast = useToast()

  if (!import.meta.client || !navigator?.clipboard?.writeText) {
    toast.add({ title: 'Clipboard is unavailable in this browser', color: 'error', icon: 'i-lucide-circle-alert' })
    return
  }

  try {
    await navigator.clipboard.writeText(toCopy)
    toast.add({ title: message, color: 'success', icon: 'i-lucide-check-circle' })
  } catch {
    toast.add({ title: 'Failed to copy to clipboard', color: 'error', icon: 'i-lucide-circle-alert' })
  }
}
