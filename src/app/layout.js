import { Poppins } from "next/font/google"; // Change import to Poppins
import "./globals.css";
import Provider from "../components/provider.jsx";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
}); // Change variable name to poppins

export const metadata = {
  title: "Moustafa El-Sayed | Frontend Developer | React & Next.js Expert",
  description:
    "Frontend Developer with 4+ years of experience building modern web applications with React, Next.js, TypeScript, and React Native. Specializing in responsive design and user-centric interfaces.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressContentEditableWarning>
      <body className={poppins.className}>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
