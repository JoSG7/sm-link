"use client"

import { signOut } from "@/utils/auth/auth-client"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/shadcn/dropdown-menu"
import { User } from "@supabase/supabase-js"
import { IconLogout, IconUserFilled } from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"

export function UserProfile({ user, side = "right" }: { user: User | null; side?: "right" | "top" }) {

  const router = useRouter()

  const handleLogOut = async () => {

    const logoutPromise = signOut()

    toast.promise(logoutPromise, {
      loading: "Signing out...",
      success: "You have been signed out",
      error: "Unable to sign out",
    })

    try {
      await logoutPromise
      router.replace("/")
    } catch {
      // The error state is displayed by toast.promise.
    }

  }

  return (

    <DropdownMenu>

      <DropdownMenuTrigger aria-label="Open user menu">
        {
          user ?
            <Image className="size-9 rounded-full cursor-pointer"
              src={user.user_metadata.avatar_url}
              width={36}
              height={36}
              alt=""
              loading="eager"
            />
            :
            <div className="size-9 rounded-full cursor-pointer bg-neutral-900 flex items-center justify-center border border-neutral-800" aria-hidden="true">
              <IconUserFilled className="size-5 text-neutral-400" />
            </div>
        }
      </DropdownMenuTrigger>

      <DropdownMenuContent className={`border border-neutral-800 bg-neutral-900 text-white ${side === "right" ? "translate-x-2 -translate-y-4" : ""}`}
        side={side} align="start">

        <DropdownMenuItem>
          {
            user ? user.email : "Guest"
          }
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-neutral-800" />

        {user ? (
          <DropdownMenuItem className="cursor-pointer gap-1 hover:bg-neutral-800" onSelect={() => void handleLogOut()}>
            <IconLogout className="size-4" aria-hidden="true" />
            Log Out
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem asChild className="hover:bg-neutral-800">
            <Link href="/" className="flex w-full items-baseline gap-1">
              <IconLogout className="size-4" aria-hidden="true" />
              Exit
            </Link>
          </DropdownMenuItem>
        )}

      </DropdownMenuContent>

    </DropdownMenu>

  )
}
