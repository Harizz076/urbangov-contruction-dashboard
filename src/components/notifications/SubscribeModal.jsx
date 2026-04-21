import { useState, useContext } from "react";
import { SubscriberContext } from "../../context/SubscriberContext";
import { ProjectContext } from "../../context/ProjectContext";
import { useTelegram } from "../../hooks/useTelegram";

export default function SubscribeModal({ isOpen, onClose, defaultArea = "" }) {
    const { addSubscriber } = useContext(SubscriberContext);
    const { projects } = useContext(ProjectContext);
    const { status, confirmSubscription } = useTelegram();
    const [chatId, setChatId] = useState("");
    const [area, setArea] = useState(defaultArea);

    const areas = Array.from(new Set(projects.map(p => p.region))).sort();

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!chatId || !area) return;

        addSubscriber({
            chatId,
            name: "Mock User",
            area,
            subscribedAt: new Date().toISOString()
        });

        const mockToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || "";
        await confirmSubscription(chatId, area, mockToken);

        setTimeout(() => {
            onClose();
            setChatId("");
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-paper/80 backdrop-blur-sm z-[2000] flex items-center justify-center p-4">
            <div className="bg-paper border-2 border-ink p-6 max-w-md w-full shadow-[8px_8px_0px_#000]">
                <div className="flex justify-between items-center mb-4 border-b border-ink pb-2">
                    <h2 className="font-mono text-xl font-bold">Subscribe to Alerts</h2>
                    <button onClick={onClose} className="font-mono text-2xl leading-none focus:outline-none focus:ring-2 focus:ring-ink" aria-label="Close modal">&times;</button>
                </div>

                {status === "success" ? (
                    <div className="text-center font-mono py-8">
                        <div className="text-4xl mb-4">✅</div>
                        <p className="font-bold">Subscribed successfully!</p>
                        <p className="text-sm mt-2 font-serif">Check your Telegram.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 font-mono text-sm">
                        <div>
                            <label className="block mb-1 font-bold" htmlFor="chatId">TELEGRAM CHAT ID</label>
                            <input
                                id="chatId"
                                type="text"
                                required
                                value={chatId}
                                onChange={e => setChatId(e.target.value)}
                                className="w-full border border-ink px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ink"
                                placeholder="e.g. 123456789"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-bold" htmlFor="area">AREA OF INTEREST</label>
                            <select
                                id="area"
                                required
                                value={area}
                                onChange={e => setArea(e.target.value)}
                                className="w-full border border-ink px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-ink"
                            >
                                <option value="">-- Select an area --</option>
                                {areas.map(a => <option key={a} value={a}>{a}</option>)}
                            </select>
                        </div>
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-ink text-paper py-3 font-bold hover:bg-paper hover:text-ink border border-ink transition-colors focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2"
                        >
                            {status === 'loading' ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
