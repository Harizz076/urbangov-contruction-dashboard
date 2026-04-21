import { createContext, useState } from "react";
import { MOCK_SUBSCRIBERS } from "../data/mockData";

export const SubscriberContext = createContext(null);

export function SubscriberProvider({ children }) {
    const [subscribers, setSubscribers] = useState(MOCK_SUBSCRIBERS.map(s => ({ ...s })));
    const [isLinked, setIsLinked] = useState(false);
    const [preferences, setPreferences] = useState([]);

    const addSubscriber = (sub) => {
        setSubscribers(prev => [...prev, sub]);
    };

    const linkWithPin = (pin) => {
        // Mock validation: any pin > 3 chars works
        if (pin && pin.length >= 4) {
            setIsLinked(true);
            return true;
        }
        return false;
    };

    const updatePreferences = (newPrefs) => {
        setPreferences(newPrefs);
    };

    return (
        <SubscriberContext.Provider value={{ subscribers, addSubscriber, isLinked, preferences, linkWithPin, updatePreferences }}>
            {children}
        </SubscriberContext.Provider>
    );
}
