export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: number;
  mimeType?: string;
  url?: string;
  parentId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FolderItem {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: string;
}

export interface FileStats {
  totalFiles: number;
  totalFolders: number;
  totalSize: number;
}

export interface FileManagerContext {
  currentPath: FileItem[];
  selectedFiles: FileItem[];
  setCurrentPath: (path: FileItem[]) => void;
  setSelectedFiles: (files: FileItem[]) => void;
  refreshFiles: () => void;
}
