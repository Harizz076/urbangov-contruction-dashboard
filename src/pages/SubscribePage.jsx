import PageShell from "../components/layout/PageShell";
import TelegramSubscribe from "../components/notifications/TelegramSubscribe";

export default function SubscribePage() {
    return (
        <PageShell>
            <div className="max-w-3xl mx-auto py-8">
                <h1 className="text-3xl md:text-4xl font-mono font-bold mb-2 uppercase text-center tracking-tight">Notification Setup</h1>
                <p className="text-center font-serif text-grey-600 mb-8 opacity-80 max-w-xl mx-auto">
                    We use Telegram to deliver urgent civic alerts without requiring another app installation.
                </p>
                <TelegramSubscribe />
            </div>
        </PageShell>
    );
}
