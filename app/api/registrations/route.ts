import { registrations } from "@/lib/registrations";

export function GET(request: Request) {
  return registrations(request, "GET");
}

export function POST(request: Request) {
  return registrations(request, "POST");
}
