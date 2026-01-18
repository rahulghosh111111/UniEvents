'use client';
import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect, useState } from "react";
import axios from 'axios';

export default function QRScanner() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initialize scanner
    const scanner = new Html5QrcodeScanner(
      "reader", 
      { fps: 10, qrbox: { width: 250, height: 250 } }, 
      false
    );

    scanner.render(onScanSuccess, (err) => {
        // Handle scan errors silently
    });

    async function onScanSuccess(decodedText: string) {
      scanner.pause(true); // Pause to prevent multiple requests
      setScanResult(decodedText);
      setLoading(true);

      try {
        const res = await axios.post('/api/scan', { ticketId: decodedText });
        setStatus(res.data.success ? `✅ ${res.data.message}` : `❌ ${res.data.message}`);
      } catch (error: any) {
        const msg = error.response?.data?.message || "Server Error";
        setStatus(`❌ ${msg}`);
      } finally {
        setLoading(false);
        // Automatically resume scanning after 3 seconds
        setTimeout(() => {
            setScanResult(null);
            setStatus("");
            scanner.resume();
        }, 3000);
      }
    }

    // Cleanup on unmount
    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, []);

  return (
    <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Scan Ticket</h2>
      <div id="reader" className="w-full max-w-sm"></div>
      
      {loading && <p className="mt-4 text-blue-500">Verifying...</p>}
      
      {status && (
        <div className={`mt-4 p-3 rounded text-white text-lg font-bold ${status.includes('✅') ? 'bg-green-500' : 'bg-red-500'}`}>
          {status}
        </div>
      )}
      
      {scanResult && <p className="text-xs text-gray-500 mt-2">ID: {scanResult}</p>}
    </div>
  );
}