import { createContext, useState } from "react";
import { MOCK_ALERTS } from "../data/mockData";

export const AlertContext = createContext(null);

export function AlertProvider({ children }) {
    const [alerts, setAlerts] = useState(MOCK_ALERTS.map(a => ({ ...a })));

    const markAsSent = (id) => {
        setAlerts(prev => prev.map(a => a.id === id ? { ...a, sent: true } : a));
    };

    const clearAll = () => {
        setAlerts(prev => prev.map(a => ({ ...a, sent: false })));
    };

    return (
        <AlertContext.Provider value={{ alerts, markAsSent, clearAll }}>
            {children}
        </AlertContext.Provider>
    );
}
