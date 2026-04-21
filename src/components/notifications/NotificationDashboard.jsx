import { useContext } from "react";
import { SubscriberContext } from "../../context/SubscriberContext";
import { ProjectContext } from "../../context/ProjectContext";

export default function NotificationDashboard() {
    const { preferences, updatePreferences } = useContext(SubscriberContext);
    const { projects } = useContext(ProjectContext);

    const areas = Array.from(new Set(projects.map(p => p.region))).filter(Boolean).sort();

    const handleToggle = (area) => {
        if (preferences.includes(area)) {
            updatePreferences(preferences.filter(p => p !== area));
        } else {
            updatePreferences([...preferences, area]);
        }
    };

    return (
        <div className="border-2 border-ink p-5 md:p-8 bg-paper text-ink font-mono shadow-[4px_4px_0px_#000] md:shadow-[8px_8px_0px_#000] mx-1 md:mx-0">
            <div className="flex items-center gap-3 mb-6 border-b-2 border-ink pb-4">
                <div className="bg-ink text-paper w-10 h-10 flex items-center justify-center font-bold text-xl rounded-full">
                    ✓
                </div>
                <div>
                    <h2 className="text-xl md:text-2xl font-bold uppercase tracking-tight">Dashboard Linked</h2>
                    <p className="text-sm font-serif">Your Telegram account is active.</p>
                </div>
            </div>

            <h3 className="font-bold uppercase mb-4 text-lg">Notification Preferences</h3>
            <p className="mb-6 font-serif text-sm">Select the regions where you want to receive active alerts for construction, road closures, and major delays.</p>

            <div className="space-y-3">
                {areas.map(area => {
                    const isChecked = preferences.includes(area);
                    return (
                        <label key={area} className="flex items-center gap-4 cursor-pointer group" onClick={() => handleToggle(area)}>
                            <div className={`w-6 h-6 border-2 border-ink flex items-center justify-center ${isChecked ? 'bg-ink' : 'bg-transparent'} transition-colors group-hover:bg-grey-200`}>
                                {isChecked && <span className="text-paper text-sm font-bold">✓</span>}
                            </div>
                            <span className="font-mono text-base uppercase selection:bg-transparent">{area}</span>
                        </label>
                    );
                })}
            </div>

            <div className="mt-8 pt-4 border-t-2 border-ink text-xs font-mono opacity-80">
                Changes are saved automatically and synchronized with your bot.
            </div>
        </div>
    );
}
