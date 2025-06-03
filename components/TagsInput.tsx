'use client';

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

export function TagsInput() {
    const [tags, setTags] = useState<string[]>([
        "Admin: realtorname@mail.com",
        "surname@mail.com",
        "realtor@mail.com",
    ]);
    const [inputValue, setInputValue] = useState("");

    const addTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && inputValue.trim()) {
            e.preventDefault();
            if (!tags.includes(inputValue.trim())) {
                setTags([...tags, inputValue.trim()]);
            }
            setInputValue("");
        }
    };

    const removeTag = (tag: string) => {
        setTags(tags.filter(t => t !== tag));
    };

    return (
        <div className="w-full min-h-[67px] h-fit border border-gray-300 rounded-lg p-2 flex flex-wrap gap-2 bg-[#F2F2F2]">
            {tags.map((tag, index) => (
                <div
                    key={index}
                    className="flex items-center bg-[#EAEAEA] rounded-full px-3 py-1 text-sm text-[#333]"
                >
                    <span className="mr-2">{tag}</span>
                    <X
                        className="h-4 w-4 text-red-400 cursor-pointer hover:text-red-600"
                        onClick={() => removeTag(tag)}
                    />
                </div>
            ))}
            <Input
                type="text"
                className="flex-1 border-none shadow-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 min-w-[150px] text-sm"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={addTag}
            />
        </div>
    );
}
