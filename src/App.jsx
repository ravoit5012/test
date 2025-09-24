import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card.jsx";
import { Input } from "./components/ui/input.jsx";
import { Button } from "./components/ui/button.jsx";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import "./App.css"; // 👈 import the styles

const eventsJson = [
  { ts: "2025-09-01T10:00:00Z", userId: "u1", action: "impression", meta: { page: "home" } },
  { ts: "2025-09-01T10:00:02Z", userId: "u1", action: "click", meta: { target: "hero-cta" } },
  { ts: "2025-09-01T10:01:12Z", userId: "u2", action: "impression", meta: { page: "home" } },
  { ts: "2025-09-01T10:01:14Z", userId: "u2", action: "scroll", meta: { depth: "50%" } },
  { ts: "2025-09-01T10:02:41Z", userId: "u3", action: "impression", meta: { page: "pricing" } },
  { ts: "2025-09-01T10:02:45Z", userId: "u3", action: "click", meta: { target: "pricing-cta" } },
  { ts: "2025-09-01T10:03:10Z", userId: "u1", action: "scroll", meta: { depth: "90%" } },
  { ts: "2025-09-01T10:04:00Z", userId: "u2", action: "click", meta: { target: "hero-cta" } },
];

export default function App() {
  const [events, setEvents] = useState([]);

useEffect(() => {
  setEvents(eventsJson);
}, []); // empty dependency array = run only once

  const actionCounts = Object.values(
    events.reduce((acc, e) => {
      acc[e.action] = acc[e.action] || { action: e.action, count: 0 };
      acc[e.action].count++;
      return acc;
    }, {})
  );

  const userCounts = Object.values(
    events.reduce((acc, e) => {
      acc[e.userId] = acc[e.userId] || { userId: e.userId, count: 0 };
      acc[e.userId].count++;
      return acc;
    }, {})
  );

  const timeline = events.map((e) => ({
    ts: new Date(e.ts).toLocaleTimeString(),
    action: e.action,
    user: e.userId,
  }));

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Events Analytics Dashboard</h1>
      </header>

      <main className="dashboard-grid">
        <Card>
          <CardHeader>
            <CardTitle>Actions Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={actionCounts}>
                <XAxis dataKey="action" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={userCounts}>
                <XAxis dataKey="userId" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="full-width">
          <CardHeader>
            <CardTitle>Event Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeline}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ts" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="user" stroke="#6366f1" />
                <Line type="monotone" dataKey="action" stroke="#f59e0b" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="full-width">
          <CardHeader>
            <CardTitle>LLM Prompt Composer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prompt-box">
              <Input placeholder="Write your prompt here..." />
              <Button disabled>Submit (coming soon)</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
