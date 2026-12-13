import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = { _type?: string; slug?: string | { current?: string } };

/**
 * Sanity webhook → POST /api/revalidate
 * Projection: {_type, "slug": slug.current}   Secret: SANITY_REVALIDATE_SECRET
 */
export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    if (!secret) {
      return NextResponse.json({ message: "Missing SANITY_REVALIDATE_SECRET" }, { status: 500 });
    }
    const { isValidSignature, body } = await parseBody<WebhookPayload>(req, secret, true);
    if (!isValidSignature) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    }
    if (!body?._type) {
      return NextResponse.json({ message: "Bad request: missing _type" }, { status: 400 });
    }
    revalidateTag(body._type);
    // Singletons affect every page (navbar, footer, metadata, theme colours)
    if (body._type === "siteSettings" || body._type === "profile") revalidatePath("/", "layout");
    return NextResponse.json({ revalidated: true, tag: body._type, now: Date.now() });
  } catch (err) {
    console.error("[revalidate]", err);
    return NextResponse.json({ message: "Error revalidating" }, { status: 500 });
  }
}
