import { useContext } from "react";
import { AlertContext } from "../../context/AlertContext";

export default function AlertBanner() {
    const { alerts, clearAll } = useContext(AlertContext);
    const activeAlerts = alerts.filter(a => a.sent);

    if (activeAlerts.length === 0) return null;

    return (
        <div className="bg-ink text-paper w-full">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex justify-between items-start md:items-center">
                <div className="flex-1 space-y-2 md:space-y-0 text-sm font-mono font-medium">
                    {activeAlerts.map(alert => (
                        <div key={alert.id}>
                            <span className="animate-pulse">⚠</span> {alert.message}
                        </div>
                    ))}
                </div>
                <button
                    onClick={clearAll}
                    className="ml-4 text-paper hover:text-grey-300 font-mono flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-paper focus:ring-offset-2 focus:ring-offset-ink"
                    aria-label="Dismiss all alerts"
                >
                    [×]
                </button>
            </div>
        </div>
    );
}
