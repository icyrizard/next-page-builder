"use client";

import { Button } from "@chakra-ui/react";
import { signOut } from "next-auth/react";
import { CiLogout } from "react-icons/ci";

export default function LogoutButton() {
  const handleSignIn = async () => {
    await signOut();

    window.location.href = `${process.env.NEXT_PUBLIC_AUTHENTIK_LOGOUT_URL}?post_logout_redirect_uri=${encodeURIComponent(
      window.location.origin,
    )}`;
  };

  return (
    <Button variant="outline" onClick={handleSignIn}>
      <CiLogout />
      Logout
    </Button>
  );
}
