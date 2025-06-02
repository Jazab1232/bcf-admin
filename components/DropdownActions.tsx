// components/DropdownActions.tsx
"use client"

import React, { useState } from "react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import ConfirmationDialog from "./ConfirmationDialog"

type Option = {
  label: string
  onClick?: () => void
  confirm?: boolean
}

type Props = {
  options: Option[]
}

const DropdownActions: React.FC<Props> = ({ options }) => {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const [showAgain, setShowAgain] = useState(true)

  const handleItemClick = (option: Option) => {
    if (option.confirm && showAgain) {
      setPendingAction(() => option.onClick)
      setConfirmOpen(true)
    } else {
      option.onClick?.()
    }
  }

  const confirmAndExecute = () => {
    pendingAction?.()
    setPendingAction(null)
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="rounded-none bg-[#F3F3F3] text-[16px] font-[500] text-[#666666]">
          {options.map((option, i) => (
            <DropdownMenuItem
              className="cursor-pointer"
              key={i}
              onClick={() => handleItemClick(option)}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmationDialog
        open={confirmOpen}
        setOpen={setConfirmOpen}
        onConfirm={confirmAndExecute}
        showAgain={showAgain}
        toggleShowAgain={() => setShowAgain(!showAgain)}
      />
    </>
  )
}

export default DropdownActions
