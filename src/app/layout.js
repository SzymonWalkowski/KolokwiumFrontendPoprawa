import { Inter } from "next/font/google";
import "./globals.css";
import { TaskProvider } from "@/context/TaskContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "TaskMaster",
    description: "Task Management App",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body className={inter.className}>
        <TaskProvider>
            {children}
        </TaskProvider>
        </body>
        </html>
    );
}