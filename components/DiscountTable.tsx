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
import AddDiscountDialog from "./AddDiscountDialog";
//import { useRouter } from "next/navigation";

export type Discount = {
    id: number;
    name: string;
    description: string;
    quantity: number;
    percentage: number;
    status: boolean;
    type: string;
    uuid: string;
    code_key: string;
};
interface SelectedDiscount {
    uuid?: string;
    type?: string;
}


export default function DiscountTable() {
    const [selectedDiscount, setSelectedDiscount] = React.useState<SelectedDiscount | null>(null);
    const [discounts, setDiscounts] = React.useState<Discount[]>();
    const [openAddDiscountDialog, setOpenAddDiscountDialog] = React.useState(false);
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
    const options = (row: Discount) => [
        {
            label: "Edit",
            onClick: () => {
                setSelectedDiscount({ uuid: row.uuid, type: row.type });
                setOpenAddDiscountDialog(true);
            },
        },
        {
            label: "Delete",
            onClick: () => console.log("Deleted!"),
            confirm1: true,
        },
    ];
    const columns: ColumnDef<Discount>[] = [

        {
            id: "label", // Custom ID (not accessorKey)
            header: "LABEL",
            cell: ({ row }) => {
                const original = row.original as { name?: string; code_key?: string };
                const name = original.name;
                const code_key = original.code_key;

                const displayValue =
                    name && name.trim() !== "" ? name : code_key || "n/a";

                return <div className="text-[#666666]">{displayValue}</div>;
            },
        }
        ,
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
                        ? `${Number(value)}%`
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
            cell: ({ row }) => {

                return (
                    <DropdownActions options={options(row.original)} />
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
    console.log(discounts);
    return (
        <div className="w-full">
            <div className="rounded-none border">
                <AddDiscountDialog
                    type={selectedDiscount?.type}
                    uuid={selectedDiscount?.uuid}
                    open={openAddDiscountDialog}
                    setOpen={setOpenAddDiscountDialog}
                />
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