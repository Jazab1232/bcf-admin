export interface DiscountPayload {
  name: string;
  type: string;
  percentage: number;
  expiry_date: string;
  services: number[];
  description: string;
  quantity: number;
}
export interface CodePayload {
  type: string;
  percentage: number;
  code_key: string;
  description: string;
}

export async function CreateDiscount(payload: DiscountPayload, token: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const response = await fetch(`${API_URL}/discounts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create discount");
  }

  return data;
}

export async function CreateCode(payload: CodePayload, token: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const response = await fetch(`${API_URL}/discounts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create discount");
  }

  return data;
}

export async function GetDiscount(token: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  try {
    const response = await fetch(`${API_URL}/discounts`, {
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

    const discounts = await response.json();
    console.log("Discounts", discounts);

    return discounts;
  } catch (error) {
    console.error("Failed to fetch discounts data:", error);
    throw error;
  }
}

export async function GetServices(token: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  try {
    const response = await fetch(`${API_URL}/services`, {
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

    const services = await response.json();
    console.log("Services", services);

    return services;
  } catch (error) {
    console.error("Failed to fetch services data:", error);
    throw error;
  }
}

export async function GetOne(token: string, uuid: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  try {
    const response = await fetch(`${API_URL}/discounts/${uuid}`, {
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

    const discount = await response.json();
    return discount;
  } catch (error) {
    console.error("Failed to fetch discount data:", error);
    throw error;
  }
}
