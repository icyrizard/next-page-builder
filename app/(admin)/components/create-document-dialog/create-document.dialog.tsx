import { Button, Dialog, Input, UseDisclosureReturn, VStack, } from "@chakra-ui/react";
import React, { useRef, useState } from "react";
import { CreateDocument } from "@/db/schema/document.schema";
import { Checkbox } from "@/components/admin-ui/checkbox";
import { DialogRoot } from "@/components/admin-ui/dialog";

type CreateDocumentDialogProps = {
  disclosure: UseDisclosureReturn;
  onSave: (createData: CreateDocument) => void;
};

export function CreateDocumentDialog({
  disclosure,
  onSave,
}: CreateDocumentDialogProps) {
  const cancelRef = useRef(null);

  const [newPageName, setNewPageName] = useState("");
  const [slug, setSlug] = useState("");
  const [isHome, setIsHome] = useState(false);

  const handleSave = () => {
    onSave({
      name: newPageName,
      slug: slug,
      isHome: isHome,
    });
  };

  return (
    <DialogRoot open={disclosure.open}>
      <Dialog.Positioner>
        <Dialog.Backdrop />
        <Dialog.Content>
          <Dialog.Header fontSize="lg" fontWeight="bold">
            Create a New Page
          </Dialog.Header>
          <Dialog.Body>
            <VStack gap={"12px"} align="flex-start">
              <Input
                placeholder="Enter page name"
                value={newPageName}
                autoFocus
                onChange={(e) => setNewPageName(e.target.value)}
                onBlur={(e) => {
                  if (!slug) {
                    setSlug(e.target.value.toLowerCase().replace(/\s/g, "-"));
                  }
                }}
              />

              <Input
                placeholder="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />

              <Button
                onClick={() => setIsHome(!isHome)}
                colorPalette={isHome ? "blue" : "gray"}
                variant={isHome ? "solid" : "outline"}
                colorScheme="blue"
              >
                <Checkbox checked={isHome} />
                Set as Home Page
              </Button>
            </VStack>
          </Dialog.Body>
          <Dialog.Footer justifyContent="flex-end">
            <Button ref={cancelRef} onClick={disclosure.onClose}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={() => handleSave()} ml={3}>
              Create
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </DialogRoot>
  );
}
