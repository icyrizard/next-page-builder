import { Button, Dialog, Input, UseDisclosureReturn, VStack } from "@chakra-ui/react";
import React, { useRef, useState } from "react";
import { CreateDocument } from "@/db/schema/document.schema";
import { ComponentData } from "@measured/puck";

type CreateDocumentDialogProps = {
  disclosure: UseDisclosureReturn;
  onSave: (createData: CreateDocument) => void;
  componentData: ComponentData;
}

export function CreatePartialDocumentDialog({ disclosure, onSave, componentData }: CreateDocumentDialogProps) {
  const cancelRef = useRef(null);

  const [newPageName, setNewPageName] = useState('');

  const handleSave = () => {
    onSave({
      name: newPageName,
      isPartial: true,
      documentVersionData: componentData,
    });
  }

  return (
    <Dialog.Root open={disclosure.open}> <Dialog.Backdrop />
      <Dialog.Content>
        <Dialog.Header fontSize="lg" fontWeight="bold">
          Create a New Component
        </Dialog.Header>
        <Dialog.Body>
          <VStack gap={'12px'} align='flex-start'>
            <Input
              placeholder="Enter page name"
              value={newPageName}
              autoFocus
              onChange={(e) => setNewPageName(e.target.value)}
            />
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
    </Dialog.Root>
  )
}
