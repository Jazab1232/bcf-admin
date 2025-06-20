'use client'
import React from 'react'
import { X } from 'lucide-react'
import { AlertDialog, AlertDialogContent, AlertDialogTitle } from './ui/alert-dialog'
import Image from 'next/image'

interface ImagePopupProps {
  imageUrl?: string
  open: boolean
  onClose: () => void
}

export default function ImagePopup({ imageUrl, open, onClose }: ImagePopupProps) {
  const fallbackImage = '/placeholder.png'
  const src = imageUrl || fallbackImage

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-[90vw] max-h-[90vh] p-0 overflow-hidden relative bg-transparent shadow-none border-none">
        
        <AlertDialogTitle className="sr-only">Image Preview</AlertDialogTitle>

        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-10 bg-white p-1 rounded-full shadow-md hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-[80vw] h-[80vh]">
          <Image
            unoptimized
            src={src}
            alt="Image Preview"
            fill
            className="object-contain"
          />
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
