import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { desc } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { sendEmail } from "../services/email";

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "dagook1869@daum.net";

const createSchema = z.object({
  company: z.string().min(1),
  name: z.string().min(1),
  tel: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  type: z.string().optional(),
  message: z.string().min(1),
});

// 문의 내용을 메일 HTML에 넣기 전에 태그로 해석되지 않도록 바꿔준다 (<, > 등)
const esc = (s: string | undefined | null) =>
  (s ?? "-").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

export const inquiries = new Hono()
  .post("/", zValidator("json", createSchema), async (c) => {
    const input = c.req.valid("json");

    // 1) DB 저장 — DB가 설정돼 있을 때만. 실패해도 메일이 가면 접수 성공으로 본다.
    let saved: unknown = null;
    if (process.env.DATABASE_URL) {
      try {
        [saved] = await db.insert(schema.inquiries).values(input).returning();
      } catch (err) {
        console.error("Failed to save inquiry to DB:", err);
      }
    }

    // 2) 회사 메일로 알림
    let emailed = false;
    try {
      await sendEmail({
        to: NOTIFY_EMAIL,
        subject: `[다국텍스타일 문의] ${input.company} - ${input.name}`,
        replyTo: input.email || undefined,
        html: `
          <h2>새 비즈니스 문의가 접수되었습니다</h2>
          <p><b>업체명:</b> ${esc(input.company)}</p>
          <p><b>담당자:</b> ${esc(input.name)}</p>
          <p><b>연락처:</b> ${esc(input.tel)}</p>
          <p><b>이메일:</b> ${esc(input.email)}</p>
          <p><b>문의 유형:</b> ${esc(input.type)}</p>
          <p><b>내용:</b></p>
          <p style="white-space:pre-wrap;">${esc(input.message)}</p>
        `,
      });
      emailed = true;
    } catch (err) {
      console.error("Failed to send inquiry notification email:", err);
    }

    // 저장도 메일도 안 됐으면 문의가 사라지므로 실패로 알려 방문자가 전화하도록 한다
    if (!saved && !emailed) {
      return c.json({ error: "Inquiry could not be delivered" }, 500);
    }
    return c.json({ ok: true, saved: !!saved, emailed }, 200);
  })
  .get("/", async (c) => {
    const password = c.req.header("x-admin-password");
    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    const list = await db.select().from(schema.inquiries).orderBy(desc(schema.inquiries.createdAt));
    return c.json(list, 200);
  });
