import { redirect } from "next/navigation";
import { auth } from "@/app/(admin)/auth";
import SignInButton from "@/app/(admin)/login/sign-in-button";

export default async function LoginPage() {
  const session = await auth();

  if (session) {
    redirect("/admin");
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex" }}>
      <section
        style={{
          margin: "auto",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <h1 className={"text-3xl font-bold text-center mb-4"}>
          Welcome to the Next Gen Web Builder
        </h1>
        <p style={{ marginBottom: "24px", color: "#666" }}>
          Please log in to continue to your dashboard.
        </p>
        <SignInButton />
      </section>
    </div>
  );
}
