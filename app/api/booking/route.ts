import { NextResponse } from "next/server";

export interface BookingRequest {
  name: string;
  phone: string;
  plan: string;
  goal: string;
  date: string;
}

export interface BookingResponse {
  ok: boolean;
  reference?: string;
  errors?: Partial<Record<keyof BookingRequest, string>>;
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

function validate(body: unknown): { data?: BookingRequest; errors?: BookingResponse["errors"] } {
  if (!isRecord(body)) return { errors: { name: "Invalid request" } };
  const errors: NonNullable<BookingResponse["errors"]> = {};

  const name = str(body.name);
  const phone = str(body.phone);
  const plan = str(body.plan);
  const goal = str(body.goal);
  const date = str(body.date);

  if (name.length < 2 || name.length > 80) errors.name = "Please enter your full name";
  if (!/^[+()\d\s-]{7,20}$/.test(phone)) errors.phone = "Enter a valid phone number";
  if (!plan) errors.plan = "Select a membership type";
  if (!goal) errors.goal = "Select a fitness goal";

  const today = new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) {
    errors.date = "Pick a joining date from today onward";
  }

  if (Object.keys(errors).length > 0) return { errors };
  return { data: { name, phone, plan, goal, date } };
}

export async function POST(request: Request): Promise<NextResponse<BookingResponse>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { name: "Invalid request" } }, { status: 400 });
  }

  const { data, errors } = validate(body);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const reference = `MT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  console.info("[mt-gym-enquiry]", reference, data.plan, data.goal, data.date);

  return NextResponse.json({ ok: true, reference });
}
