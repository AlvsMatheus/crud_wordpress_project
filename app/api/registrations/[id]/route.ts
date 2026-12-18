import { registrations } from "@/lib/registrations";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  return registrations(request, "GET", (await params).id);
}

export async function PATCH(request: Request, { params }: Context) {
  return registrations(request, "PATCH", (await params).id);
}

export async function DELETE(request: Request, { params }: Context) {
  return registrations(request, "DELETE", (await params).id);
}
