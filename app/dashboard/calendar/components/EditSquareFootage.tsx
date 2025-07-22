'use client';
import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";

interface Field {
  id: number;
  label: string;
  value: number;
  checked: boolean;
}

let uniqueId = 0;

export default function EditSquareFootage() {
  const [levels, setLevels] = useState<Field[]>([
    { id: uniqueId++, label: '1st Level', value: 0, checked: false },
    { id: uniqueId++, label: '2nd Level', value: 0, checked: false },
    { id: uniqueId++, label: '3rd Level', value: 0, checked: false },
  ]);

  const [extras, setExtras] = useState<Field[]>([
    { id: uniqueId++, label: 'Garage', value: 0, checked: false },
    { id: uniqueId++, label: 'Mechanical', value: 0, checked: false },
    { id: uniqueId++, label: 'Storage', value: 0, checked: false },
  ]);

  const handleChange = (id: number, list: Field[], setList: React.Dispatch<React.SetStateAction<Field[]>>, field: Partial<Field>) => {
    setList(list.map(item => item.id === id ? { ...item, ...field } : item));
  };

  const handleRemove = (id: number, list: Field[], setList: React.Dispatch<React.SetStateAction<Field[]>>) => {
    setList(list.filter(item => item.id !== id));
  };

  const handleAdd = (setList: React.Dispatch<React.SetStateAction<Field[]>>, defaultLabel: string) => {
    setList(prev => [
      ...prev,
      { id: uniqueId++, label: defaultLabel, value: 0, checked: false },
    ]);
  };

  const total = (list: Field[]) =>
    list.reduce((sum, item) => item.checked ? sum + (Number(item.value) || 0) : sum, 0);

  return (
    <div className="bg-[#F5F5F5] p-4 rounded border border-gray-300 text-[14px] text-[#666666] font-alexandria space-y-6">
      <div className="text-[16px] font-medium">123 77 Street SE Vancouver</div>

      {/* Chargeable Levels */}
      <div className="space-y-3">
        <div className="text-[14px] font-semibold">Chargeable</div>
        {levels.map(field => (
          <div key={field.id} className="flex items-center gap-2">
            <Checkbox
              checked={field.checked}
              onCheckedChange={(val) => handleChange(field.id, levels, setLevels, { checked: !!val })}
            />
            <span className="w-[120px]">{field.label}</span>
            <Input
              type="number"
              value={field.value}
              onChange={(e) => handleChange(field.id, levels, setLevels, { value: Number(e.target.value) })}
              className="w-[130px] h-[42px]"
            />
            <span>FT²</span>
            <Button
              variant="ghost"
              size="icon"
              className="text-[#666666] hover:text-red-500 "
              onClick={() => handleRemove(field.id, levels, setLevels)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}

        <div className="border-t border-dashed border-gray-400 my-2"></div>
        <div className="flex justify-start items-center gap-x-5">
          <span>Total:</span>
          <span>{total(levels)} FT²</span>
        </div>

        <Button className='bg-[#4290E9]' variant="default" onClick={() => handleAdd(setLevels, `Level ${levels.length + 1}`)}>
          Add a Level
        </Button>
      </div>

      {/* Extra Fields */}
      <div className="space-y-3">
        {extras.map(field => (
          <div key={field.id} className="flex items-center gap-2">
            <Checkbox
              checked={field.checked}
              onCheckedChange={(val) => handleChange(field.id, extras, setExtras, { checked: !!val })}
            />
            <span className="w-[120px]">{field.label}</span>
            <Input
              type="number"
              value={field.value}
              onChange={(e) => handleChange(field.id, extras, setExtras, { value: Number(e.target.value) })}
              className="w-[130px] h-[42px]"
            />
            <span>FT²</span>
            <Button
              variant="ghost"
              size="icon"
              className="text-[#666666] hover:text-red-500"
              onClick={() => handleRemove(field.id, extras, setExtras)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}

        <div className="border-t border-dashed border-gray-400 my-2"></div>
        <div className="flex justify-start items-center gap-x-5">
          <span>Total:</span>
          <span>{total(extras)} FT²</span>
        </div>

        <Button className='bg-[#4290E9]' variant="default" onClick={() => handleAdd(setExtras, `Custom`)}>
          Add a Custom Field
        </Button>
      </div>
    </div>
  );
}
