import { useContext } from "react";
import { SubscriberContext } from "../../context/SubscriberContext";

export default function SubscriberList() {
    const { subscribers } = useContext(SubscriberContext);

    return (
        <div className="border border-grey-600 bg-grey-700 p-6 text-paper">
            <h2 className="text-xl font-bold mb-4">Subscriber List ({subscribers.length})</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-sm border-collapse">
                    <thead>
                        <tr className="border-b border-grey-500 text-grey-300">
                            <th className="pb-2 pr-4">CHAT ID</th>
                            <th className="pb-2 pr-4">NAME</th>
                            <th className="pb-2 pr-4">AREA</th>
                            <th className="pb-2 pr-4">SUBSCRIBED AT</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-grey-600">
                        {subscribers.map((sub, i) => (
                            <tr key={i} className="hover:bg-grey-600">
                                <td className="py-2 pr-4">*{sub.chatId.toString().slice(-4)}</td>
                                <td className="py-2 pr-4">{sub.name}</td>
                                <td className="py-2 pr-4">{sub.area}</td>
                                <td className="py-2 pr-4 opacity-70 text-xs">{new Date(sub.subscribedAt).toLocaleString()}</td>
                            </tr>
                        ))}
                        {subscribers.length === 0 && (
                            <tr><td colSpan={4} className="py-4 text-center opacity-60">No subscribers found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
