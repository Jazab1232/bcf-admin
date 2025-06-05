"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import DropdownActions from "@/components/DropdownActions";

type Listing = {
  address: string;
  location: string;
  agent: string;
  added: string;
  status: boolean;
};

type ListingsTableProps = {
  data: Listing[];
  onQuickView: (type: "agent" | "listing") => void;
  onConfirmAction1?: () => void;
};

const ListingsTable: React.FC<ListingsTableProps> = ({
  data,
  onQuickView,
}) => {
  const options = [
    { label: "Edit", onClick: () => console.log("Edit clicked") },
    {
      label: "Quick View",
      onClick: () => onQuickView("listing"),
    },
    {
      label: "Delete",
      onClick: () => console.log("Deleted!"),
      confirm1: true,
    },
  ];

  return (
    <div className="w-full max-w-full overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="font-alexandria !overflow-x-auto whitespace-nowrap min-w-[800px]">
          <TableHeader>
            <TableRow className="bg-[#E4E4E4] font-alexandria h-[54px] hover:bg-[#E4E4E4]">
              <TableHead className="text-[14px] font-[700] text-[#7D7D7D] pl-[20px]">Address</TableHead>
              <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Location</TableHead>
              <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Agent</TableHead>
              <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Added</TableHead>
              <TableHead className="text-[14px] font-[700] text-[#7D7D7D]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>No listings available.</TableCell>
              </TableRow>
            ) : (
              data.map((listing, i) => (
                <TableRow key={i}>
                  <TableCell
                    onClick={() => onQuickView("listing")}
                    className="text-[15px] font-[400] text-[#4290E9] pl-[20px] cursor-pointer hover:underline"
                  >
                    {listing.address}
                  </TableCell>
                  <TableCell className="text-[15px] font-[400] text-[#7D7D7D]">
                    {listing.location}
                  </TableCell>
                  <TableCell
                    onClick={() => onQuickView("agent")}
                    className="text-[15px] font-[400] text-[#4290E9] cursor-pointer hover:underline"
                  >
                    {listing.agent}
                  </TableCell>
                  <TableCell className="text-[15px] font-[400] text-[#7D7D7D]">
                    {listing.added}
                  </TableCell>
                  <TableCell className="text-[15px] font-[400] text-[#7D7D7D] flex justify-between items-center gap-2 pr-[20px]">
                    <Switch
                      checked={listing.status}
                      className={`${listing.status ? "!bg-[#6BAE41]" : "!bg-[#E06D5E]"
                        } data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-red-500`}
                    />
                    <DropdownActions options={options} />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ListingsTable;
