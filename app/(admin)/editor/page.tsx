"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "react-query";
import { CreateDocument, DocumentSelect } from "@/db/schema/document.schema";
import { documentService } from "@/services/document.service";
import {
  ComponentData,
  DefaultComponentProps,
  Puck,
  usePuck as puckHook,
} from "@measured/puck";
import "@measured/puck/puck.css";
import { documentVersionService } from "@/services/document-version.service";
import { DocumentVersionSelect } from "@/db/schema/documentVersion.schema";
import { useCreateDocumentVersion } from "@/hooks/document-version/use-create-document-version.hook";
import { Box, useDisclosure } from "@chakra-ui/react";
import { Button } from "@/components/admin-ui/button";
import { useCreateDocument } from "@/hooks/document/use-create-documents.hook";
import { toaster } from "@/components/admin-ui/toaster";
import Link from "next/link";
import { IoIosArrowBack } from "react-icons/io";
import { getPuckConfig } from "@/components/blocks/puck.config";
import { MdOutlinePhoneIphone } from "react-icons/md";
import { LuTablet } from "react-icons/lu";
import { SlScreenDesktop } from "react-icons/sl";

function EditorComponent() {
  const documentId = useSearchParams()?.get("documentId");
  const createPartialDocumentDialogDisclosure = useDisclosure();
  const [selectedItem, setSelectedItem] = React.useState<ComponentData | null>(
    null,
  );

  const [showNavigation, setShowNavigation] = React.useState<boolean>(false);
  const [stickyNavigation, setStickyNavigation] = React.useState<boolean>(true);

  const containerRef = useRef<HTMLElement | null>(null);

  const puckConfig = useMemo(() => {
    return getPuckConfig({
      showNavigation: showNavigation,
      stickyNavigation: stickyNavigation,
      showFooter: true,
    });
  }, [showNavigation, stickyNavigation]);

  useEffect(() => {
    containerRef.current = window.document.getElementById("puck-portal-root");
  }, []);

  const {
    data: document,
    isLoading: documentIsLoading,
    error,
  } = useQuery<DocumentSelect>(
    ["documents", documentId],
    () => documentService.getDocumentById(documentId!),
    {
      enabled: !!documentId,
    },
  );

  const {
    data: documentVersion,
    isLoading: documentVersionIsLoading,
    error: versionsError,
  } = useQuery<DocumentVersionSelect>(
    ["document-versions", documentId],
    () => documentVersionService.getById(document!.currentVersionId!),
    {
      enabled: !!document?.currentVersionId,
      onError: () => {
        toaster.error({
          title: "Error",
          description: "Failed to load document version",
        });
      },
    },
  );

  const initialData = useMemo(() => {
    if (!documentVersion) {
      return {};
    }

    setShowNavigation(documentVersion.showNavigation);
    setStickyNavigation(documentVersion.stickyNavigation);

    return documentVersion.data;
  }, [documentVersion]);

  const createDocumentVersion = useCreateDocumentVersion(documentId!);
  const createDocument = useCreateDocument();

  if (!document || documentVersionIsLoading) {
    return (
      <div className="w-full h-screen">
        <div className="flex justify-center items-center h-full">
          <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-[#4f46e5]"></div>
        </div>
      </div>
    );
  }

  const onPublish = async (data: DefaultComponentProps) => {
    try {
      await createDocumentVersion.mutateAsync({
        data,
        version: documentVersion?.version || 1,
        showNavigation: showNavigation,
        stickyNavigation: showNavigation,
      });

      toaster.success({
        title: "Success",
        description: "Saved document",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const onSavePartialDocument = async (data: CreateDocument) => {
    try {
      await createDocument.mutateAsync(data);
      createPartialDocumentDialogDisclosure.onClose();

      toaster.create({
        title: "Success",
        description: "Saved new component",
      });
    } catch (error) {
      toaster.error({
        title: "Error",
        description: "Failed to save component",
      });

      console.error(error);
    }
  };

  const handleSaveComponent = async (data: ComponentData) => {
    setSelectedItem(data);
    createPartialDocumentDialogDisclosure.onOpen();
  };

  return (
    <Box>
      {puckConfig && (
        <Puck
          // @ts-ignore
          data={initialData}
          // @ts-ignore
          config={puckConfig}
          viewports={[
            {
              width: 393,
              height: "auto",
              label: "392px",
              icon: <MdOutlinePhoneIphone />,
            },
            {
              width: 768,
              height: "auto",
              label: "768px",
              icon: <LuTablet />,
            },
            {
              width: 1024,
              height: "auto",
              label: "1024px - Desktop",
              icon: <SlScreenDesktop />,
            },
            {
              width: 1400,
              height: "auto",
              label: "1400px - Desktop lg",
              icon: <SlScreenDesktop />,
            },
          ]}
          overrides={{
            headerActions: ({ children }) => {
              const { selectedItem, appState } = puckHook();

              return (
                <>
                  <Link href={`/admin`}>
                    <Button variant="outline">
                      <IoIosArrowBack />
                      Back
                    </Button>
                  </Link>

                  <a target="_blank" href={`/${document!.slug}`}>
                    <Button variant="outline">Preview</Button>
                  </a>

                  <Button
                    onClick={() => {
                      setShowNavigation(!showNavigation);
                    }}
                    {...(showNavigation ? { colorPalette: "blue" } : {})}
                  >
                    Show Navigation
                  </Button>

                  <Button
                    loading={createDocumentVersion.isLoading}
                    variant="outline"
                    disabled={!selectedItem}
                    onClick={() => {
                      handleSaveComponent(selectedItem!);
                    }}
                  >
                    Save Component
                  </Button>

                  <Button
                    colorPalette="blue"
                    loading={createDocumentVersion.isLoading}
                    loadingText="Saving..."
                    onClick={() => {
                      onPublish(appState.data);
                    }}
                  >
                    Save
                  </Button>
                </>
              );
            },
          }}
        />
      )}
    </Box>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EditorComponent />
    </Suspense>
  );
}
