import { auth } from "@/auth"
import SignInButton from "@/components/SignInButton/SignInButton"
import Link from "next/link"
import SignOutButton from "@/components/SignOutButton/SignOutButton"

export default async function Home() {
  const session = await auth()

  if (session?.user) {
    return (
      <>
        <Link href="/user-info">User Info</Link>
        <SignOutButton />
      </>
    )
  }
  return (
    <div>
      <p>You are not Signed In</p>
      <SignInButton />
    </div>
  )
}
