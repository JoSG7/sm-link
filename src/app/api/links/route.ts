import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getGuestID } from "@/utils/auth/cookies";
import { apiError } from "@/utils/api/error-handler";
import { NextRequest, NextResponse } from "next/server";

const createBase64Code = (): string => {
  const array = new Uint8Array(Math.ceil(7 * 0.75))
  crypto.getRandomValues(array)
  const base64 = btoa(String.fromCharCode(...array)).replace(/[^a-zA-Z0-9]/g, '')
  return base64.slice(0, 7)
}


export async function GET(req: NextRequest) {

  const supabase = await createSupabaseServerClient()
  const requestGuestLinks = req.nextUrl.searchParams.get("guest") === "true"

  if (requestGuestLinks) {

    const { data, error } = await supabase.rpc("get_guest_links")

    if (error) return apiError("Error in server", 500, error)
    return NextResponse.json(data, { status: 200 })

  } else {

    const { data, error } = await supabase.rpc("get_links")

    if (error) return apiError("Error in server", 500, error)
    return NextResponse.json(data, { status: 200 })
  }
}



export async function POST(req: NextRequest) {

  const supabase = await createSupabaseServerClient()

  const { original, short }: { original: string, short?: string } = await req.json()
  const base64code = createBase64Code()

  const { data, error } = await supabase.from("links").select("id").eq("original", original).maybeSingle()

  if (error) return apiError("Error in server", 500, error)

  if (data) return NextResponse.json({ error: "You already got a short version of this link" }, { status: 500 })

  const { data: auth } = await supabase.auth.getClaims()

  if (auth?.claims) {

    const { error } = await supabase.rpc("insert_user_link", {
      x_original: original,
      x_short: short || base64code
    })

    if (error) return apiError("Error in server", 500, error)

    return NextResponse.json({ data: short || base64code }, { status: 200 })

  } else {

    const { error } = await supabase.from("links").insert({
      original,
      short: short || base64code,
      guest_id: await getGuestID()
    })

    if (error) {
      if (error.code == '42501') return apiError("You have reached the limit of links", 500, error)
      return apiError("Error in server", 500, error)
    }

    return NextResponse.json({ data: short || base64code }, { status: 200 })

  }

}