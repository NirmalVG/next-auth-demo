"use client"

import { logout } from "@/lib/actions/auth"

const SignOutButton = () => {
  return <button onClick={() => logout()}>SignOut</button>
}

export default SignOutButton
