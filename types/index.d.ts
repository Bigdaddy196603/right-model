export type Hud = {
  actif: boolean
  modele: string
  effort: string
  decoupe: boolean
  // Le genre retenu pour la demande en cours, et son début : ce que les boutons
  // + et − corrigent.
  genre: string
  demande: string
  redaction: boolean
  // Le brouillon d'avant « Améliorer », tant qu'on peut y revenir.
  original: string
}

declare module 'claude-code' {
  interface PluginState {
    'right-model': { hud: Hud }
  }
}
