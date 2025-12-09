'use client'
import { AppSidebar } from "@/components/app-sidebar";
import ScrollToTop from "@/components/ScrollToTop";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState, Suspense } from "react";
import { OrderProvider } from "./orders/context/OrderContext";
import ProtectedAdminRoute from "@/components/ProtectedAdminRoute";
import { UnsavedProvider } from "../context/UnsavedContext";

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams(); // Now safe inside Suspense
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/login");
        } else {
            setIsCheckingAuth(false);
        }
    }, [router]);

    const shouldHideSidebar = (() => {
        const isFileManagerRoute = pathname.includes("/file-manager");

        if (!isFileManagerRoute) {
            return false;
        }

        const isListing = searchParams.get('listingId');
        return !isListing;
    })();

    if (isCheckingAuth) {
        return null;
    }

    return (
        <div className="flex min-h-screen w-full">
            <UnsavedProvider>
                <OrderProvider>
                    <SidebarProvider>
                        {!shouldHideSidebar && <AppSidebar variant="inset" />}
                        <div className="flex-1 overflow-x-hidden font-alexandria">
                            <SidebarInset />
                            <ProtectedAdminRoute>
                                {children}
                            </ProtectedAdminRoute>
                            <ScrollToTop />
                        </div>
                    </SidebarProvider>
                </OrderProvider>
            </UnsavedProvider>
        </div>
    );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <DashboardLayoutContent>
                {children}
            </DashboardLayoutContent>
        </Suspense>
    );
}