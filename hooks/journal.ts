import type { EngineInterface } from 'claude-code'

// Un fichier par session : le moteur ne sait pas ajouter à la fin d'un fichier,
// et deux sessions qui réécriraient le même s'effaceraient l'une l'autre.
// Aucun texte de demande ici : la session et la date suffisent à la retrouver.
export async function journaliser(
  $: EngineInterface,
  ligne: Record<string, unknown>,
) {
  try {
    const maison = (await $.env.get('USERPROFILE')) ?? (await $.env.get('HOME'))
    const fichier = `${maison}/.claude/right-model/journal/${await $.session.id()}.jsonl`
    const avant = (await $.fs.exists(fichier)) ? await $.fs.read(fichier) : ''
    const date = new Date(await $.clock.now()).toISOString()
    await $.fs.write(fichier, `${avant}${JSON.stringify({ date, ...ligne })}\n`)
  } catch (erreur) {
    $.ui.log(`journal non écrit : ${String(erreur)}`)
  }
}
