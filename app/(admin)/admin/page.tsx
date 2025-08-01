"use client";

import React from "react";
import { Box, Button, Card, useDisclosure } from "@chakra-ui/react";
import { Toaster, toaster } from "@/components/admin-ui/toaster";
import { CreateDocumentDialog } from "@/app/(admin)/components/create-document-dialog/create-document.dialog";
import { DocumentCard } from "@/app/(admin)/components/document-card/document.card";
import { useCreateDocument } from "@/hooks/document/use-create-documents.hook";
import { useGetDocuments } from "@/hooks/document/use-get-documents.hook";
import { FaFile, FaPlus } from "react-icons/fa";
import { Provider } from "@/components/admin-ui/provider";
import { ProfileInfo } from "@/app/(admin)/admin/profile.info";
import { UpdateDocument } from "@/app/services/document/document.service";

export default function Page() {
  const createDocumentDialogDisclosure = useDisclosure();

  const createDocumentQuery = useCreateDocument();
  const getDocumentsQuery = useGetDocuments();

  const documentList = getDocumentsQuery.data;

  const handleCreatePage = async (createData: UpdateDocument) => {
    try {
      const { data: newDoc } =
        await createDocumentQuery.mutateAsync(createData);

      await getDocumentsQuery.refetch();

      createDocumentDialogDisclosure.onClose();

      toaster.create({
        title: "Success",
        description: "Created new document",
        type: "success",
      });

      // router.push(`/editor?documentId=${newDoc!.id}`);
    } catch (error) {
      toaster.create({
        title: "Error",
        description: "Failed to create document",
        type: "error",
      });
    }
  };

  if (getDocumentsQuery.error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">
            Error Loading Documents
          </h2>
          <p className="text-gray-600">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <Provider>
      <Box className="min-h-screen bg-background p-8">
        <Toaster />

        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <h1 className="text-4xl font-bold">Pages</h1>
              <Button
                onClick={createDocumentDialogDisclosure.onOpen}
                className="flex items-center gap-2"
              >
                <FaPlus className="h-4 w-4" /> New Page
              </Button>
            </div>
            <div>
              <ProfileInfo />
            </div>
          </div>

          {getDocumentsQuery.isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-32 bg-muted rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documentList?.data?.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  document={doc}
                  afterSave={getDocumentsQuery.refetch}
                />
              ))}

              {documentList?.data?.length === 0 && (
                <Card.Root className="hover:shadow-lg cursor-pointer transition-shadow duration-200">
                  <Card.Header className="flex flex-row items-center gap-2">
                    <FaFile className="h-5 w-5 text-muted-foreground" />
                    <h3 className="font-semibold text-lg">No Pages Found</h3>
                  </Card.Header>
                  <Card.Body>
                    <p className="text-sm text-muted-foreground"></p>
                  </Card.Body>
                  <Card.Footer>
                    <Button
                      variant="outline"
                      onClick={createDocumentDialogDisclosure.onOpen}
                      className="flex items-center gap-2"
                    >
                      <FaPlus className="h-4 w-4" /> Create New Page
                    </Button>
                  </Card.Footer>
                </Card.Root>
              )}
            </div>
          )}
        </div>

        <CreateDocumentDialog
          onSave={handleCreatePage}
          disclosure={createDocumentDialogDisclosure}
        />
      </Box>
    </Provider>
  );
}
