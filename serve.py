#!/usr/bin/env python3
"""Jinto Jewelry 本地预览服务器：强制 no-cache，杜绝浏览器缓存旧版。"""
import http.server
import socketserver
import os

PORT = 8899
ROOT = os.path.dirname(os.path.abspath(__file__))

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        # 所有响应统一 no-cache，强制浏览器每次重新验证
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

if __name__ == "__main__":
    os.chdir(ROOT)
    with socketserver.TCPServer(("127.0.0.1", PORT), NoCacheHandler) as httpd:
        print(f"Jinto Jewelry 预览服务器已启动：http://127.0.0.1:{PORT} (no-cache)")
        httpd.serve_forever()
