import { createContext, useState } from "react";
import { MOCK_SUBSCRIBERS } from "../data/mockData";

export const SubscriberContext = createContext(null);

export function SubscriberProvider({ children }) {
    const [subscribers, setSubscribers] = useState(MOCK_SUBSCRIBERS.map(s => ({ ...s })));
    const [emailSubscribers, setEmailSubscribers] = useState([]);
    const [isLinked, setIsLinked] = useState(false);
    const [preferences, setPreferences] = useState([]);
    const [userEmail, setUserEmail] = useState(() => localStorage.getItem("civicwatch_user_email") || "");

    const addSubscriber = (sub) => {
        setSubscribers(prev => [...prev, sub]);
    };

    const addEmailSubscriber = (email) => {
        setEmailSubscribers(prev => [...prev, { email, subscribedAt: new Date().toISOString() }]);
        setUserEmail(email);
        localStorage.setItem("civicwatch_user_email", email);
        setIsLinked(true);
    };

    const sendDemoAlert = async (email) => {
        const cgiUrl = import.meta.env.VITE_CGI_BIN_URL;
        const targetEmail = email || userEmail;

        if (!targetEmail) return { success: false, error: "No email provided" };

        if (!cgiUrl) {
            console.log("CGI_BIN_URL not configured, mocking demo email success.");
            return { success: true, mocked: true };
        }

        try {
            const res = await fetch(cgiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: targetEmail,
                    action: "demo"
                }),
            });
            return await res.json();
        } catch (err) {
            return { success: false, error: "Failed to connect to backend" };
        }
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
        <SubscriberContext.Provider value={{
            subscribers,
            emailSubscribers,
            addSubscriber,
            addEmailSubscriber,
            isLinked,
            preferences,
            userEmail,
            linkWithPin,
            updatePreferences,
            sendDemoAlert
        }}>
            {children}
        </SubscriberContext.Provider>
    );
}
