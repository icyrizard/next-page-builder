import React from "react";
import { Button, Dialog, UseDisclosureReturn } from "@chakra-ui/react";

type DeleteDialogProps = {
  onDelete: () => Promise<void>;
  disclosure: UseDisclosureReturn;
};

export function DeleteDialog({ disclosure, onDelete }: DeleteDialogProps) {
  const handleDelete = async () => {
    await onDelete();
    disclosure.onClose();
  };

  return (
    <Dialog.Root open={disclosure.open}>
      <Dialog.Positioner>
        <Dialog.Backdrop />
        <Dialog.Content>
          <Dialog.Header fontSize="lg" fontWeight="bold">
            Delete Confirmation
          </Dialog.Header>

          <Dialog.Body>
            Are you sure you want to delete this item? You cannot undo this
            action.
          </Dialog.Body>

          <Dialog.Footer>
            <Button onClick={disclosure.onClose}>Close</Button>
            <Button colorPalette="red" onClick={handleDelete} ml={3}>
              Delete
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}

export default DeleteDialog;
