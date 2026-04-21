export default function TelegramSubscribe() {
    return (
        <div className="border border-ink p-6 md:p-8 bg-ink text-paper font-mono">
            <h2 className="text-xl md:text-2xl font-bold mb-4">Get Instant Alerts</h2>
            <p className="mb-6 font-serif">Receive Telegram notifications when road closures, new projects, or major delays happen in your area.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                    <span className="block border border-paper rounded-full w-6 h-6 text-center mb-2 leading-none py-1">1</span>
                    Start <a href="https://t.me/CivicAlertBot" target="_blank" rel="noreferrer" className="underline hover:text-grey-300">@CivicAlertBot</a> on Telegram.
                </div>
                <div>
                    <span className="block border border-paper rounded-full w-6 h-6 text-center mb-2 leading-none py-1">2</span>
                    Send <code>/start</code> to get your Chat ID.
                </div>
                <div>
                    <span className="block border border-paper rounded-full w-6 h-6 text-center mb-2 leading-none py-1">3</span>
                    Enter your Chat ID and area below to subscribe.
                </div>
            </div>
        </div>
    );
}
