import { useContext } from "react";
import { AlertContext } from "../../context/AlertContext";
import { ProjectContext } from "../../context/ProjectContext";
import { SubscriberContext } from "../../context/SubscriberContext";
import { useTelegram } from "../../hooks/useTelegram";

export default function AlertTriggerPanel() {
    const { alerts, markAsSent, clearAll } = useContext(AlertContext);
    const { projects, updateProjectStatus } = useContext(ProjectContext);
    const { subscribers } = useContext(SubscriberContext);
    const { status, broadcastAlert } = useTelegram();

    const handleFireNewProject = async () => {
        const alert = alerts.find(a => a.type === "new_project");
        const project = projects.find(p => p.id === alert.projectId);
        markAsSent(alert.id);
        const mockToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || "";
        await broadcastAlert(alert, project, subscribers, mockToken);
    };

    const handleFireDelay = async () => {
        updateProjectStatus("PRJ-002", "delayed");
        const alert = { message: "Project has been officially marked as delayed." };
        const project = projects.find(p => p.id === "PRJ-002");
        const mockToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || "";
        await broadcastAlert(alert, project, subscribers, mockToken);
    };

    const handleGenericPing = async () => {
        const mockToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || "";
        await broadcastAlert({ message: "🔔 Test alert from CivicWatch." }, { title: "System Ping", region: "All", ward: "N/A", startDate: "N/A", endDate: "N/A", sourceUrl: "System" }, subscribers, mockToken);
    };

    return (
        <div className="border border-grey-600 bg-grey-700 p-6 mb-8">
            <h2 className="text-xl font-bold mb-4 flex justify-between items-center text-paper">
                Alert Trigger Panel
                {status === 'loading' && <span className="text-sm font-normal animate-pulse text-[#ffff00]">Executing API call...</span>}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                    onClick={handleFireNewProject}
                    disabled={status === 'loading'}
                    className="border-2 border-grey-400 text-paper p-4 text-left hover:border-paper hover:bg-grey-600 transition-colors focus:outline-none focus:ring-2 focus:ring-paper"
                >
                    <div className="text-lg">🔴 Fire "New Major Roadwork"</div>
                    <div className="text-xs mt-2 opacity-70">Type: new_project | Severity: High</div>
                </button>

                <button
                    onClick={handleFireDelay}
                    disabled={status === 'loading'}
                    className="border-2 border-grey-400 text-paper p-4 text-left hover:border-paper hover:bg-grey-600 transition-colors focus:outline-none focus:ring-2 focus:ring-paper"
                >
                    <div className="text-lg">🟡 Send "Project Delayed"</div>
                    <div className="text-xs mt-2 opacity-70">Type: project_update | PRJ-002</div>
                </button>

                <button
                    onClick={handleGenericPing}
                    disabled={status === 'loading'}
                    className="border-2 border-grey-400 text-paper p-4 text-left hover:border-paper hover:bg-grey-600 transition-colors focus:outline-none focus:ring-2 focus:ring-paper"
                >
                    <div className="text-lg">⚪ Generic Test Ping</div>
                    <div className="text-xs mt-2 opacity-70">Type: test | Severity: Low</div>
                </button>

                <button
                    onClick={clearAll}
                    className="border-2 border-grey-400 text-paper p-4 text-left hover:border-[#ff4444] hover:text-[#ff4444] transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff4444]"
                >
                    <div className="text-lg">⚪ Clear All Sent Alerts</div>
                    <div className="text-xs mt-2 opacity-70">Resets UI banners silently</div>
                </button>
            </div>

            {status === "success" && <div className="mt-4 text-sm text-[lime]">✓ Last action successful.</div>}
            {status === "error" && <div className="mt-4 text-sm text-[#ff4444]">✗ Action failed. Check console.</div>}
        </div>
    );
}
