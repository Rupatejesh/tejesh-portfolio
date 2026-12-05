export default function Atmosphere() {
  return (
    <>
      <div className="winter-atmosphere" aria-hidden="true">
        <img
          className="winter-background-image"
          src="/images/asr-district-gemini.jpg"
          alt=""
        />
        <div className="winter-wash" />
      </div>
      <div className="winter-snow">
        {Array.from({ length: 56 }, (_, index) => (
          <span
            className={`snowflake${index % 9 === 0 ? " snowflake-crystal" : ""}`}
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${-((index * 0.63) % 12)}s`,
              animationDuration: `${7 + (index % 8)}s`,
              opacity: 0.5 + (index % 5) * 0.1,
              "--snow-size": `${3 + (index % 4)}px`,
            }}
          >
            {index % 9 === 0 ? "❄" : null}
          </span>
        ))}
      </div>
    </>
  );
}
