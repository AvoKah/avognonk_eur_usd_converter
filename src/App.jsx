import { useEffect, useState } from "react";

function App() {
  const [fxRate, setFxRate] = useState(1.1);
  const [isEur, setIsEur] = useState(true);
  const [amount, setAmount] = useState(100);
  const [isOverriddenFx, setIsOverriddenFx] = useState(false);

  useEffect(() => {
    if (isOverriddenFx) return;
    setInterval(() => {
      const rnd = Math.random() * 0.1 - 0.05;
      setFxRate(p => +(p + rnd).toFixed(3));
    }, 3000);

  }, [isOverriddenFx]);

  const converted =
    isEur
      ? (amount * fxRate).toFixed(2)
      : (amount / fxRate).toFixed(2);

  return (
    <>
      <h1>Kevin Avognon's USD-EUR converter</h1>

      <p>
        FX Rate: 1 EUR = {fxRate} USD
      </p>
      <p>
        Override FX rate:
        <input
          value={fxRate}
          onChange={e => {
            setFxRate(+e.target.value);
            setIsOverriddenFx(true);
          }}
        />

        {isOverriddenFx && (
          <button onClick={() => setIsOverriddenFx(false)}>
            Back to auto FX
          </button>
        )}
      </p>

      <div>
        <button onClick={() => setIsEur(true)} disabled={isEur}>EUR → USD</button>
        <button onClick={() => setIsEur(false)} disabled={!isEur}>USD → EUR</button>
      </div>

      <input
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <p>
        {isEur
          ? amount + " EUR = " + converted + " USD"
          : amount + " USD = " + converted + " EUR"}
      </p>
    </>
  )
}

export default App
