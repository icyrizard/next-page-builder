import { auth } from "@/app/(admin)/auth";
import { redirect } from "next/navigation";
import { SessionComponent } from "@/app/(admin)/admin/session.component";

type LayoutProps = {
  children: React.ReactNode;
};

export default async function Layout({ children }: LayoutProps) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return <SessionComponent>{children}</SessionComponent>;
}
