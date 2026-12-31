import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-4" id="supportWrapper">
        <h5>Support Portal</h5>
        <a href="">Track Tickets</a>
      </div>
      <div className="p-4" id="supportWrapper1">
      
        <div className="col-5 p-4">
            <h1 className="fs-5 mb-3">Search for an answer or browse help topics to create a ticket</h1>
            <input className="mb-3" placeholder="Eg: how do I activate F&O, why is my order getting rejected.."/><br/>
            <a href="" >Track account opening</a>
            <a href="" className="mx-2">Track segment activation</a>
            <a href="" className="mx-2">Intraday margins</a>
            <a href="">Kite user manual</a>
        </div>
        <div className="col-2"></div>
        <div className="col-5 p-4">
            <h1 className="fs-5">Featured</h1>
            <ol>
                <li><a href="">Current Takeovers and Delisting - January, 2024</a><br /></li>
                <li><a href="">Latest Intraday Leverages - MIS & CO</a><br /></li>
            </ol>    
        </div>
      
      </div>
    </section>
  );
}

export default Hero;
