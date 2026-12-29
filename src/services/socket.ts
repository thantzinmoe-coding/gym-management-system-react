import { Client } from "@stomp/stompjs";
import Cookies from "js-cookie";

function toWebSocketBrokerUrl(rawWsUrl?: string, rawApiUrl?: string): string {
  const fallback = rawApiUrl ? `${rawApiUrl.replace(/\/+$/, "")}/ws` : "";
  const base = (rawWsUrl || fallback).trim().replace(/\/+$/, "");
  if (!base) return "";
  const wsBase = base.replace(/^http:\/\//i, "ws://").replace(/^https:\/\//i, "wss://");
  return wsBase.endsWith("/websocket") ? wsBase : `${wsBase}/websocket`;
}

const token = Cookies.get('token');

const client = new Client({
  brokerURL: toWebSocketBrokerUrl(
    import.meta.env.VITE_WS_BASE_URL,
    import.meta.env.VITE_API_BASE_URL,
  ),
  connectHeaders: {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  },
  reconnectDelay: 5000,
  debug: () => {}, // STOMP debug output includes the CONNECT frame with the Bearer token
});

export default client;
