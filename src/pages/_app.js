import "@lib/unhandledRejectionHandler";
import "@styles/custom.css";
import { CartProvider } from "react-use-cart";
import { Elements } from "@stripe/react-stripe-js";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import { Provider } from "react-redux";
import ReactGA from "react-ga4";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { SessionProvider } from "next-auth/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TawkMessengerReact from "@tawk.to/tawk-messenger-react";

// Internal imports
import store from "@redux/store";
import getStripe from "@lib/stripe";
import { handlePageView } from "@lib/analytics";
import { UserProvider } from "@context/UserContext";
import DefaultSeo from "@components/common/DefaultSeo";
import { SidebarProvider } from "@context/SidebarContext";
import SettingServices from "@services/SettingServices";
import PageTransition from "@components/3d/PageTransition";

let persistor = persistStore(store);
let stripePromise = getStripe();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function isBackendConnectionError(reason) {
  if (!reason) return false;
  const code = reason.code ?? reason.cause?.code;
  const causeCode = reason.cause?.code ?? reason.cause?.cause?.code;
  const isAggregate =
    reason.name === "AggregateError" &&
    (reason.code === "ECONNREFUSED" || (reason.errors && reason.errors.length));
  return (
    code === "ECONNREFUSED" ||
    code === "ERR_NETWORK" ||
    code === "ERR_BAD_RESPONSE" ||
    causeCode === "ECONNRESET" ||
    (reason.message === "fetch failed" && causeCode === "ECONNRESET") ||
    isAggregate
  );
}

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [storeSetting, setStoreSetting] = useState(null);

  useEffect(() => {
    const onUnhandledRejection = (event) => {
      if (isBackendConnectionError(event.reason)) {
        event.preventDefault?.();
        event.stopImmediatePropagation?.();
        console.warn(
          "[Store] Backend API unreachable or error. Start backend: cd backend && npm run dev — or check NEXT_PUBLIC_API_BASE_URL in .env.local"
        );
      }
    };
    window.addEventListener("unhandledrejection", onUnhandledRejection, true);
    return () => window.removeEventListener("unhandledrejection", onUnhandledRejection, true);
  }, []);

  useEffect(() => {
    const fetchStoreSettings = async () => {
      try {
        const settings = await queryClient.fetchQuery({
          queryKey: ["storeSetting"],
          queryFn: async () => {
            try {
              return await SettingServices.getStoreSetting();
            } catch (e) {
              return null;
            }
          },
          staleTime: 4 * 60 * 1000, // Cache data for 4 minutes
        });

        setStoreSetting(settings || null);

        // Initialize Google Analytics
        if (settings?.google_analytic_status) {
          ReactGA.initialize(settings?.google_analytic_key || "");
          handlePageView();

          const handleRouteChange = (url) => {
            handlePageView(`/${router.pathname}`, "Kachabazar");
          };

          router.events.on("routeChangeComplete", handleRouteChange);
          return () => {
            router.events.off("routeChangeComplete", handleRouteChange);
          };
        }
      } catch (error) {
        console.error("Failed to fetch store settings:", error);
      }
    };

    fetchStoreSettings();
  }, [router]);

  return (
    <>
      {/* Render TawkMessengerReact only if tawk_chat_status is enabled */}
      {storeSetting?.tawk_chat_status && (
        <TawkMessengerReact
          propertyId={storeSetting?.tawk_chat_property_id || ""}
          widgetId={storeSetting?.tawk_chat_widget_id || ""}
        />
      )}
      <QueryClientProvider client={queryClient}>
        <SessionProvider>
          <UserProvider>
            <Provider store={store}>
              <PersistGate loading={null} persistor={persistor}>
                <SidebarProvider>
                  <Elements stripe={stripePromise}>
                    <CartProvider>
                      <DefaultSeo />
                      <PageTransition>
                        <Component {...pageProps} />
                      </PageTransition>
                    </CartProvider>
                  </Elements>
                </SidebarProvider>
              </PersistGate>
            </Provider>
          </UserProvider>
        </SessionProvider>
      </QueryClientProvider>
    </>
  );
}

export default MyApp;
