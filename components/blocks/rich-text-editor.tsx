"use client";
import React from "react";
import { FieldLabel } from "@/components/admin-ui/overrides";
import { EditorContent, useEditor as editorHook } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { HardBreak } from "@tiptap/extension-hard-break";
import {
  MdCode,
  MdFormatAlignCenter,
  MdFormatAlignJustify,
  MdFormatAlignLeft,
  MdFormatAlignRight,
  MdFormatBold,
  MdFormatItalic,
  MdFormatListBulleted,
  MdFormatListNumbered,
  MdRedo,
  MdTitle,
  MdUndo,
} from "react-icons/md";
import { Mark } from "@tiptap/core";
import { TextAlign } from "@tiptap/extension-text-align";

export const FontSize = Mark.create({
  name: "fontSize",
  addAttributes() {
    return {
      size: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-size") || null,
        renderHTML: (attributes) => {
          if (!attributes.size) {
            return {};
          }
          return {
            "data-size": attributes.size,
            style: `font-size: ${attributes.size};`,
          };
        },
      },
    };
  },
  parseHTML() {
    return [{ tag: "span[data-size]" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },
  // @ts-ignore
  addCommands() {
    return {
      setFontSize:
        (size: any) =>
        ({ commands }: any) => {
          return commands.setMark(this.name, { size });
        },
      unsetFontSize:
        () =>
        ({ commands }: any) => {
          return commands.unsetMark(this.name);
        },
    };
  },
});

const Font = Mark.create({
  name: "font",
  addAttributes() {
    return {
      font: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-font") || null,
        renderHTML: (attributes) =>
          attributes.font
            ? { "data-font": attributes.font, class: attributes.font }
            : {},
      },
    };
  },
  parseHTML() {
    return [{ tag: "span[data-font]" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },
  // @ts-ignore
  addCommands() {
    return {
      setFont:
        (font: any) =>
        ({ commands }: any) => {
          return commands.setMark(this.name, { font });
        },
      unsetFont:
        () =>
        ({ commands }: any) => {
          return commands.unsetMark(this.name);
        },
    };
  },
});

// Native Tailwind components

const IconButton = ({ onClick, active, ariaLabel, children }: any) => {
  return (
    <button
      aria-label={ariaLabel}
      onClick={onClick}
      className={`p-2 border rounded m-1 ${
        active
          ? "border-blue-500 text-blue-500"
          : "border-gray-300 text-gray-700"
      }`}
    >
      {children}
    </button>
  );
};

const Dropdown = ({ trigger, children }: any) => {
  const [open, setOpen] = React.useState(false);
  const toggleOpen = () => setOpen(!open);
  return (
    <div className="relative inline-block m-1">
      <button
        onClick={toggleOpen}
        className="p-2 border rounded border-gray-300 text-gray-700"
        aria-label="Dropdown"
      >
        {trigger}
      </button>
      {open && (
        <div className="absolute z-10 mt-1 bg-white border border-gray-300 rounded shadow">
          {React.Children.map(children, (child) => (
            <div
              className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
              onClick={() => {
                child.props.onClick();
                setOpen(false);
              }}
            >
              {child.props.children}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const MenuBar = ({ editor }: any) => {
  if (!editor) return null;

  return (
    <div className="flex flex-wrap">
      <IconButton
        ariaLabel="Bold"
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive("bold")}
      >
        <MdFormatBold />
      </IconButton>
      <IconButton
        ariaLabel="Italic"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive("italic")}
      >
        <MdFormatItalic />
      </IconButton>

      {/* Dropdown for Text Alignment */}
      <Dropdown trigger={<MdFormatAlignLeft />}>
        <div onClick={() => editor.chain().focus().setTextAlign("left").run()}>
          <div className="flex items-center">
            <MdFormatAlignLeft className="mr-1" /> Left
          </div>
        </div>
        <div
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <div className="flex items-center">
            <MdFormatAlignCenter className="mr-1" /> Center
          </div>
        </div>
        <div onClick={() => editor.chain().focus().setTextAlign("right").run()}>
          <div className="flex items-center">
            <MdFormatAlignRight className="mr-1" /> Right
          </div>
        </div>
        <div
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
        >
          <div className="flex items-center">
            <MdFormatAlignJustify className="mr-1" /> Justify
          </div>
        </div>
      </Dropdown>

      {/* Dropdown for Text Type (using className) */}
      <Dropdown trigger={<MdTitle />}>
        <div
          onClick={() =>
            editor.chain().focus().setClassName({ level: 1 }).run()
          }
        >
          H1
        </div>
      </Dropdown>

      {/* Dropdown for Text Type (Heading) */}
      <Dropdown trigger={<MdTitle />}>
        <div
          onClick={() => editor.chain().focus().setHeading({ level: 1 }).run()}
        >
          H1
        </div>
        <div
          onClick={() => editor.chain().focus().setHeading({ level: 2 }).run()}
        >
          H2
        </div>
        <div
          onClick={() => editor.chain().focus().setHeading({ level: 3 }).run()}
        >
          H3
        </div>
        <div
          onClick={() => editor.chain().focus().setHeading({ level: 4 }).run()}
        >
          H4
        </div>
        <div onClick={() => editor.chain().focus().setParagraph().run()}>
          <div className="flex items-center">
            <MdFormatAlignLeft className="mr-1" /> paragraph
          </div>
        </div>
      </Dropdown>

      <IconButton
        ariaLabel="Code"
        onClick={() => editor.chain().focus().toggleCode().run()}
        active={editor.isActive("code")}
      >
        <MdCode />
      </IconButton>
      <IconButton
        ariaLabel="Bullet List"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive("bulletList")}
      >
        <MdFormatListBulleted />
      </IconButton>
      <IconButton
        ariaLabel="Ordered List"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        active={editor.isActive("orderedList")}
      >
        <MdFormatListNumbered />
      </IconButton>
      <IconButton
        ariaLabel="Undo"
        onClick={() => editor.chain().focus().undo().run()}
      >
        <MdUndo />
      </IconButton>
      <IconButton
        ariaLabel="Redo"
        onClick={() => editor.chain().focus().redo().run()}
      >
        <MdRedo />
      </IconButton>
    </div>
  );
};

export const RichTextEditorBlock = {
  fields: {
    content: {
      type: "custom",
      label: "Content",
      render: ({ value, onChange }: any) => {
        const extensions = [
          StarterKit,
          TextAlign.configure({
            types: ["heading", "paragraph"],
          }),
          HardBreak.extend({
            addKeyboardShortcuts() {
              return {
                "Shift-Enter": () => this.editor.commands.setHardBreak(),
              };
            },
          }),
        ];

        const content = value?.html || "";

        const editor = editorHook({
          extensions,
          content,
          onUpdate: ({ editor }) => {
            const html = editor.getHTML();
            onChange({
              raw: html,
              html,
            });
          },
        });

        return (
          <>
            <FieldLabel label="Content" />
            <>
              <MenuBar editor={editor} />
              <div className="relative w-full">
                <EditorContent
                  className="border border-gray-200 rounded p-2 min-h-[200px]"
                  editor={editor}
                />
              </div>
            </>
          </>
        );
      },
    },
  },
  defaultProps: {
    content: "",
  },
  render: ({ content }: any) => {
    const htmlContent = content.html;
    return (
      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    );
  },
};
