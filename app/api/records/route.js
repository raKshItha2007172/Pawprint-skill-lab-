import { createRecord, listRecords, validate } from "@/lib/store";

export async function GET() {
  return Response.json(listRecords());
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const result = validate(body);
  if (result.error) {
    return Response.json({ error: result.error }, { status: 400 });
  }

  return Response.json(createRecord(result.value), { status: 201 });
}
