import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const statusSchema = z.object({
  status: z.enum(["NEW", "INTERVIEW_SCHEDULED", "HIRED", "REJECTED"]),
});

function parseId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) return NextResponse.json({ error: "Invalid application ID." }, { status: 400 });

  const parsed = statusSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid status." }, { status: 400 });

  try {
    const job = await prisma.jobApplication.update({ where: { id }, data: { status: parsed.data.status } });
    return NextResponse.json({ job });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Job application could not be updated." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) return NextResponse.json({ error: "Invalid application ID." }, { status: 400 });

  try {
    await prisma.jobApplication.delete({ where: { id } });
    return NextResponse.json({ message: "Job application deleted." });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Job application could not be deleted." }, { status: 500 });
  }
}
