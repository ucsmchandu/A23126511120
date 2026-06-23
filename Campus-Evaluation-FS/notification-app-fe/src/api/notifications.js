const DEFAULT_ENDPOINT = "http://localhost:3000/all/notifications";



export async function fetchNotifications() {
    const endpoint=DEFAULT_ENDPOINT;
    const response = await fetch(endpoint, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const payload = await response.json();

    return payload.data;
}
