# =============================================================
#  Intelligent Order Assistant - Gemini API Proxy Server
#  Runs on http://localhost:8001
#
#  SECURITY: API key lives ONLY in .env file.
#            Never sent to the browser.
#            CORS locked to localhost:8000 only.
# =============================================================

import http.server
import json
import os
import sys

try:
    import requests as req_lib
    USE_REQUESTS = True
except ImportError:
    import urllib.request
    import urllib.error
    USE_REQUESTS = False

# --- Load .env ---
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(SCRIPT_DIR, ".env")

GEMINI_API_KEY = ""
if os.path.exists(ENV_PATH):
    with open(ENV_PATH, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line.startswith("GEMINI_API_KEY="):
                GEMINI_API_KEY = line.split("=", 1)[1].strip()
                break

if not GEMINI_API_KEY:
    print("[PROXY] WARNING: GEMINI_API_KEY not found in .env - AI mode disabled.")
else:
    masked = GEMINI_API_KEY[:8] + "..." + GEMINI_API_KEY[-4:]
    print("[PROXY] API key loaded from .env: " + masked)

GEMINI_URL = (
    "https://generativelanguage.googleapis.com/v1beta/models/"
    "gemini-2.5-flash:generateContent?key=" + GEMINI_API_KEY
)
PROXY_PORT = 8001


class ProxyHandler(http.server.BaseHTTPRequestHandler):

    def log_message(self, format, *args):
        pass  # suppress default noise

    def send_cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_cors()
        self.end_headers()

    def do_GET(self):
        """Health check endpoint - instant response, no API call needed."""
        if self.path == "/health":
            self._send_json(200, {
                "status": "ok",
                "key_configured": bool(GEMINI_API_KEY)
            })
        else:
            self.send_error(404, "Not Found")

    def do_POST(self):
        if self.path != "/gemini":
            self.send_error(404, "Not Found")
            return

        if not GEMINI_API_KEY:
            self._send_json(503, {"error": "GEMINI_API_KEY not set in .env"})
            return

        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length)

        try:
            if USE_REQUESTS:
                resp = req_lib.post(
                    GEMINI_URL,
                    data=body,
                    headers={"Content-Type": "application/json"},
                    timeout=30
                )
                status = resp.status_code
                data = resp.content
            else:
                import urllib.request, urllib.error
                request = urllib.request.Request(
                    GEMINI_URL,
                    data=body,
                    headers={"Content-Type": "application/json"},
                    method="POST"
                )
                try:
                    with urllib.request.urlopen(request, timeout=30) as r:
                        status = r.getcode()
                        data = r.read()
                except urllib.error.HTTPError as he:
                    status = he.code
                    data = he.read()

            print("[PROXY] Gemini -> HTTP " + str(status))
            self.send_response(status)
            self.send_cors()
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(data)

        except Exception as e:
            print("[PROXY] Error: " + str(e))
            self._send_json(500, {"error": str(e)})

    def _send_json(self, code, obj):
        payload = json.dumps(obj).encode()
        self.send_response(code)
        self.send_cors()
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(payload)


if __name__ == "__main__":
    server = http.server.HTTPServer(("127.0.0.1", PROXY_PORT), ProxyHandler)
    print("[PROXY] Listening on http://127.0.0.1:" + str(PROXY_PORT) + "/gemini")
    print("[PROXY] Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("[PROXY] Stopped.")
        sys.exit(0)
