'use client';
import { useQuery } from '@tanstack/react-query';
import classNames from 'classnames';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Button,
  Modal,
  ModalBody,
  ModalContainer,
  ModalDialog,
  ModalHeader,
  ModalHeading,
  ModalOverlay
} from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';

interface PromptTemplatesModalProps {
  show: boolean;
  onClose: () => void;
}

interface FileTreeNode {
  name: string;
  path: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileTreeNode[];
}

export const PromptTemplatesModal: React.FC<PromptTemplatesModalProps> = ({ show, onClose }) => {
  const { data: templatesFromBackend, isLoading } = useQuery({
    queryKey: ['promptTemplates'],
    queryFn: () => httpClient.get('/adgen/chat-with-data/prompts'),
    enabled: show
  });
  const { templates, setTemplates } = useChatWithDataContext();

  useEffect(() => {
    if (templatesFromBackend && !templates) {
      setTemplates(templatesFromBackend);
    }
  }, [templatesFromBackend, templates, setTemplates]);

  const handleTemplateChange = (promptPath: string, newValue: string) => {
    if (templates) {
      setTemplates({
        ...templates,
        [promptPath]: newValue
      });
    }
  };

  const handleReset = () => {
    if (templatesFromBackend) {
      setTemplates(templatesFromBackend);
    }
  };

  const [selectedTemplate, setSelectedTemplate] = useState<string>('');

  // Convert flat template structure to tree
  const fileTree = useMemo(() => {
    if (!templates) return [];

    const tree: FileTreeNode[] = [];

    Object.entries(templates).forEach(([path, content]) => {
      const parts = path.split('/');
      let currentLevel = tree;

      parts.forEach((part, index) => {
        const isFile = index === parts.length - 1;
        const existing = currentLevel.find((node) => node.name === part);

        if (existing) {
          if (!isFile) {
            currentLevel = existing.children!;
          }
        } else {
          const newNode: FileTreeNode = {
            name: part,
            path: parts.slice(0, index + 1).join('/'),
            type: isFile ? 'file' : 'folder',
            ...(isFile ? { content } : { children: [] })
          };

          currentLevel.push(newNode);
          if (!isFile) {
            currentLevel = newNode.children!;
          }
        }
      });
    });

    // Sort function for the tree nodes
    const sortNodes = (nodes: FileTreeNode[]): FileTreeNode[] => {
      return nodes
        .sort((a, b) => {
          // Sort folders before files
          if (a.type !== b.type) {
            return a.type === 'folder' ? -1 : 1;
          }
          // Sort alphabetically by name
          return a.name.localeCompare(b.name);
        })
        .map((node) => {
          if (node.children) {
            return { ...node, children: sortNodes(node.children) };
          }
          return node;
        });
    };

    return sortNodes(tree);
  }, [templates]);

  const renderTreeNode = (node: FileTreeNode) => (
    <div key={node.path} className='pl-2'>
      {node.type === 'folder' ? (
        <div>
          <div className='text-sm text-gray-700'>{node.name}</div>
          <div className='ml-2'>{node.children?.map((child) => renderTreeNode(child))}</div>
        </div>
      ) : (
        <button
          className={classNames(
            'w-full text-left py-1 px-2 text-sm rounded',
            selectedTemplate === node.path
              ? 'bg-blue-50 text-blue-700'
              : 'text-gray-600 hover:bg-gray-50'
          )}
          onClick={() => setSelectedTemplate(node.path)}
        >
          {node.name}
        </button>
      )}
    </div>
  );

  return (
    <Modal show={show} onClose={onClose} size='5xl' title='Prompt Templates'>
      <ModalBody>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <div className='flex h-[600px]'>
            {/* Sidebar */}
            <div className='w-64 border-r border-gray-200 overflow-y-auto p-2'>
              {fileTree.map((node) => renderTreeNode(node))}
            </div>

            {/* Content */}
            <div className='flex-1 p-4'>
              {selectedTemplate ? (
                <div className='h-full'>
                  <textarea
                    value={templates[selectedTemplate]}
                    onChange={(e) => handleTemplateChange(selectedTemplate, e.target.value)}
                    className='w-full h-full text-sm p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 font-mono'
                  />
                </div>
              ) : (
                <div className='text-gray-500 text-center mt-8'>Select a template file to edit</div>
              )}
            </div>
          </div>
        )}
        <div className='mt-4'>
          <Button size='md' color='tertiary' onClick={handleReset}>
            Reset All to Default
          </Button>
        </div>
      </ModalBody>
    </Modal>
  );
};
