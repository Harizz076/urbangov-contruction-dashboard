// Thin wrapper — no SDK, just fetch()
const BASE = "https://api.telegram.org/bot";

export async function sendMessage(botToken, chatId, text) {
    const url = `${BASE}${botToken}/sendMessage`;
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
        }),
    });
    if (!res.ok) throw new Error(`Telegram API error: ${res.status}`);
    return res.json();
}

export function formatAlertMessage(alert, project) {
    return [
        `<b>🏗 CivicWatch Alert</b>`,
        ``,
        `<b>${project.title}</b>`,
        `📍 ${project.region} · ${project.ward}`,
        `📅 ${project.startDate} → ${project.endDate}`,
        ``,
        alert.message,
        ``,
        `<i>Source: ${project.sourceUrl}</i>`,
    ].join("\n");
}
