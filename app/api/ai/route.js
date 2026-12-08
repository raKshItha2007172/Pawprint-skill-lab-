import { validate } from "@/lib/store";

const MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";

function jsonError(error, status) {
  return Response.json({ error }, { status });
}

async function generateContent(prompt, responseMimeType) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { error: jsonError("AI features are not configured. Set GEMINI_API_KEY.", 503) };
  }

  let response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: responseMimeType ? { responseMimeType } : undefined,
        }),
      },
    );
  } catch {
    return { error: jsonError("Could not reach the AI service.", 502) };
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    return { error: jsonError(data?.error?.message || "The AI service request failed.", 502) };
  }

  const text = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();
  if (!text) {
    return { error: jsonError("The AI service returned an empty response.", 502) };
  }
  return { text };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError("Request body must be valid JSON.", 400);
  }

  if (body?.mode === "extract") {
    if (typeof body.text !== "string" || !body.text.trim()) {
      return jsonError("Field notes are required.", 400);
    }

    const result = await generateContent(
      `Extract animal welfare activity records from the field notes below. Return a JSON array only. Each item must have date in YYYY-MM-DD format, type (one of Sterilization, Vaccination, Rescue, Treatment, Adoption), animal (Dog, Cat, or Other), location, count (integer 1-1000), and notes (string). Use today's date (${new Date().toISOString().slice(0, 10)}) only when the notes do not specify a date. Do not invent activities or counts. If no activities are present, return [].\n\nField notes:\n${body.text}`,
      "application/json",
    );
    if (result.error) return result.error;

    let records;
    try {
      records = JSON.parse(result.text);
    } catch {
      return jsonError("The AI service returned invalid record data.", 502);
    }

    if (!Array.isArray(records)) {
      return jsonError("The AI service returned invalid record data.", 502);
    }
    const validatedRecords = [];
    for (const record of records) {
      const validated = validate(record);
      if (validated.error) {
        return jsonError("The AI service returned an invalid record.", 502);
      }
      validatedRecords.push(validated.value);
    }
    return Response.json({ records: validatedRecords });
  }

  if (body?.mode === "report") {
    if (!Array.isArray(body.records) || typeof body.audience !== "string" || !body.audience.trim()) {
      return jsonError("Records and an audience are required to generate a report.", 400);
    }

    const result = await generateContent(
      `Write a concise impact report for ${body.audience.trim()} using only the supplied activity records. Do not add unsupported facts or claim outcomes beyond the recorded counts. Clearly state the reporting period if dates are present.\n\nRecords:\n${JSON.stringify(body.records)}`,
    );
    if (result.error) return result.error;
    return Response.json({ report: result.text });
  }

  return jsonError("Mode must be 'extract' or 'report'.", 400);
}
