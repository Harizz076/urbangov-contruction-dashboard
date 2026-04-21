import { createContext, useState } from "react";
import { MOCK_SUBSCRIBERS } from "../data/mockData";

export const SubscriberContext = createContext(null);

export function SubscriberProvider({ children }) {
    const [subscribers, setSubscribers] = useState(MOCK_SUBSCRIBERS.map(s => ({ ...s })));

    const addSubscriber = (sub) => {
        setSubscribers(prev => [...prev, sub]);
    };

    return (
        <SubscriberContext.Provider value={{ subscribers, addSubscriber }}>
            {children}
        </SubscriberContext.Provider>
    );
}
