import Link from "next/link";

type WeatherState = {
  city: string;
  temperature: number;
  windSpeed: number;
  weatherCode: number;
  updatedAt: string;
};

type RatesState = {
  updatedAt: string;
  rates: Record<string, number>;
};

const WEATHER_CODE_MAP: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  95: "Thunderstorm",
};

type CbuRate = {
  Ccy: string;
  Rate: string;
  Date?: string;
};

export const dynamic = "force-dynamic";

async function getWeather(): Promise<{ data: WeatherState | null; error: string }> {
  try {
    const weatherRes = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=41.26&longitude=69.21&current_weather=true",
      { cache: "no-store" },
    );
    if (!weatherRes.ok) {
      throw new Error("Failed to load weather data.");
    }

    const weatherData = await weatherRes.json();
    const current = weatherData?.current_weather;
    if (!current) {
      throw new Error("Weather data unavailable.");
    }

    return {
      data: {
        city: "Tashkent",
        temperature: current.temperature,
        windSpeed: current.windspeed,
        weatherCode: current.weathercode,
        updatedAt: current.time,
      },
      error: "",
    };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : "Something went wrong.",
    };
  }
}

async function getRates(): Promise<{ data: RatesState | null; error: string }> {
  try {
    const ratesRes = await fetch("https://cbu.uz/uz/arkhiv-kursov-valyut/json/", {
      cache: "no-store",
    });
    if (!ratesRes.ok) {
      throw new Error("Failed to load exchange rates.");
    }

    const ratesData = (await ratesRes.json()) as CbuRate[];
    if (!Array.isArray(ratesData)) {
      throw new Error("Exchange rate data unavailable.");
    }

    const selectedCodes = ["USD", "EUR", "RUB", "GBP"];
    const selectedRates = ratesData
      .filter((item) => selectedCodes.includes(item.Ccy))
      .reduce((acc: Record<string, number>, item) => {
        const parsedRate = Number(item.Rate.replace(",", "."));
        if (!Number.isNaN(parsedRate)) {
          acc[item.Ccy] = parsedRate;
        }
        return acc;
      }, {});

    if (Object.keys(selectedRates).length === 0) {
      throw new Error("Currency rates not found in CBU response.");
    }

    return {
      data: {
        updatedAt: ratesData[0]?.Date ?? new Date().toISOString(),
        rates: selectedRates,
      },
      error: "",
    };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : "Something went wrong.",
    };
  }
}

export default async function Home() {
  const [{ data: weather, error: weatherError }, { data: rates, error: ratesError }] =
    await Promise.all([getWeather(), getRates()]);

  const shownRates = rates
    ? [
        { code: "USD", value: rates.rates.USD },
        { code: "EUR", value: rates.rates.EUR },
        { code: "RUB", value: rates.rates.RUB },
        { code: "GBP", value: rates.rates.GBP },
      ]
    : [];

  const weatherCondition = weather
    ? WEATHER_CODE_MAP[weather.weatherCode] ?? "Unknown"
    : "";

  return (
    <div className="animated-bg relative min-h-screen overflow-hidden p-6 text-white">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-violet-400/30 blur-3xl" />

      <main className="relative mx-auto flex w-full max-w-5xl flex-col gap-6">
        <header className="animate-fade-up rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-100">
            Real-time Dashboard
          </p>
          <h1 className="mt-2 bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-4xl font-bold text-transparent">
            Online Ob-havo & Valyuta Kursi
          </h1>
          <p className="mt-2 text-white/80">
            Tashkent ob-havo va CBU valyuta kurslari jonli yangilanadi.
            Bunaqasi faqat{" "}
            <span className="name-highlight">Abduvohidning</span> projectlarida
            ishlatiladi.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="glass-card animate-fade-up-delayed rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-white/20 pb-3">
              <h2 className="text-xl font-semibold">Weather</h2>
              <Link
                href="/"
                className="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm transition hover:scale-105 hover:bg-white/20"
              >
                Refresh
              </Link>
            </div>

            {weatherError && (
              <p className="rounded-xl border border-red-300/40 bg-red-500/20 px-3 py-2 text-red-100">
                {weatherError}
              </p>
            )}
            {weather && (
              <div className="space-y-3 text-white/95">
                <p className="text-2xl font-bold tracking-wide">{weather.city}</p>
                <p className="text-5xl font-extrabold">
                  {weather.temperature}
                  <span className="ml-1 text-2xl font-semibold">C</span>
                </p>
                <p className="text-white/90">Condition: {weatherCondition}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-3">
                    <p className="text-xs text-white/70">Wind speed</p>
                    <p className="text-lg font-semibold">{weather.windSpeed} km/h</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-3">
                    <p className="text-xs text-white/70">Updated</p>
                    <p className="text-sm font-semibold">
                      {new Date(weather.updatedAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="glass-card animate-fade-up-late rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-white/20 pb-3">
              <h2 className="text-xl font-semibold">Valyuta Kursi</h2>
              <Link
                href="/"
                className="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm transition hover:scale-105 hover:bg-white/20"
              >
                Refresh
              </Link>
            </div>

            {ratesError && (
              <p className="rounded-xl border border-red-300/40 bg-red-500/20 px-3 py-2 text-red-100">
                {ratesError}
              </p>
            )}
            {rates && (
              <div className="space-y-3">
                <p className="text-sm text-white/80">
                  Updated: {new Date(rates.updatedAt).toLocaleString()}
                </p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {shownRates.map((item) => (
                    <li
                      key={item.code}
                      className="rate-item rounded-2xl border border-white/20 bg-white/10 px-4 py-3"
                    >
                      <p className="text-xs tracking-wide text-white/70">{item.code}</p>
                      <p className="text-lg font-semibold">
                        1 {item.code} = {item.value?.toLocaleString()} UZS
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>

        <footer className="animate-fade-up-late text-center text-sm text-white/70">
          Live data from Open-Meteo and CBU
        </footer>
      </main>
    </div>
  );
}
