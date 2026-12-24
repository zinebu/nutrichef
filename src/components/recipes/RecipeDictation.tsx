"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Mic, Sparkles, Square } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { OrganizedRecipe } from "@/types";

interface SpeechAlternative {
  transcript: string;
}

interface SpeechResultLike {
  isFinal: boolean;
  0: SpeechAlternative;
}

interface SpeechResultEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechResultEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function recognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const speech = window as Window & {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return speech.SpeechRecognition ?? speech.webkitSpeechRecognition ?? null;
}

interface RecipeDictationProps {
  onApply: (recipe: OrganizedRecipe) => void;
}

export function RecipeDictation({ onApply }: RecipeDictationProps) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [organizing, setOrganizing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [applied, setApplied] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const keepListening = useRef(false);

  useEffect(() => {
    setSupported(recognitionCtor() != null);
    return () => {
      keepListening.current = false;
      recognitionRef.current?.stop();
    };
  }, []);

  const stop = () => {
    keepListening.current = false;
    recognitionRef.current?.stop();
    setListening(false);
    setInterim("");
  };

  const start = () => {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    setError(null);
    setApplied(false);

    const recognition = new Ctor();
    recognition.lang = "fr-FR";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const piece = result[0]?.transcript ?? "";
        if (result.isFinal) finalText += piece;
        else interimText += piece;
      }
      if (finalText.trim()) {
        setTranscript((prev) =>
          prev.trim() ? `${prev.trim()} ${finalText.trim()}` : finalText.trim()
        );
      }
      setInterim(interimText);
    };
    recognition.onerror = () => {
      keepListening.current = false;
      setListening(false);
    };
    recognition.onend = () => {
      if (!keepListening.current) {
        setListening(false);
        setInterim("");
        return;
      }
      try {
        recognition.start();
      } catch {
        keepListening.current = false;
        setListening(false);
      }
    };

    recognitionRef.current = recognition;
    keepListening.current = true;
    recognition.start();
    setListening(true);
  };

  const organize = async () => {
    const text = transcript.trim();
    if (text.length < 8) {
      setError("Explique un peu plus la recette avant de la mettre en ordre.");
      return;
    }
    stop();
    setOrganizing(true);
    setError(null);
    setApplied(false);
    try {
      const res = await fetch("/api/recipes/organize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Impossible de mettre cette recette en ordre");
        return;
      }
      onApply(data as OrganizedRecipe);
      setApplied(true);
    } catch {
      setError("Impossible de contacter le serveur");
    } finally {
      setOrganizing(false);
    }
  };

  return (
    <Card className="space-y-3 bg-accent-soft/35 border-accent/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-medium flex items-center gap-2">
            <Mic className="w-5 h-5 text-accent" />
            Dicter la recette
          </h3>
          <p className="text-xs text-muted mt-1">
            Colle ou dicte · Rubie structure · Analyse nutrition
          </p>
        </div>
        {supported === true && (
          <Button
            type="button"
            variant={listening ? "danger" : "secondary"}
            size="sm"
            onClick={listening ? stop : start}
            disabled={organizing}
          >
            {listening ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                Stop
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                Dicter
              </>
            )}
          </Button>
        )}
      </div>

      <textarea
        value={interim ? `${transcript}${transcript ? " " : ""}${interim}` : transcript}
        onChange={(event) => {
          setTranscript(event.target.value);
          setInterim("");
          setApplied(false);
        }}
        rows={5}
        readOnly={listening}
        className="w-full px-4 py-3 rounded-2xl bg-surface-elevated border border-border/50 focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none text-sm"
        placeholder="Par exemple : pour 4, des pâtes, 200 g de lardons, un oignon, de la crème, je fais revenir l'oignon, j'ajoute les lardons..."
      />

      {listening && (
        <p className="text-xs text-accent">Écoute en cours, parle naturellement.</p>
      )}
      {supported === false && (
        <p className="text-xs text-muted">
          La dictée vocale n&apos;est pas disponible ici. Écris la recette dans le champ.
        </p>
      )}
      {error && <p className="text-xs text-accent">{error}</p>}
      {applied && (
        <p className="text-xs text-muted">
          Recette rangée dans le formulaire. Tu peux encore tout corriger avant d&apos;enregistrer.
        </p>
      )}

      <Button
        type="button"
        variant="secondary"
        className="w-full"
        onClick={organize}
        disabled={organizing || transcript.trim().length < 8}
      >
        {organizing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Mise en ordre...
          </>
        ) : (
          <>
            <span className="rubie-sparkle flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft">
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </span>
            Mettre en ordre avec Rubie
          </>
        )}
      </Button>
    </Card>
  );
}
