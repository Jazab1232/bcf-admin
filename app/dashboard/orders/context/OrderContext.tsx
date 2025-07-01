// app/orders/create/context/OrderContext.tsx
'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { SelectedService } from '../components/Services';
import { Dispatch, SetStateAction } from 'react';

type OrderContextType = {
    selectedAgentId: string | null;
    setSelectedAgentId: (id: string | null) => void;

    selectedListingId: string | null;
    setSelectedListingId: (id: string | null) => void;

    selectedServices: SelectedService[];
    setSelectedServices: Dispatch<SetStateAction<SelectedService[]>>;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
    const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
    const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
    const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);
    return (
        <OrderContext.Provider
            value={{
                selectedAgentId,
                setSelectedAgentId,
                selectedListingId,
                setSelectedListingId,
                selectedServices,
                setSelectedServices,
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export const useOrderContext = () => {
    const context = useContext(OrderContext);
    if (!context) throw new Error('useOrderContext must be used within OrderProvider');
    return context;
};
