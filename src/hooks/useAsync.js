// import axios from "axios";
// import { useEffect, useState } from "react";

// const useAsync = (asyncFunction) => {
//   const [data, setData] = useState([] || {});
//   const [error, setError] = useState("");
//   const [errCode, setErrCode] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let unmounted = false;
//     let source = axios.CancelToken.source();

//     (async () => {
//       try {
//         const res = await asyncFunction({ cancelToken: source.token });
//         if (!unmounted) {
//           setData(res);
//           // console.log("res", res);
//           setError("");
//           setLoading(false);
//         }
//       } catch (err) {
//         setErrCode(err?.response?.status);
//         if (!unmounted) {
//           console.log(err.message);
//           setError(err.message);
//           if (axios.isCancel(err)) {
//             setError(err.message);
//             setLoading(false);
//             setData({});
//           } else {
//             // console.log('another error happened:' + err.message);
//             setError(err.message);
//             setLoading(false);
//             setData({});
//           }
//         }
//       }
//     })();

//     return () => {
//       unmounted = true;
//       source.cancel("Cancelled in cleanup");
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//     // }, [currentPage]);
//   }, []);

//   useEffect(() => {
//     if (errCode === 401) {
//       console.log("status 401", errCode);
//       window.location.replace(`${process.env.NEXT_PUBLIC_STORE_DOMAIN}`);
//     }
//   }, [errCode]);

//   return {
//     data,
//     error,
//     loading,
//   };
// };

// export default useAsync;

import axios from "axios";
import { useEffect, useState } from "react";

const useAsync = (asyncFunction) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [errCode, setErrCode] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController(); // ✅ Use AbortController instead of CancelToken

    (async () => {
      try {
        const res = await asyncFunction({ signal: controller.signal });
        if (isMounted) {
          setData(res);
          setError(null);
          setLoading(false);
        }
      } catch (err) {
        if (axios.isCancel(err)) {
          console.log("Request was cancelled:", err.message);
        } else {
          console.error("API Error:", err);

          if (isMounted) {
            setErrCode(err?.response?.status || "Unknown");
            setError(err?.response?.data?.message || err.message);
            setLoading(false);
            setData(null);
          }
        }
      }
    })();

    return () => {
      isMounted = false;
      controller.abort(); // ✅ Abort request on cleanup
    };
  }, []);

  useEffect(() => {
    if (errCode === 401) {
      console.warn("Unauthorized (401) - Redirecting to login.");
      window.location.replace(process.env.NEXT_PUBLIC_STORE_DOMAIN || "/");
    }
  }, [errCode]);

  return {
    data,
    error,
    loading,
  };
};

export default useAsync;
