import "@/styles/global.css";
import { Syne, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";


const syne = Syne({
  subsets: ["latin"],
  variable: "--font-title",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-body",
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <div className={`${syne.variable} ${poppins.variable} bg-background text-textPrimary`}>
        <Header />
        <main>
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </>
  );
}
