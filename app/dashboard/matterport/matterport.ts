// --- API Types ---
export interface SlideShowSettings {
  slide_delay: string;
  transitions: string;
  background_audio: string;
  auto_play: "0" | "1";
  video_overlay: "0" | "1";
}

export interface OrderApi {
  id: number;
  agent: {
    id: number;
    first_name: string;
    last_name: string;
    uuid: string;
    avatar_url: string | null;
    company_banner_url: string | null;
    company_logo_url: string | null;
  };
  uuid: string;
  property_id: number;
  property: {
    id: number;
    uuid: string;
    address: string;
  };
  agent_id: number | null;
  property_address: string;
  property_location: string;
  amount: string;
  payment_status: "PAID" | "PENDING" | "FAILED";
  order_status: string;
  created_at: string;
  updated_at: string;
}

export interface MatterportApiResponse {
  id: number;
  uuid: string;
  order_id: number;
  slide_show: SlideShowSettings;
  created_at: string;
  updated_at: string;
  orders: OrderApi;
}
export enum MatterportStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export enum MatterportRenewalAction {
  RENEW = "RENEW",
}
// --- Ad Type ---
export interface MatterportAd {
  agentName: string;
  orderNumber: `#${string}`; // enforces #0001 format
  propertyuuid: string;
  orderuud: string;
  address: string;
  reminderDate: string; // formatted date string
  renewalDate: string; // formatted date string
  status: MatterportStatus;
  renewal: MatterportRenewalAction;
}

export async function GetMatterPort(token: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  try {
    const response = await fetch(`${API_URL}/matterport`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(
        error.message || `Request failed with status ${response.status}`
      );
    }

    const adminData = await response.json();
    return adminData;
  } catch (error) {
    console.error("Failed to fetch admin data:", error);
    throw error;
  }
}
// --- Mapper ---
export const mapMatterportApiToAd = (
  api: MatterportApiResponse
): MatterportAd => {
  return {
    agentName: `${api.orders.agent?.first_name ?? "N/A"} ${
      api.orders.agent?.last_name ?? ""
    }`.trim(), // safe fallback
    orderNumber: `#${api.orders.id}`,
    orderuud: api.orders.uuid,
    propertyuuid: api.orders.property.uuid,
    address: `${api.orders.property_address}, ${api.orders.property_location}`,
    reminderDate: new Date(
      new Date(api.updated_at).setDate(new Date(api.updated_at).getDate())
    ).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),

    renewalDate: new Date(
      new Date(api.updated_at).setDate(new Date(api.updated_at).getDate() + 10)
    ).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
    status:
      api.orders.payment_status === "PAID"
        ? MatterportStatus.ACTIVE
        : MatterportStatus.INACTIVE,
    renewal: MatterportRenewalAction.RENEW,
  };
};
