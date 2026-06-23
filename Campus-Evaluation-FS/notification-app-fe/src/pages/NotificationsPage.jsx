import { useMemo, useState } from "react";

import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

const PAGE_SIZE = 6;

function sortByTimestampDesc(items) {
  return [...items].sort((left, right) => {
    const leftTime = new Date(String(left.Timestamp).replace(" ", "T")).getTime();
    const rightTime = new Date(String(right.Timestamp).replace(" ", "T")).getTime();

    return rightTime - leftTime;
  });
}

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");

  const { notifications, loading, error } = useNotifications();

  const sortedNotifications = useMemo(() => sortByTimestampDesc(notifications), [notifications]);

  const filteredNotifications = useMemo(() => {
    if (filter === "All") {
      return sortedNotifications;
    }

    return sortedNotifications.filter((notification) => notification.Type === filter);
  }, [filter, sortedNotifications]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  return (
    <main style={{ padding: 16, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginTop: 0 }}>Notifications</h1>

      <NotificationFilter value={filter} onChange={handleFilterChange} />

      {loading && <p>Loading notifications...</p>}

      {!loading && error && <p>Error: {error}</p>}

      {!loading && !error && filteredNotifications.length === 0 && <p>No notifications found.</p>}

      {!loading && !error && filteredNotifications.length > 0 && (
        <ul style={{ paddingLeft: 20 }}>
          {filteredNotifications.map((notification) => (
            <li key={notification.ID} style={{ marginBottom: 12 }}>
              <strong>{notification.Type}</strong> - {notification.Message}
              <div>{notification.Timestamp}</div>
              <div>{notification.ID}</div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
