/**
 * Traduit les échecs d'appel OpenAI en messages actionnables :
 * une clé absente, invalide ou sans crédit se corrige côté configuration,
 * pas côté application.
 */
export function describeOpenAIError(error: unknown, fallback: string) {
  const status = (error as { status?: number } | null)?.status;

  if (status === 401) {
    return {
      error: "Connexion requise pour analyser.",
      status: 401,
    };
  }

  if (status === 429) {
    return {
      error: "Rubie ne peut pas analyser pour le moment. Réessaie dans un instant.",
      status: 429,
    };
  }

  return { error: fallback, status: 500 };
}

export const MISSING_KEY_MESSAGE = "Connexion requise pour analyser.";
