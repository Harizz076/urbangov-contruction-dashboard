import AdminShell from "../components/admin/AdminShell";
import AlertTriggerPanel from "../components/admin/AlertTriggerPanel";
import SubscriberList from "../components/admin/SubscriberList";

export default function AdminPage() {
    return (
        <AdminShell>
            <h2 className="text-2xl font-bold mb-8 text-paper">System Dashboard</h2>

            <AlertTriggerPanel />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-paper">
                <SubscriberList />

                <div className="border border-grey-600 bg-grey-700 p-6">
                    <h2 className="text-xl font-bold mb-4">Pipeline Status (Mocked)</h2>
                    <table className="w-full text-left font-mono text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-grey-500 text-grey-300">
                                <th className="pb-2 pr-2">SOURCE</th>
                                <th className="pb-2 pr-2">LAST RUN</th>
                                <th className="pb-2 pr-2">INGEST</th>
                                <th className="pb-2">STATUS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-grey-600">
                            <tr className="hover:bg-grey-600">
                                <td className="py-2 pr-2 overflow-hidden text-ellipsis whitespace-nowrap max-w-[120px]">GHMC Notices</td>
                                <td className="py-2 pr-2 text-xs">2026-04-21 03:00</td>
                                <td className="py-2 pr-2">3 new</td>
                                <td className="py-2 text-[lime]">✓ OK</td>
                            </tr>
                            <tr className="hover:bg-grey-600">
                                <td className="py-2 pr-2 overflow-hidden text-ellipsis whitespace-nowrap max-w-[120px]">HMDA GIS Feed</td>
                                <td className="py-2 pr-2 text-xs">2026-04-21 03:05</td>
                                <td className="py-2 pr-2">0</td>
                                <td className="py-2 text-[lime]">✓ OK</td>
                            </tr>
                            <tr className="hover:bg-grey-600">
                                <td className="py-2 pr-2 overflow-hidden text-ellipsis whitespace-nowrap max-w-[120px]">MoRTH Press</td>
                                <td className="py-2 pr-2 text-xs">2026-04-20 22:00</td>
                                <td className="py-2 pr-2">1 new</td>
                                <td className="py-2 text-[#ffff00]">⚠ Stale</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminShell>
    );
}
