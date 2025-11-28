"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function BookingDetails() {
  const { id } = useParams();

  const [booking, setBooking] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBooking() {
      try {
        const resBooking = await fetch(
          `http://localhost:4000/bookings/${id}`,
          { credentials: "include" }
        );
        const dataBooking = await resBooking.json();
        setBooking(dataBooking);

        const resAttachments = await fetch(
          `http://localhost:4000/bookings/${id}/attachments`,
          { credentials: "include" }
        );
        const dataAttachments = await resAttachments.json();
        setAttachments(dataAttachments.attachments || []);

        // Fetch messages
        const resMessages = await fetch(
          `http://localhost:4000/bookings/${id}/messages`,
          { credentials: "include" }
        );
        const dataMessages = await resMessages.json();
        setMessages(dataMessages.messages || []);
      } catch (err) {
        console.error("Failed to load booking:", err);
      } finally {
        setLoading(false);
      }
    }

    loadBooking();
  }, [id]);

  async function sendMessage(e) {
    e.preventDefault();

    if (!message.trim()) return;

    try {
      const res = await fetch(
        `http://localhost:4000/bookings/${id}/messages`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: message }),
        }
      );

      if (!res.ok) throw new Error();

      const data = await res.json();
      
      // Add the new message to the list
      setMessages([...messages, data.message]);
      setMessage("");
    } catch (err) {
      alert("Error sending message.");
    }
  }

  if (loading) return <p>Loading booking…</p>;
  if (!booking) return <p>Booking not found.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-600">
        {booking.title}
      </h1>

      <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
        <p><strong>Status:</strong> {booking.status}</p>
        <p><strong>Date:</strong> {booking.date}</p>
        <p><strong>Address:</strong> {booking.job_address || "N/A"}</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-blue-700 mb-2">
          Attachments
        </h3>

        {attachments.length === 0 ? (
          <p className="text-gray-500">No attachments.</p>
        ) : (
          <ul className="space-y-2">
            {attachments.map((file) => (
              <li key={file.id}>
                <a
                  href={file.url}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  {file.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="text-xl font-semibold text-blue-700 mb-2">
          Messages
        </h3>

        {messages.length === 0 ? (
          <p className="text-gray-500">No messages yet.</p>
        ) : (
          <div className="space-y-3 mb-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="bg-gray-50 p-4 rounded-lg border border-gray-200"
              >
                <p className="text-gray-800">{msg.text}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(msg.created_at).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xl font-semibold text-blue-700 mb-2">
          Send a Message
        </h3>

        <form onSubmit={sendMessage} className="space-y-3">
          <textarea
            rows="4"
            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-blue-400"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type message..."
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}