"use client";

import { useRouter } from "next/navigation";

import {
  Button,
  Card,
  Flex,
  IconButton,
  useDisclosure,
} from "@chakra-ui/react";
import { format } from "date-fns";
import React from "react";
import { DocumentSelect } from "@/db/schema/document.schema";
import { FaHammer, FaHome } from "react-icons/fa";
import { UpdateDocumentDialog } from "@/app/(admin)/components/update-document-dialog/update-document.dialog";
import { MdOutlineWebAsset } from "react-icons/md";
import { IoPencil } from "react-icons/io5";

interface DocumentCardProps {
  document: DocumentSelect;
  afterSave: () => void;
}

export function DocumentCard({ document, afterSave }: DocumentCardProps) {
  const router = useRouter();
  const editDocumentDisclosure = useDisclosure();

  return (
    <>
      <UpdateDocumentDialog
        disclosure={editDocumentDisclosure}
        document={document}
        afterSave={afterSave}
      />
      <Card.Root className="hover:shadow-lg cursor-pointer transition-shadow duration-200">
        <Card.Header className="flex flex-row items-center gap-2">
          {document.isHome && <FaHome />}
          <h3 className="text-lg">{document.name}</h3>
          <Flex flexGrow="1" justifyContent="flex-end">
            <IconButton variant="ghost" onClick={editDocumentDisclosure.onOpen}>
              <IoPencil />
            </IconButton>
          </Flex>
        </Card.Header>
        <Card.Body>
          <p className="text-sm">
            <span className="font-bold">Created:</span>{" "}
            {format(document.createdAt, "PPP")}
          </p>
          <p className="text-sm flex gap-1">
            <span className="font-bold">Slug:</span>
            {document.isHome && <span className="font-mono">{"/,"}</span>}
            <span className="font-mono">
              {'"/'}
              {document.slug}
              {'"'}
            </span>
          </p>
        </Card.Body>
        <Card.Footer justifyContent="flex-end">
          <Button
            variant="outline"
            colorPalette="blue"
            size="sm"
            onClick={() => {
              if (document.isHome) {
                router.push("/");
              } else {
                router.push(`/${document.slug}`);
              }
            }}
          >
            <MdOutlineWebAsset />
            <span className="hidden md:inline">View</span>
          </Button>
          <Button
            colorPalette="teal"
            variant="subtle"
            size="sm"
            onClick={() => {
              router.push(`/editor?documentId=${document.id}`);
            }}
          >
            <FaHammer />
            <span className="hidden md:inline">Editor</span>
          </Button>
        </Card.Footer>
      </Card.Root>
    </>
  );
}
