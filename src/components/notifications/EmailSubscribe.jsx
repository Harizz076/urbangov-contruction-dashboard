import { useState, useContext } from "react";
import { SubscriberContext } from "../../context/SubscriberContext";

export default function EmailSubscribe() {
    const { addEmailSubscriber } = useContext(SubscriberContext);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Success
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [demoSent, setDemoSent] = useState(false);

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const cgiUrl = import.meta.env.VITE_CGI_BIN_URL;

        if (!cgiUrl) {
            console.log("CGI_BIN_URL not configured, mocking OTP success. Code: 7177");
            setStep(2);
            setLoading(false);
            return;
        }

        try {
            const res = await fetch(cgiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    action: "otp"
                }),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                setStep(2);
            } else {
                setError(data.error || "Failed to send OTP.");
            }
        } catch (err) {
            setError("Failed to connect to CGI backend. Check VITE_CGI_BIN_URL.");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = (e) => {
        e.preventDefault();
        if (otp === "7177") {
            addEmailSubscriber(email);
            setStep(3);
        } else {
            setError("Invalid OTP. Hint: Use 7177 for the demo.");
        }
    };

    const handleSendDemoEmail = async () => {
        setLoading(true);
        const cgiUrl = import.meta.env.VITE_CGI_BIN_URL;

        if (!cgiUrl) {
            console.log("CGI_BIN_URL not configured, mocking demo email success.");
            setDemoSent(true);
            setLoading(false);
            return;
        }

        try {
            const res = await fetch(cgiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    action: "demo"
                }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setDemoSent(true);
            } else {
                setError(data.error || "Failed to send demo email.");
            }
        } catch (err) {
            setError("Failed to connect to CGI backend.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="border-2 border-ink p-5 md:p-8 bg-paper text-ink font-mono shadow-[4px_4px_0px_#000] md:shadow-[8px_8px_0px_#000] mx-1 md:mx-0 min-h-[300px] flex flex-col">
            <h2 className="text-xl md:text-2xl font-bold mb-4 uppercase">
                {step === 3 ? "Successfully Subscribed" : "Email Alerts Setup"}
            </h2>

            {step === 1 && (
                <>
                    <p className="mb-6 font-serif italic text-grey-600">Enter your email to receive alerts for construction projects in your area.</p>
                    <form onSubmit={handleSendOTP} className="space-y-4">
                        <div>
                            <label className="block mb-2 font-bold uppercase text-sm" htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={e => { setEmail(e.target.value); setError(""); }}
                                className="w-full border-2 border-ink px-4 py-3 focus:outline-none bg-paper"
                                placeholder="name@example.com"
                            />
                            {error && <p className="text-red-500 mt-2 text-sm font-bold border border-red-500 px-2 py-1 bg-red-50">{error}</p>}
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-ink text-paper py-3 font-bold uppercase tracking-wider hover:bg-white hover:text-ink border-2 border-ink transition-all disabled:opacity-50"
                        >
                            {loading ? "Sending OTP..." : "Get Verification Code"}
                        </button>
                    </form>
                </>
            )}

            {step === 2 && (
                <>
                    <p className="mb-6 font-serif">A 4-digit code has been sent to <b>{email}</b>. Enter it below to verify.</p>
                    <form onSubmit={handleVerifyOTP} className="space-y-4">
                        <div>
                            <label className="block mb-2 font-bold uppercase text-sm" htmlFor="otp">Verification Code</label>
                            <input
                                id="otp"
                                type="text"
                                required
                                value={otp}
                                onChange={e => { setOtp(e.target.value); setError(""); }}
                                className="w-full text-2xl tracking-widest font-bold border-2 border-ink px-4 py-3 focus:outline-none bg-paper text-center"
                                placeholder="----"
                                maxLength={4}
                            />
                            {error && <p className="text-red-500 mt-2 text-sm font-bold border border-red-500 px-2 py-1 bg-red-50">{error}</p>}
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-ink text-paper py-3 font-bold uppercase tracking-wider hover:bg-white hover:text-ink border-2 border-ink transition-all"
                        >
                            Verify & Link
                        </button>
                    </form>
                </>
            )}

            {step === 3 && (
                <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6 py-4">
                    <div className="text-4xl">✅</div>
                    <div>
                        <p className="text-lg font-bold uppercase">Linked to {email}</p>
                        <p className="font-serif mt-2 italic">You will now receive alerts for your selected regions.</p>
                    </div>

                    <div className="w-full pt-6 border-t-2 border-ink">
                        {demoSent ? (
                            <div className="text-ink p-4 font-bold border-2 border-ink">
                                DEMO EMAIL SENT! Check your inbox.
                            </div>
                        ) : (
                            <button
                                onClick={handleSendDemoEmail}
                                disabled={loading}
                                className="w-full border-2 border-ink p-4 hover:bg-grey-100 transition-colors font-bold uppercase flex items-center justify-center gap-3"
                            >
                                <span>{loading ? "Sending..." : "Receive a Demo Alert Mail"}</span>
                                <span className="text-xl">➔</span>
                            </button>
                        )}
                        {error && <p className="text-red-500 mt-2 text-sm font-bold">{error}</p>}
                    </div>
                </div>
            )}
        </div>
    );
}
