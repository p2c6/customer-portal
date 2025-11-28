import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "Customer Portal",
  description: "Customer Booking Portal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Header />
        <main className="max-w-5xl mx-auto py-10 px-4">
          {children}
        </main>
      </body>
    </html>
  );
}