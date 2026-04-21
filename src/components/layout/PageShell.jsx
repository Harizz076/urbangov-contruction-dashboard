import TopBar from "./TopBar";
import Footer from "./Footer";
import AlertBanner from "../alerts/AlertBanner";

export default function PageShell({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-paper">
            <AlertBanner />
            <TopBar />
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8">
                {children}
            </main>
            <Footer />
        </div>
    );
}
