import React from "react";
import { Box, Button, Flex, HStack, Link } from "@chakra-ui/react";
import { useColorModeValue } from "@/components/admin-ui/color-mode";
import { BiArrowBack } from "react-icons/bi";

export default function EditorNavBar() {
  return (
    <>
      <Box bg={useColorModeValue("gray.100", "gray.900")} px={4}>
        <Flex h={16} alignItems={"center"} justifyContent={"space-between"}>
          <HStack h={8} alignItems={"center"}>
            <HStack as={"nav"} h={4} display={{ base: "none", md: "flex" }}>
              <Link href={"/"}>
                <Button className="flex items-center gap-2">
                  <BiArrowBack className="h-4 w-4" /> Pages
                </Button>
              </Link>
            </HStack>
          </HStack>

          <Flex alignItems={"center"}></Flex>
        </Flex>
      </Box>
    </>
  );
}
