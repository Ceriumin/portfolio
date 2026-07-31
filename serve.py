#!/usr/bin/env python3
from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT = 8000


class CrossOriginIsolatedHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        super().end_headers()


if __name__ == "__main__":
    HTTPServer(("localhost", PORT), CrossOriginIsolatedHandler).serve_forever()
