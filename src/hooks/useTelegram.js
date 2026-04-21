import { useState } from "react";
import { sendMessage, formatAlertMessage } from "../lib/telegram";

export function useTelegram() {
    const [status, setStatus] = useState("idle");

    async function broadcastAlert(alert, project, subscribers, botToken) {
        if (!botToken || botToken === "your_token_here") {
            console.warn("No Telegram Bot Token configured. Mocking success.");
            setStatus("success");
            return;
        }

        setStatus("loading");
        try {
            await Promise.all(
                subscribers.map((sub) =>
                    sendMessage(botToken, sub.chatId, formatAlertMessage(alert, project))
                )
            );
            setStatus("success");
        } catch (e) {
            setStatus("error");
            console.error(e);
        }
    }

    async function confirmSubscription(chatId, area, botToken) {
        if (!botToken || botToken === "your_token_here") {
            console.warn("No Telegram Bot Token configured. Mocking success.");
            setStatus("success");
            return;
        }

        setStatus("loading");
        try {
            await sendMessage(
                botToken,
                chatId,
                `✅ <b>Subscribed!</b>\nYou'll receive alerts for <b>${area}</b> on CivicWatch.`
            );
            setStatus("success");
        } catch {
            setStatus("error");
        }
    }

    return { status, broadcastAlert, confirmSubscription };
}
