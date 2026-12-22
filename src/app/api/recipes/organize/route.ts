import { NextResponse } from "next/server";
import { organizeRecipeTranscript } from "@/lib/openai/recipe-transcript";
import { MISSING_KEY_MESSAGE, describeOpenAIError } from "@/lib/openai/errors";

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: MISSING_KEY_MESSAGE }, { status: 503 });
  }

  try {
    const { transcript } = await request.json();

    if (!transcript || typeof transcript !== "string" || transcript.trim().length < 8) {
      return NextResponse.json(
        { error: "Explique un peu plus la recette avant de la mettre en ordre." },
        { status: 400 }
      );
    }

    const recipe = await organizeRecipeTranscript(transcript.trim());
    return NextResponse.json(recipe);
  } catch (error) {
    console.error("Recipe organize error:", error);
    const { error: message, status } = describeOpenAIError(
      error,
      "Impossible de mettre cette recette en ordre"
    );
    return NextResponse.json({ error: message }, { status });
  }
}
