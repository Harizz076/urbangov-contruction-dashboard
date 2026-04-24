import { useContext, useState } from "react";
import PageShell from "../components/layout/PageShell";
import TelegramSubscribe from "../components/notifications/TelegramSubscribe";
import EmailSubscribe from "../components/notifications/EmailSubscribe";
import NotificationDashboard from "../components/notifications/NotificationDashboard";
import { SubscriberContext } from "../context/SubscriberContext";

export default function SubscribePage() {
    const { isLinked } = useContext(SubscriberContext);
    const [method, setMethod] = useState("telegram"); // "telegram" or "email"

    return (
        <PageShell>
            <div className="max-w-3xl mx-auto py-8">
                <h1 className="text-3xl md:text-4xl font-mono font-bold mb-2 uppercase text-center tracking-tight">Notification Setup</h1>
                <p className="text-center font-serif text-grey-600 mb-8 opacity-80 max-w-xl mx-auto">
                    Choose how you want to receive urgent civic alerts. No app installation required for basic monitoring.
                </p>

                {!isLinked && (
                    <div className="flex gap-4 mb-8">
                        <button
                            onClick={() => setMethod("telegram")}
                            className={`flex-1 py-4 border-2 font-bold uppercase transition-all ${method === "telegram" ? "bg-ink text-paper border-ink" : "bg-paper text-ink border-grey-300 opacity-60 hover:opacity-100"}`}
                        >
                            Telegram Bot
                        </button>
                        <button
                            onClick={() => setMethod("email")}
                            className={`flex-1 py-4 border-2 font-bold uppercase transition-all ${method === "email" ? "bg-ink text-paper border-ink" : "bg-paper text-ink border-grey-300 opacity-60 hover:opacity-100"}`}
                        >
                            Email Alerts
                        </button>
                    </div>
                )}

                {isLinked ? (
                    <NotificationDashboard />
                ) : (
                    method === "telegram" ? <TelegramSubscribe /> : <EmailSubscribe />
                )}
            </div>
        </PageShell>
    );
}
