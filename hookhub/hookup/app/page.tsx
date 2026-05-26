import hooksData from "../data/hooks.json";
import { Hook } from "../types/hook";
import Hero from "../components/Hero";
import Header from "../components/Header";
import HookCard from "../components/HookCard";
import Footer from "../components/Footer";

const hooks = hooksData as Hook[];
const featured = hooks.filter((h) => h.featured);
const rest = hooks.filter((h) => !h.featured);

export default function Home() {
  return (
    <>
      <Hero />
      <Header />

      <main id="hooks" className="mx-auto w-full max-w-6xl px-4 sm:px-6 pb-20 flex flex-col gap-16">
        {/* Featured */}
        {featured.length > 0 && (
          <section aria-labelledby="featured-heading">
            <div className="flex items-center gap-3 mb-8">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="var(--accent)" aria-hidden="true">
                <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.872 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
              </svg>
              <h2
                id="featured-heading"
                className="text-xl font-bold"
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                Featured Hooks
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featured.map((hook, i) => (
                <HookCard
                  key={hook.id}
                  hook={hook}
                  className={`animate-slide-up stagger-${Math.min(i + 1, 6)}`}
                />
              ))}
            </div>
          </section>
        )}

        {/* All hooks */}
        <section aria-labelledby="all-heading">
          <h2
            id="all-heading"
            className="text-xl font-bold mb-8"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            All Hooks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((hook, i) => (
              <HookCard
                key={hook.id}
                hook={hook}
                className={`animate-slide-up stagger-${Math.min(i + 1, 6)}`}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
