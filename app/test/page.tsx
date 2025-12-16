"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";
import { getApiUrl, getApiBaseUrl } from "@/lib/env";

export default function TestPage() {
  const [status, setStatus] = useState<string>("Testing...");
  const [apiBaseUrl, setApiBaseUrl] = useState<string>("");
  const [apiUrl, setApiUrl] = useState<string>("");

  useEffect(() => {
    setApiBaseUrl(getApiBaseUrl());
    setApiUrl(getApiUrl());
    
    axiosInstance
      .get("/students/")
      .then(() => setStatus("✅ API Connected!"))
      .catch((error) => setStatus(`❌ API Error: ${error.message}`));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Connection Test</h1>
      <p className="mb-2"><strong>Base URL:</strong> {apiBaseUrl}</p>
      <p className="mb-2"><strong>Full API URL:</strong> {apiUrl}</p>
      <p><strong>Status:</strong> {status}</p>
    </div>
  );
}
