import React from "react";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center mt-5">
        <img
          src="/media/images/homeHero1.svg"
          alt="Hero Image"
          className="mb-5"
          style={{ width: "70%", margin: "0 auto" }}
        />
        <h1 className="mt-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>
        <button
          className="p-2 btn btn-primary fs-5"
          style={{ width: "15%", margin: "0 auto" }}
          onClick={() => (window.location.href = "/signup")}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Hero;
