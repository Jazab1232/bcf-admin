type CreatePayload = {
    email: string;
    password: string;
    notification: boolean;
    viewAppointments: boolean;
    bookAppointments: boolean;
    editAppointments: boolean;
    createOrders: boolean;
    editOrders: boolean;
    accessBilling: boolean;
    CompanyLogofileName: string;
    CompanyLogoUrl: string;
    AvatarfileName: string;
    avatarUrl: string;
    CompanyBannerfileName: string;
    CompanyBannerUrl: string;
};

type CreateResponse = {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
};

export async function Create(payload: CreatePayload): Promise<CreateResponse> {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const res = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message || "Create failed");
    }

    return await res.json();
}
export async function Get(){
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const res = await fetch(`${API_URL}/users`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message || "Create failed");
    }

    return await res.json();
}
