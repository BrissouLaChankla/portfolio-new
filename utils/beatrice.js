// Blog : adresse et clés de lecture de beatrice, une clé par langue.
// En local : .env.local. En ligne : secrets du dépôt GitHub (Settings > Secrets > Actions).
export const BEATRICE_API = "https://beatrice.brice-eliasse.com/api";

export const TOKENS = {
  fr: process.env.BEATRICE_API_KEY_FR,
  en: process.env.BEATRICE_API_KEY_EN,
};

// Sans clé, le site partirait en ligne avec un blog vide : mieux vaut arrêter la construction.
for (const [locale, token] of Object.entries(TOKENS)) {
  if (!token) throw new Error(`BEATRICE_API_KEY_${locale.toUpperCase()} manquante`);
}
