"use client";

import { useEffect } from "react";

export default function JobLogger() {
    useEffect(() => {
        async function fetchJobs() {
            try {
                const res = await fetch("/api/jobs?query=Senior React Developer Hyderabad");

                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }

                const data = await res.json();

                // 🔴 This is what you want
                console.log("Job search response:", data);
            } catch (error) {
                console.error("Failed to fetch jobs:", error);
            }
        }

        fetchJobs();
    }, []);

    return (
        <div>
            <h2>Job Logger</h2>
            <p>Open DevTools → Console to see job responses.</p>
        </div>
    );
}
