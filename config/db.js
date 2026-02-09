require("dotenv").config();
const mongoose = require("mongoose");

function clean(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/\uFEFF/g, "")
    .trim()
    .replace(/^["']+|["']+$/g, "")
    .replace(/[\r\n\t]+/g, "");
}

function srvToStandardUri(srvUri) {
  const m = srvUri.match(/^mongodb\+srv:\/\/([^:]+):([^@]+)@([^/]+)(?:\/([^?]*))?(?:\?(.*))?$/);
  if (!m) return null;
  const [, user, pass, host, pathDb, query = ""] = m;
  const db = (pathDb && pathDb.trim()) || "kachabazar";
  const enc = encodeURIComponent;
  const q = query ? `${query}&ssl=true` : "ssl=true";
  return `mongodb://${enc(user)}:${enc(pass)}@${host}:27017/${db}?${q}`;
}

function getMongoUri() {
  const raw = clean(process.env.MONGO_URI || "");
  if (raw) {
    if (raw.startsWith("mongodb+srv://")) {
      const standard = srvToStandardUri(raw);
      if (standard) return standard;
    }
    return raw;
  }
  const user = clean(process.env.MONGO_USER || process.env.MONGO_URI_USER || "");
  const pass = clean(process.env.MONGO_PASS || process.env.MONGO_URI_PASS || "");
  const host = clean(process.env.MONGO_HOST || process.env.MONGO_URI_HOST || "").replace(/^https?:\/\//, "").split("/")[0];
  const db = clean(process.env.MONGO_DB || "") || "kachabazar";
  if (user && pass && host) {
    const enc = encodeURIComponent;
    return `mongodb://${enc(user)}:${enc(pass)}@${host}:27017/${db}?ssl=true&retryWrites=true&w=majority`;
  }
  return null;
}

const connectDB = async () => {
  const uri = getMongoUri();
  if (!uri) {
    console.error(
      "MongoDB connection failed! Set MONGO_URI in .env, or MONGO_USER, MONGO_PASS, MONGO_HOST (and optional MONGO_DB)."
    );
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    console.log("mongodb connection success!");
  } catch (err) {
    console.log("mongodb connection failed!", err.message);
  }
};

module.exports = {
  connectDB,
};


// require("dotenv").config();
// const mongoose = require("mongoose");

// const connectDB = async () => {
//   console.log("db:>>>>",process.env.MONGO_URI)
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("mongodb connection success!");
//   } catch (err) {
//     console.error("mongodb connection failed!", err.message);
//   }
// };

// module.exports = {
//   connectDB,
// };
