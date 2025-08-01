import { useSession } from "next-auth/react";
import { Box, Flex, Text, HStack, Stack } from "@chakra-ui/react";
import LogoutButton from "@/app/(admin)/admin/logout.button";
import { Avatar } from "@/components/admin-ui/avatar";
import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@/components/admin-ui/menu";
import { AiOutlineLoading } from "react-icons/ai";

export function ProfileInfo() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <Box className="animate-spin">
        <AiOutlineLoading />
      </Box>
    );
  }

  if (!session) {
    return;
  }

  const user = session.user!;

  return (
    <MenuRoot>
      <MenuTrigger className="cursor-pointer">
        <Avatar name={user.name!} size="lg" />
      </MenuTrigger>
      <MenuContent>
        <MenuItem value={"logout"}>
          <LogoutButton />
        </MenuItem>
      </MenuContent>
    </MenuRoot>
  );
}
