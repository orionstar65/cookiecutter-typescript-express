interface Settings {
  ENV: string;
  HOST: string;
  PORT: number;
}

function localSettings(): Settings {
  return {
    ENV: process.env.NODE_ENV || "local",
    HOST: process.env.HOST || "http://localhost",
    PORT: parseInt(process.env.PORT || "8080"),
  };
}

function devSettings(): Settings {
  return {
    ENV: process.env.NODE_ENV || "dev",
    HOST: process.env.HOST || "https://apis.dev.pryoninc.com",
    PORT: parseInt(process.env.PORT || "8080"),
  };
}

function prodSettings(): Settings {
  return {
    ENV: process.env.NODE_ENV || "local",
    HOST: process.env.HOST || "https://apis.prod.pryoninc.com",
    PORT: parseInt(process.env.PORT || "8080"),
  };
}

function getCurrentSettings(): Settings {
  switch (process.env.NODE_ENV || "local") {
    case "local":
      return localSettings();
    case "dev":
      return devSettings();
    case "prod":
      return prodSettings();
    default:
      return localSettings();
  }
}

const currentSettings: Settings = getCurrentSettings();
export default currentSettings;
