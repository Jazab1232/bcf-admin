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
import { Checkbox } from "@/components/ui/checkbox";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Switch } from "./ui/switch";
import AdminForm from "./AdminForm";
import DropdownActions from "./DropdownActions";

export type Admin = {
    id: number;
    name: string;
    role: string;
    access: string;
    added: string;
    status: boolean;
};


interface AdminTableProps {
    showHeader: boolean;
    setShowHeader: React.Dispatch<React.SetStateAction<boolean>>;
    onQuickView: (type: string) => void;
    onConfirmAction1?: () => void;
    onConfirmAction2?: () => void;
}

export default function AdminTable({ showHeader, setShowHeader, onQuickView, }: AdminTableProps) {

    console.log('showHEader', showHeader)
    const [showForm, setShowForm] = React.useState(false)
    const data: Admin[] = [
        {
            id: 1,
            name: "Taylor Tayburn",
            role: "Administrator",
            access: "Full - Create, Read, Update and Delete",
            added: "Jan 03, 2025",
            status: true,
        },
        {
            id: 2,
            name: "Janet Janetson",
            role: "Assistant",
            access: "Partial - Create, Read and Update",
            added: "Feb 14, 2025",
            status: true,
        },
    ];
    const [Admins, setAdmins] = React.useState<Admin[]>(data);
    const options = [
        { label: "Edit", onClick: () => { setShowForm(true); setShowHeader(false); } },
        {
            label: "Quick View",
            onClick: () => onQuickView("admin"),
        },
        {
            label: "Merge",
            onClick: () => console.log("Merge!"),
            confirm2: true,
        },
        {
            label: "Delete",
            onClick: () => console.log("Deleted!"),
            confirm1: true,
        },
    ];
    const columns: ColumnDef<Admin>[] = [
        {
            id: "select",
            header: () => (
                <div></div>
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        },
        {
            accessorKey: "name",
            header: "NAME",
            cell: ({ row }) => (
                <div className="text-[#4290E9] cursor-pointer">{row.getValue("name")}</div>
            ),
        },
        {
            accessorKey: "role",
            header: "ROLE",
            cell: ({ row }) => (
                <div className="text-[#666666]">{row.getValue("role")}</div>
            ),
        },
        {
            accessorKey: "access",
            header: "ACCESS",
            cell: ({ row }) => (
                <div className="text-[#666666]">{row.getValue("access")}</div>
            ),
        },
        {
            accessorKey: "added",
            header: "ADDED",
            cell: ({ row }) => (
                <div className="text-[#666666]">{row.getValue("added")}</div>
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
                            setAdmins((prev) =>
                                prev.map((admin) =>
                                    admin.id === id ? { ...admin, status: checked } : admin
                                )
                            );
                        }}
                        className="bg-gray-300 data-[state=checked]:bg-[#6BAE41]"
                    />
                );
            },
        },
        {
            id: "actions",
            enableHiding: false,
            cell: () => {

                return (
                    // <DropdownMenu>
                    //     <DropdownMenuTrigger asChild>
                    //         <Button variant="ghost" className="h-8 w-8 p-0">
                    //             <span className="sr-only">Open menu</span>
                    //             <MoreHorizontal />
                    //         </Button>
                    //     </DropdownMenuTrigger>
                    //     <DropdownMenuContent align="end">
                    //         <DropdownMenuItem
                    //             onClick={() => { setShowForm(true); setShowHeader(false); }}
                    //         >
                    //             Edit
                    //         </DropdownMenuItem>
                    //         <DropdownMenuItem onClick={() => { onQuickView("admin") }}>Quick View</DropdownMenuItem>
                    //         <DropdownMenuItem>Merge</DropdownMenuItem>
                    //         <DropdownMenuItem>Delete</DropdownMenuItem>
                    //     </DropdownMenuContent>
                    // </DropdownMenu>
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
        data: Admins,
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
    console.log('admin', Admins)
    return (
        <div>
            {
                showForm ?
                    <>
                        <AdminForm />
                    </>
                    :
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
            }
        </div>


    );
}