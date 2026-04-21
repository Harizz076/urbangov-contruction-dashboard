import { useState, useContext } from "react";
import { SubscriberContext } from "../../context/SubscriberContext";

export default function TelegramSubscribe() {
    const { linkWithPin } = useContext(SubscriberContext);
    const [pin, setPin] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = linkWithPin(pin);
        if (!success) {
            setError("Invalid PIN. Please enter a valid 6-digit PIN.");
        }
    };

    return (
        <div className="border-2 border-ink p-5 md:p-8 bg-paper text-ink font-mono shadow-[4px_4px_0px_#000] md:shadow-[8px_8px_0px_#000] mx-1 md:mx-0">
            <h2 className="text-xl md:text-2xl font-bold mb-4 uppercase">Link Telegram</h2>
            <p className="mb-6 font-serif">Scan the QR code to start our bot. It will send you a 6-digit PIN. Enter it below to connect your dashboard.</p>

            <div className="flex flex-col md:flex-row gap-8 items-center border-t-2 border-ink pt-6">
                <div className="shrink-0 bg-white p-2 border-2 border-ink">
                    <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://t.me/CivicAlertBot"
                        alt="Telegram Bot QR Code"
                        className="w-32 h-32"
                    />
                </div>

                <form onSubmit={handleSubmit} className="flex-1 w-full space-y-4">
                    <div>
                        <label className="block mb-2 font-bold uppercase text-sm" htmlFor="pin">Enter Telegram PIN</label>
                        <input
                            id="pin"
                            type="text"
                            required
                            value={pin}
                            onChange={e => { setPin(e.target.value); setError(""); }}
                            className="w-full text-xl md:text-2xl tracking-widest font-bold border-2 border-ink px-4 py-3 focus:outline-none bg-paper text-center md:text-left"
                            placeholder="------"
                            maxLength={6}
                        />
                        {error && <p className="text-red-500 mt-2 text-sm font-bold border border-red-500 px-2 py-1 bg-red-50">{error}</p>}
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-ink text-paper py-3 font-bold uppercase tracking-wider hover:bg-paper hover:text-ink border-2 border-ink transition-colors active:translate-y-1"
                    >
                        Link Dashboard
                    </button>
                </form>
            </div>
        </div>
    );
}
