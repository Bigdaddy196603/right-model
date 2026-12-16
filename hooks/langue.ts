const francais = Intl.DateTimeFormat().resolvedOptions().locale.startsWith('fr')

// Français sur un poste en français, anglais partout ailleurs.
export const dire = (en: string, fr: string) => (francais ? fr : en)
