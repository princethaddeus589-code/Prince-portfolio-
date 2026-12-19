import Laptop from "./Laptop.jsx";
import { services } from "../data.js";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <div className="about-art">
          <Laptop />
        </div>
        <div>
          <h2>About me</h2>
          <p className="body">
            I'm Prince Thaddeus, a full stack developer. I create all kinds of websites and apps: portfolios, online stores,
            marketplaces, streaming platforms, games and more.
          </p>
          <p className="body">
            I care about two things equally: how a product looks on a phone screen, and whether every button
            does its job. Accounts, payments, uploads and chat are built for real use, not as demos.
          </p>
          <ul className="services">
            {services.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
