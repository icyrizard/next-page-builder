"use client";

import {
  Button,
  Dialog,
  Flex,
  IconButton,
  Input,
  useDisclosure,
  UseDisclosureReturn,
  VStack,
} from "@chakra-ui/react";
import React, { useRef, useState } from "react";
import { DocumentSelect } from "@/db/schema/document.schema";
import { Checkbox } from "@/components/admin-ui/checkbox";
import { useUpdateDocument } from "@/hooks/document/use-update-document.hook";
import { toaster } from "@/components/admin-ui/toaster";
import DeleteDialog from "@/components/dialog/delete.dialog";
import { useDeleteDocument } from "@/hooks/document/use-delete-document.hook";
import { TrashIcon } from "lucide-react";

type UpdateDocumentDialogProps = {
  disclosure: UseDisclosureReturn;
  document: DocumentSelect;
  afterSave: () => void;
};

export function UpdateDocumentDialog({
  disclosure,
  document,
  afterSave,
}: UpdateDocumentDialogProps) {
  const cancelRef = useRef(null);

  const deleteDisclosure = useDisclosure();
  const deleteDocumentsQuery = useDeleteDocument();

  const [toDeleteDocument, setToDeleteDocument] =
    useState<DocumentSelect | null>(null);

  const onOpenDeleteDialog = (document: DocumentSelect) => {
    setToDeleteDocument(document);
    deleteDisclosure.onOpen();
  };

  const handleDelete = async () => {
    if (!toDeleteDocument) {
      return;
    }

    await deleteDocumentsQuery.mutateAsync(toDeleteDocument.id!);

    afterSave();

    toaster.create({
      title: "Success",
      description: "Document successfully deleted",
      type: "success",
    });

    disclosure.onClose();
  };

  const [newPageName, setNewPageName] = useState(document.name);
  const [slug, setSlug] = useState(document.slug);
  const [isHome, setIsHome] = useState<boolean>(document.isHome);

  const updateDocumentQuery = useUpdateDocument();

  const handleSave = async () => {
    try {
      await updateDocumentQuery.mutateAsync({
        id: document.id!,
        name: newPageName,
        slug: slug,
        isHome: isHome,
      });

      afterSave();

      toaster.create({
        title: "Success",
        description: "Document successfully updated",
        type: "success",
      });

      disclosure.onClose();
    } catch (error) {
      toaster.create({
        title: "Error",
        description: "Error updating document",
        type: "error",
      });
    }
  };

  return (
    <>
      <Dialog.Root open={disclosure.open} motionPreset="slide-in-bottom">
        <Dialog.Positioner>
          <Dialog.Backdrop />
          <Dialog.Content>
            <DeleteDialog
              disclosure={deleteDisclosure}
              onDelete={handleDelete}
            />
            <Dialog.Header display="flex" alignItems="center">
              <Dialog.Title>
                Update{" "}
                <span className="text-italic monospace px-2 py-1 bg-neutral-200">
                  {document.name}
                </span>
              </Dialog.Title>
              <Flex flexGrow="1" justifyContent="flex-end">
                <IconButton colorPalette="red" className="ml-auto">
                  <TrashIcon onClick={() => onOpenDeleteDialog(document)} />
                </IconButton>
              </Flex>
            </Dialog.Header>
            <Dialog.Body>
              <VStack gap={"12px"} align="flex-start">
                <Input
                  autoFocus
                  placeholder="Enter page name"
                  value={newPageName}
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
              <Button
                variant="outline"
                ref={cancelRef}
                onClick={disclosure.onClose}
              >
                Cancel
              </Button>
              <Button variant="solid" onClick={() => handleSave()} ml={3}>
                Update
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </>
  );
}
