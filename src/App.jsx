import "./App.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import DiscountCalculator from "./DiscountCalculator";

function App() {
  return (
    <>
      <div
        style={{
          height: "100vh",
          width: "100vw",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p
          style={{
            marginBottom: "70px",
            color: "#3f1469ff;",
            fontSize: "50px",
            fontFamily: "fantasy",
          }}
        >
          Discount Calculator
        </p>
        <DiscountCalculator />
      </div>
    </>
  );
}

export default App;
