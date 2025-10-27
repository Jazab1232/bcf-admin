export interface ServiceItem {
  service_id: number;
  service_name: string;
  amount: number;
}
export interface OrderSlots {
  slot_date: string;
  start_time: string;
  end_time: string;
}

export interface BillingItem {
  order_id: number;
  order_uuid: string;
  agent_name: string | null;
  agent_uuid: string | null;
  total_amount: number;
  paid_amount: number;
  remaining_amount: number;
  status: string;
  services: ServiceItem[];
  slots: OrderSlots[];
  last_payment_date?: string | null;
  session_created_at?: string | null;
  created_at: string;
}

export const getBillings = async (): Promise<BillingItem[]> => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/billing`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch billing data");

  const json = await res.json();
  return json.data as BillingItem[];
};
