'use client';

import { BoldIcon, ItalicIcon, ListBulletIcon, NumberedListIcon } from '@heroicons/react/20/solid';
import {
  EditorBubble,
  EditorBubbleItem,
  EditorContent,
  EditorRoot,
  JSONContent,
  Placeholder,
  StarterKit,
  useEditor
} from 'novel';

import './editor.css';

const SimpleBubbleMenu = () => {
  const { editor } = useEditor();

  if (!editor) {
    return null;
  }

  const items = [
    {
      name: 'bold',
      icon: BoldIcon,
      isActive: () => editor.isActive('bold'),
      command: () => editor.chain().focus().toggleBold().run()
    },
    {
      name: 'italic',
      icon: ItalicIcon,
      isActive: () => editor.isActive('italic'),
      command: () => editor.chain().focus().toggleItalic().run()
    },
    {
      name: 'bulletList',
      icon: ListBulletIcon,
      isActive: () => editor.isActive('bulletList'),
      command: () => editor.chain().focus().toggleBulletList().run()
    },
    {
      name: 'orderedList',
      icon: NumberedListIcon,
      isActive: () => editor.isActive('orderedList'),
      command: () => editor.chain().focus().toggleOrderedList().run()
    }
  ];

  return (
    <div className='flex gap-1 p-1'>
      {items.map((item, index) => (
        <EditorBubbleItem
          key={index}
          onSelect={() => {
            item.command();
          }}
        >
          <button
            className={`p-2 text-sm hover:bg-gray-100/80 rounded transition-colors ${
              item.isActive()
                ? 'bg-gray-100 hover:bg-gray-100/80 text-primary-500'
                : 'text-gray-700'
            }`}
            type='button'
            title={item.name}
          >
            <item.icon className='h-4 w-4' />
          </button>
        </EditorBubbleItem>
      ))}
    </div>
  );
};

export const RichTextEditor: React.FC<{
  content: JSONContent;
  setContent: (content: JSONContent) => void;
}> = ({ content, setContent }) => {
  return (
    <div className='w-full h-full [&>div]:h-full [&>div>div:first-child]:h-full'>
      <EditorRoot>
        <EditorContent
          extensions={[
            StarterKit.configure({}),
            Placeholder.configure({
              placeholder: 'Write some context...'
            })
          ]}
          initialContent={content}
          onUpdate={({ editor }) => {
            const json = editor.getJSON();

            setContent(json);
          }}
          editorProps={{
            attributes: {
              class: 'max-w-full min-h-full h-full p-2'
            }
          }}
        >
          <EditorBubble
            tippyOptions={{
              placement: 'top'
            }}
            className='flex w-fit max-w-[90vw] rounded bg-white [box-shadow:_0px_4px_8px_0px_rgba(10,_33,_31,_0.08)]'
          >
            <SimpleBubbleMenu />
          </EditorBubble>
        </EditorContent>
      </EditorRoot>
    </div>
  );
};
