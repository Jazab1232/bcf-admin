import { api } from "@/lib/api";

export interface ListingsPayload {
    address?: string | null;
}

export interface FetchErrors {
    status?: boolean,
    message?: string,
    errors?: string[]

}
export interface UpdateListingPayload {
    status?: boolean,

}

export async function GetListing(token: string) {

    try {
        const response = await api.get(`/properties`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (response.status !== 200) {
            throw new Error(response.data.message || `Request failed with status ${response.status}`);
        }

        const adminData = await response.data;
        return adminData;
    } catch (error) {
        console.error("Failed to fetch admin data:", error);
        throw error;
    }
}
export async function CreateListings(payload: ListingsPayload, token: string) {

    const response = await api.post(`/properties`, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    const data = await response.data;

    if (response.status !== 200) {
        const error = new Error(data.message || 'Request failed');
        (error as FetchErrors).errors = data.errors;
        throw error;
    }

    return data;
}
export async function EditListings(userId: string, payload: ListingsPayload, token: string) {

    const updatedPayload = {
        ...payload,
        _method: 'PUT',
    };

    const response = await api.post(`/properties/${userId}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedPayload),
    });

    const data = await response.data;

    if (response.status !== 200) {
        const error = new Error(data.message || 'Request failed');
        (error as FetchErrors).errors = data.errors;
        throw error;
    }


    return data;
}
export async function GetOneListing(token: string, userId: string) {

    try {
        const response = await api.get(`/properties/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (response.status !== 200) {
            throw new Error(response.data.message || `Request failed with status ${response.status}`);
        }

        const adminData = await response.data;
        return adminData;
    } catch (error) {
        console.error("Failed to fetch admin data:", error);
        throw error;
    }
}

export async function UpdateListingStatus(listingId: string, payload: UpdateListingPayload, token: string) {

    const response = await api.put(`/properties/${listingId}/status`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });

    const data = await response.data;

    if (response.status !== 200) {
        throw new Error(data.message || 'Failed to update user');
    }

    return data;
}

export async function DeleteListing(listingId: string, token: string) {

    const response = await api.post(`/properties/${listingId}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ _method: 'DELETE' }),
    });

    const data = await response.data;

    if (response.status !== 200) {
        throw new Error(data.message || 'Failed to delete user');
    }

    return data;
}
export async function fetchMlsData(token: string, mls_id: string) {
    try {
        const response = await api.get(`/vendor/fetch-mls-data/?mls_number=${mls_id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        }
        );
        if (response.status !== 200) {
            throw new Error(response.data.message || `Request failed with status ${response.status}`);
        }
        const mlsData = await response.data;
        return mlsData;
        // return response;
    } catch (error) {
        console.error("Failed to fetch MLS data:", error);
        return error;
    }
}