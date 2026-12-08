import { deleteRecord, listRecords, updateRecord, validate } from "@/lib/store";

function notFound() {
  return Response.json({ error: "Record not found." }, { status: 404 });
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const record = listRecords().find((item) => item.id === id);
  if (!record) return notFound();
  return Response.json(record);
}

export async function PUT(request, { params }) {
  const { id } = await params;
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

  const record = updateRecord(id, result.value);
  if (!record) return notFound();
  return Response.json(record);
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  if (!deleteRecord(id)) return notFound();
  return new Response(null, { status: 204 });
}
