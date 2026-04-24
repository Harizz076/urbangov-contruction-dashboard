import { useContext, useState } from "react";
import { SubscriberContext } from "../../context/SubscriberContext";
import { ProjectContext } from "../../context/ProjectContext";
import { HYDERABAD_REGIONS } from "../../data/mockData";

export default function NotificationDashboard() {
    const { preferences, updatePreferences, userEmail, sendDemoAlert } = useContext(SubscriberContext);
    const { projects } = useContext(ProjectContext);
    const [saving, setSaving] = useState(false);
    const [sendLoading, setSendLoading] = useState(false);
    const [sendSuccess, setSendSuccess] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const areas = [...HYDERABAD_REGIONS].sort();

    const handleToggle = (area) => {
        setSaveSuccess(false);
        if (preferences.includes(area)) {
            updatePreferences(preferences.filter(p => p !== area));
        } else {
            updatePreferences([...preferences, area]);
        }
    };

    const handleSave = () => {
        setSaving(true);
        // Simulate save delay
        setTimeout(() => {
            setSaving(false);
            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 3000);
        }, 800);
    };

    const handleDemoAlert = async () => {
        setSendLoading(true);
        setSendSuccess(false);
        const res = await sendDemoAlert();
        setSendLoading(false);
        if (res.success) {
            setSendSuccess(true);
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

            <div className="mt-8 pt-6 border-t-2 border-ink space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex-1 bg-ink text-paper py-3 font-bold uppercase tracking-wider hover:bg-white hover:text-ink border-2 border-ink transition-all disabled:opacity-50"
                    >
                        {saving ? "Saving..." : (saveSuccess ? "Saved ✓" : "Save Preferences")}
                    </button>

                    <button
                        onClick={handleDemoAlert}
                        disabled={sendLoading || !userEmail}
                        className="flex-1 border-2 border-ink py-3 font-bold uppercase tracking-wider hover:bg-ink hover:text-paper transition-all disabled:opacity-50"
                    >
                        {sendLoading ? "Sending..." : "Send Demo Alert"}
                    </button>
                </div>

                <div className="flex flex-col gap-2">
                    {userEmail && (
                        <div className="text-xs font-mono opacity-80 uppercase">
                            Linked to: <span className="font-bold underline">{userEmail}</span>
                        </div>
                    )}

                    {sendSuccess && (
                        <div className="text-ink p-2 text-xs font-bold border border-ink text-center animate-pulse">
                            DEMO ALERT SENT! CHECK YOUR INBOX.
                        </div>
                    )}

                </div>
                <div className="flex flex-col gap-2">
                    <a href="/">
                        <button className="w-full bg-ink text-paper py-3 font-bold uppercase tracking-wider hover:bg-white hover:text-ink border-2 border-ink transition-all disabled:opacity-50">
                            Go to back Home Page
                        </button>
                    </a>
                </div>
            </div>
        </div>
    );
}
