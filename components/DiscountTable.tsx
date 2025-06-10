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
import { GetDiscount } from "@/app/dashboard/global-settings/global-settings";
//import { useRouter } from "next/navigation";

export type Discount = {
    id: number;
    name: string;
    description: string;
    quantity: number;
    percentage: number;
    status: boolean;
};



export default function DiscountTable() {
    // const data: Discount[] = [
    //     {
    //         id: 1,
    //         label: "3+ Services",
    //         description: "3 or more services = 5% discount",
    //         quantity: 3,
    //         discount: 5,
    //         status: true,
    //     },
    //     {
    //         id: 2,
    //         label: "3+ Services",
    //         description: "4 or more services = 8% discount",
    //         quantity: 4,
    //         discount: 8,
    //         status: true,
    //     },
    //     {
    //         id: 3,
    //         label: "5+ Services",
    //         description: "5 or more services = 10% discount",
    //         quantity: 5,
    //         discount: 10,
    //         status: true,
    //     },
    //     {
    //         id: 4,
    //         label: "EASTER20",
    //         description: "Special Easter discount of 20% if Code Key entered before April 20...",
    //         quantity: 10,
    //         discount: 20,
    //         status: true,
    //     },
    //     {
    //         id: 5,
    //         label: "XMAS15",
    //         description: "Christmas discount of 15% until new year!",
    //         quantity: 5,
    //         discount: 15,
    //         status: true,
    //     },
    // ];

    const [discounts, setDiscounts] = React.useState<Discount[]>();
    React.useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            console.log('Token not found.');
            return;
        }

        GetDiscount(token)
            .then(data => setDiscounts(Array.isArray(data.data) ? data.data : []))
            .catch(err => console.log(err.message));
    }, []);
    // const router = useRouter();
    console.log("discount", discounts)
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
            accessorKey: "name",
            header: "LABEL",
            cell: ({ row }) => (
                <div className="text-[#666666]">
                    {row.getValue("name") || row.getValue("name") === 0
                        ? row.getValue("name")
                        : "n/a"}
                </div>
            ),
        },
        {
            accessorKey: "description",
            header: "DESCRIPTION",
            cell: ({ row }) => (
                <div className="text-[#666666]">
                    {row.getValue("description") || row.getValue("description") === 0
                        ? row.getValue("description")
                        : "n/a"}
                </div>
            ),
        },
        {
            accessorKey: "quantity",
            header: "QTY",
            cell: ({ row }) => (
                <div className="text-[#666666]">
                    {row.getValue("quantity") || row.getValue("quantity") === 0
                        ? row.getValue("quantity")
                        : "n/a"}
                </div>
            ),
        },
        {
            accessorKey: "percentage",
            header: "DISCOUNT",
            cell: ({ row }) => {
                const value = row.getValue("percentage");
                const displayValue =
                    value || value === 0
                        ? `${Math.floor(Number(value))}%`
                        : "n/a";
                return <div className="text-[#666666]">{displayValue}</div>;
            },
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
                                prev?.map((discount) =>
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
        data: discounts ?? [],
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