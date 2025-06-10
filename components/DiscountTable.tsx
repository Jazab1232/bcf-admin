"use client";
import * as React from "react";
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Switch } from "./ui/switch";
import DropdownActions from "./DropdownActions";
//import { useRouter } from "next/navigation";

export type Discount = {
    id: number;
    label: string;
    description: string;
    quantity: number;
    discount: number;
    status: boolean;
};



export default function DiscountTable() {
    // const router = useRouter();
    const data: Discount[] = [
        {
            id: 1,
            label: "3+ Services",
            description: "3 or more services = 5% discount",
            quantity: 3,
            discount: 5,
            status: true,
        },
        {
            id: 2,
            label: "3+ Services",
            description: "4 or more services = 8% discount",
            quantity: 4,
            discount: 8,
            status: true,
        },
        {
            id: 3,
            label: "5+ Services",
            description: "5 or more services = 10% discount",
            quantity: 5,
            discount: 10,
            status: true,
        },
        {
            id: 4,
            label: "EASTER20",
            description: "Special Easter discount of 20% if Code Key entered before April 20...",
            quantity: 10,
            discount: 20,
            status: true,
        },
        {
            id: 5,
            label: "XMAS15",
            description: "Christmas discount of 15% until new year!",
            quantity: 5,
            discount: 15,
            status: true,
        },
    ];
    const [discounts, setDiscounts] = React.useState<Discount[]>(data);
    const options = [
        {
            label: "Edit",
            onClick: () => console.log("edit"),
        },
        {
            label: "Delete",
            onClick: () => console.log("Deleted!"),
            confirm1: true,
        },
    ];
    const columns: ColumnDef<Discount>[] = [

        {
            accessorKey: "label",
            header: "LABEL",
            cell: ({ row }) => (
                <div className="text-[#666666] cursor-pointer">{row.getValue("label")}</div>
            ),
        },
        {
            accessorKey: "description",
            header: "DESCRIPTION",
            cell: ({ row }) => (
                <div className="text-[#666666]">{row.getValue("description")}</div>
            ),
        },
        {
            accessorKey: "quantity",
            header: "QTY",
            cell: ({ row }) => (
                <div className="text-[#666666]">{row.getValue("quantity")}</div>
            ),
        },
        {
            accessorKey: "discount",
            header: "DISCOUNT",
            cell: ({ row }) => (
                <div className="text-[#666666]">{row.getValue("discount")}%</div>
            ),
        },
        {
            accessorKey: "status",
            header: "STATUS",
            cell: ({ row }) => {
                const status = row.getValue("status") as boolean;
                const id = row.original.id;

                return (
                    <Switch
                        checked={status}
                        onCheckedChange={(checked) => {
                            setDiscounts((prev) =>
                                prev.map((discount) =>
                                    discount.id === id ? { ...discount, status: checked } : discount
                                )
                            );
                        }}
                        className="data-[state=unchecked]:bg-[#E06D5E] data-[state=checked]:bg-[#6BAE41]"
                    />
                );
            },
        },
        {
            id: "actions",
            enableHiding: false,
            cell: () => {

                return (
                    <DropdownActions options={options} />
                );
            },
        },
    ];
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
        []
    );
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});
    const table = useReactTable({
        data: discounts,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    });
    return (
        <div className="w-full">
            <div className="rounded-none border">
                <Table className="font-alexandria">
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id} className="text-sm text-[#666666] font-bold h-[54px] bg-[#E4E4E4]">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody className="text-[15px] font-normal">
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}