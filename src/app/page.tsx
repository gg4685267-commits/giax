import { Metadata } from "next";
import DashboardClient from "./dashboard-client";

export const metadata: Metadata = {
  title: "Dashboard | GIAx OS",
  description: "Your personalized Student OS dashboard.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
