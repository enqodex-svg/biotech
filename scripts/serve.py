#!/usr/bin/env python3
"""Static server for Next.js output-export builds with a custom 404 page."""
from __future__ import annotations

import argparse
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "out")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=OUT, **kwargs)

    def do_GET(self):  # noqa: N802 - http.server API
        path = self.path.split("?", 1)[0]
        if path != "/" and not path.endswith("/") and os.path.isdir(os.path.join(OUT, path.lstrip("/"))):
            self.send_response(301)
            self.send_header("Location", path + "/")
            self.end_headers()
            return
        target = os.path.normpath(os.path.join(OUT, path.lstrip("/")))
        if os.path.isdir(target):
            target = os.path.join(target, "index.html")
        if os.path.isfile(target):
            return super().do_GET()
        return self.serve_404()

    def serve_404(self):
        not_found = os.path.join(OUT, "404.html")
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(os.path.getsize(not_found)))
        self.end_headers()
        with open(not_found, "rb") as handle:
            self.wfile.write(handle.read())


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=3002)
    parser.add_argument("--host", default="0.0.0.0")
    args = parser.parse_args()
    server = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"Serving {OUT} at http://127.0.0.1:{args.port}/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
