import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

// Proxy khusus untuk WebSocket
app.use(
    "/ws",
    createProxyMiddleware({
        target: "wss://ws.growagardenpro.com",
        changeOrigin: true,
        ws: true,
        secure: true,
        logLevel: "debug",
    })
);

app.get("/", (_, res) => {
    res.send("✅ WebSocket Proxy Aktif!");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
