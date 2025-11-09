#!/usr/bin/env python3
import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

PORT = 8000

class HTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def main():
    # Changer vers le répertoire du script
    os.chdir(Path(__file__).parent)
    
    with socketserver.TCPServer(("", PORT), HTTPRequestHandler) as httpd:
        print(f"[*] Serveur demarré sur http://localhost:{PORT}")
        print(f"[*] Répertoire servi: {os.getcwd()}")
        print(f"[*] Ouvrez http://localhost:{PORT} dans votre navigateur")
        print("[*] Appuyez sur Ctrl+C pour arrêter le serveur")
        
        try:
            # Ouvrir automatiquement le navigateur
            webbrowser.open(f'http://localhost:{PORT}')
        except:
            pass
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n[*] Serveur arrêté")

if __name__ == "__main__":
    main()