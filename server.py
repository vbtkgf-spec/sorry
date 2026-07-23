"""
Heartfelt Apology Card - Zero-Dependency Python Server
Handles static file serving, card JSON database persistence, and receiver routes.
"""

import http.server
import socketserver
import json
import os
import urllib.parse
import sys

PORT = 8080
DB_FILE = os.path.join(os.path.dirname(__file__), 'cards_db.json')

def load_db():
    if not os.path.exists(DB_FILE):
        return {}
    try:
        with open(DB_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return {}

def save_db(db):
    try:
        with open(DB_FILE, 'w', encoding='utf-8') as f:
            json.dump(db, f, indent=2, ensure_ascii=False)
    except Exception as e:
        print("DB Save Error:", e)

class HeartfeltHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path_str = parsed.path

        if path_str.startswith('/c/'):
            # Receiver short-link route: serve index.html
            self.path = '/index.html'
            return http.server.SimpleHTTPRequestHandler.do_GET(self)
        
        elif path_str.startswith('/api/cards/'):
            card_id = path_str.replace('/api/cards/', '').strip()
            db = load_db()
            card = db.get(card_id)
            if card:
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'success': True, 'card': card}).encode('utf-8'))
            else:
                self.send_response(404)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'success': False, 'error': 'Card not found'}).encode('utf-8'))
            return

        return http.server.SimpleHTTPRequestHandler.do_GET(self)

    def do_POST(self):
        if self.path == '/api/cards':
            content_length = int(self.headers.get('Content-Length', 0))
            body_bytes = self.rfile.read(content_length)
            try:
                card_data = json.loads(body_bytes.decode('utf-8'))
                import random, string
                card_id = ''.join(random.choices(string.ascii_lowercase + string.digits, k=7))
                db = load_db()
                db[card_id] = card_data
                save_db(db)

                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                resp = {
                    'success': True,
                    'cardId': card_id,
                    'url': f"http://{self.headers.get('Host', 'localhost:8080')}/c/{card_id}"
                }
                self.wfile.write(json.dumps(resp).encode('utf-8'))
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'success': False, 'error': str(e)}).encode('utf-8'))
            return

if __name__ == '__main__':
    with socketserver.TCPServer(("0.0.0.0", PORT), HeartfeltHandler) as httpd:
        print(f"\n==================================================")
        print(f"Heartfelt Apology Card Python Server Running!")
        print(f"Localhost: http://localhost:{PORT}")
        print(f"==================================================\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
