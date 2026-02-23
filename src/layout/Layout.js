import Head from "next/head";
import { ToastContainer } from "react-toastify";

//internal import

import Navbar from "@layout/navbar/Navbar";
import Footer from "@layout/footer/Footer";
import NavBarTop from "./navbar/NavBarTop";
import FooterTop from "@layout/footer/FooterTop";
import MobileFooter from "@layout/footer/MobileFooter";
import FeatureCard from "@components/feature-card/FeatureCard";

const Layout = ({ title, description, children }) => {
  return (
    <>
      <ToastContainer
        theme="dark"
        toastStyle={{
          background: "rgba(26, 26, 46, 0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "#f5f5f7",
        }}
      />

      <div className="font-sans min-h-screen bg-dark-900">
        <Head>
          <title>
            {title
              ? `KachaBazar | ${title}`
              : "KachaBazar - React Grocery & Organic Food Store e-commerce Template"}
          </title>
          {description && <meta name="description" content={description} />}
          <link ref="icon" href="/favicon.png" />
        </Head>
        <NavBarTop />
        <Navbar />
        <div className="bg-dark-900">{children}</div>
        <MobileFooter />
        <div className="w-full bg-dark-900">
          <FooterTop />
          <div className="hidden relative lg:block mx-auto max-w-screen-2xl py-6 px-3 sm:px-10">
            <FeatureCard />
          </div>
          <hr className="hr-line border-dark-700"></hr>
          <div className="border-t border-dark-700 w-full">
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
