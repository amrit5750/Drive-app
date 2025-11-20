/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import DonateClient from "./DonateClient";

export const metadata: Metadata = {
  title: "Donate • Drive App",
  description:
    "If Drive App is helpful, consider supporting ongoing development and hosting.",
};

const BTC_ADDRESS = "bc1q9g2rzdk79thlhpdf5w4kgrtv39packp5mzrlw4v";

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />
      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <DonateClient address={BTC_ADDRESS} />
      </main>
      <Footer />
    </div>
  );
}
