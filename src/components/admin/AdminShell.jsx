import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export default function AdminShell({ children }) {
    const [authorized, setAuthorized] = useState(null);

    useEffect(() => {
        // Hidden route check as specified in constraints
        if (window.location.pathname === '/admin/x9k7') {
            setAuthorized(true);
        } else {
            setAuthorized(false);
        }
    }, []);

    if (authorized === false) {
        return <Navigate to="/" replace />;
    }

    if (authorized === null) {
        return null;
    }

    return (
        <div className="min-h-screen bg-ink text-paper font-mono">
            <header className="border-b border-paper p-4 flex justify-between items-center">
                <h1 className="text-xl font-bold tracking-widest text-[#ff4444] border-2 border-[#ff4444] px-4 py-1 bg-ink">⚠ ADMIN — INTERNAL ONLY</h1>
                <div className="text-xs opacity-60">CivicWatch Operations</div>
            </header>
            <main className="p-6 md:p-8 max-w-7xl mx-auto">
                {children}
            </main>
        </div>
    );
}
