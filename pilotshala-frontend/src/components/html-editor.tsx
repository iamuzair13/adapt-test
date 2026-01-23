import React, { useEffect } from "react";
import { Button } from "./ui/button";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { Extension } from "@tiptap/core";
import { Plugin } from "prosemirror-state";
import {
  BoldIcon,
  CodeIcon,
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  ImageIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
} from "lucide-react";
import { SelectImage } from "./admin/blogs";
import { cn } from "@/lib/utils";

// Custom extension to preserve whitespace and line breaks
// This extension ensures that line breaks and spacing are maintained when content is saved to and retrieved from the database
const PreserveWhitespace = Extension.create({
  name: 'preserveWhitespace',
  
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph'],
        attributes: {
          'data-preserve-whitespace': {
            default: 'true',
            parseHTML: element => element.getAttribute('data-preserve-whitespace'),
            renderHTML: attributes => {
              if (attributes['data-preserve-whitespace']) {
                return { 'data-preserve-whitespace': attributes['data-preserve-whitespace'] };
              }
              return {};
            },
          },
        },
      },
    ];
  },



  addProseMirrorPlugins() {
    return [
      new Plugin({
        props: {
          handleDOMEvents: {
            keydown: (view, event) => {
              // Handle Enter key to preserve line breaks
              if (event.key === 'Enter') {
                const { state, dispatch } = view;
                
                // Insert a line break instead of creating a new paragraph
                if (event.shiftKey) {
                  event.preventDefault();
                  const { tr } = state;
                  tr.insertText('\n');
                  dispatch(tr);
                  return true;
                }
              }
              return false;
            },
          },
        },
      }),
    ];
  },
});

// Utility function to process HTML and preserve whitespace
// This function ensures that paragraph elements have proper whitespace preservation attributes
// and CSS styles to maintain line breaks and spacing when content is saved and retrieved
const processHTMLForWhitespace = (html: string): string => {
  // Create a temporary div to parse and process the HTML
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  
  // Process all paragraph elements to ensure whitespace is preserved
  const paragraphs = tempDiv.querySelectorAll('p');
  paragraphs.forEach(p => {
    // Add whitespace preservation attribute
    p.setAttribute('data-preserve-whitespace', 'true');
    
    // Ensure the paragraph has proper whitespace handling
    p.style.whiteSpace = 'pre-wrap';
  });
  
  return tempDiv.innerHTML;
};

interface HTMLEditorProps {
  initialContent?: string;
  onChange?: (content: string) => void;
  editorClassName?: string;
  toolbarClassName?: string;
}

export const HTMLEditor: React.FC<HTMLEditorProps> = ({
  initialContent,
  onChange,
  editorClassName,
  toolbarClassName,
}) => {
  const [imagesModal, setImagesModal] = React.useState<boolean>(false);
  
  // Process initial content to ensure proper whitespace handling
  const processedInitialContent = React.useMemo(() => {
    if (!initialContent) return "<p>Your content starts here...</p>";
    return processHTMLForWhitespace(initialContent);
  }, [initialContent]);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        paragraph: {
          HTMLAttributes: {
            class: 'whitespace-pre-wrap',
          },
        },
      }),
      Image,
      Link.configure({
        openOnClick: false,
      }),
      PreserveWhitespace,
    ],
    content: processedInitialContent,
    editorProps: {
      attributes: {
        class: 'whitespace-pre-wrap',
      },
    },
  });

  const addBlogImage = async (imageUrl: string) => {
    editor?.chain().focus().setImage({ src: imageUrl }).run();
  };

  useEffect(() => {
    const handleUpdate = () => {
      if (onChange && editor) {
        // Get HTML with preserved whitespace
        let html = editor.getHTML();
        
        // Process HTML to ensure line breaks are preserved
        html = processHTMLForWhitespace(html);
        
        console.log(html);
        onChange(html);
      }
    };
    editor?.on("update", handleUpdate);

    return () => {
      editor?.off("update", handleUpdate);
    };
  }, [editor, onChange]);

  if (!editor) return <div>Loading...</div>;
  return (
    <div className="border rounded-lg bg-white overflow-hidden">
      <SelectImage
        open={imagesModal}
        onClose={() => setImagesModal(false)}
        onSelect={(image) => {
          addBlogImage(image.url);
          setImagesModal(false);
        }}
      />
      <div className={cn("flex gap-2 p-2 border-b", toolbarClassName)}>
        <Button
          size="icon"
          variant="ghost"
          className={editor.isActive("bold") ? "border" : ""}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <BoldIcon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <ItalicIcon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <Heading1Icon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2Icon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          <Heading3Icon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <ListIcon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        >
          <CodeIcon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            const url = window.prompt("Enter URL");
            if (url) {
              editor
                ?.chain()
                .focus()
                .extendMarkRange("link")
                .setLink({ href: url })
                .run();
            }
          }}
        >
          <LinkIcon />
        </Button>
        <Button
          onClick={() => setImagesModal(true)}
          size="icon"
          variant="ghost"
          className="relative"
        >
          <ImageIcon />
        </Button>
      </div>

      <div onClick={() => editor?.commands.focus()}>
        <EditorContent
          editor={editor}
          className={cn("p-3 min-h-[200px] blog-editor", editorClassName)}
        />
      </div>
    </div>
  );
};
