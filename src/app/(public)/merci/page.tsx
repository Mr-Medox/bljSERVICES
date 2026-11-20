import { Metadata } from "next";
import Home from "../page";

export const metadata: Metadata = {
  title: "Merci — Votre message a été envoyé",
  description:
    "Merci de nous avoir contactés ! L'équipe BLJ Services à Casablanca vous répondra dans les plus brefs délais.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function MerciPage() {
  return <Home />;
}
