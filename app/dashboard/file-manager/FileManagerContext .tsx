'use client';
import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import { SelectedFiles } from './components/HDRStill';
type PreviewFile = {
    file: File;
    upload: boolean;
}
type FileManagerContextType = {
    files: File[];
    setFiles: Dispatch<SetStateAction<File[]>>;

    selectedFiles: SelectedFiles[];
    setSelectedFiles: Dispatch<SetStateAction<SelectedFiles[]>>;

    selectedVideoFiles: SelectedFiles[];
    setSelectedVideoFiles: Dispatch<SetStateAction<SelectedFiles[]>>;

    floorFiles: SelectedFiles[];
    setFloorFiles: Dispatch<SetStateAction<SelectedFiles[]>>;

    brandedLink: string;
    setBrandedLink: (value: string) => void;

    unbrandedLink: string;
    setUnbrandedLink: (value: string) => void;

    brandedSelected: boolean;
    setBrandedSelected: (value: boolean) => void;

    unBrandedSelected: boolean;
    setUnBrandedSelected: (value: boolean) => void;

    previewFiles: PreviewFile[];
    setPreviewFiles: Dispatch<SetStateAction<PreviewFile[]>>;
};

const FileManagerContext = createContext<FileManagerContextType | undefined>(undefined);

export const FileManagerProvider = ({ children }: { children: ReactNode }) => {
    const [files, setFiles] = useState<File[]>([]);
    const [selectedFiles, setSelectedFiles] = useState<SelectedFiles[]>([]);
    const [selectedVideoFiles, setSelectedVideoFiles] = useState<SelectedFiles[]>([]);
    const [brandedLink, setBrandedLink] = useState('');
    const [unbrandedLink, setUnbrandedLink] = useState('');
    const [floorFiles, setFloorFiles] = useState<SelectedFiles[]>([]);
    const [brandedSelected, setBrandedSelected] = useState(false);
    const [unBrandedSelected, setUnBrandedSelected] = useState(false);
    const [previewFiles, setPreviewFiles] = useState<PreviewFile[]>([]);
    console.log('selectedFiles', selectedFiles);

    return (
        <FileManagerContext.Provider value={{ files, setFiles, floorFiles, setFloorFiles, selectedFiles, setSelectedFiles, brandedLink, setBrandedLink, unbrandedLink, setUnbrandedLink, brandedSelected, setBrandedSelected, unBrandedSelected, setUnBrandedSelected, previewFiles, setPreviewFiles, selectedVideoFiles, setSelectedVideoFiles }}>
            {children}
        </FileManagerContext.Provider>
    );
};

export const useFileManagerContext = () => {
    const context = useContext(FileManagerContext);
    if (!context) {
        throw new Error('useFileManagerContext must be used within a FileManagerProvider');
    }
    return context;
};
