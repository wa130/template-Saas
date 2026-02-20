import "./Hero/Hero.css";
import { Icons } from "@/lib/Icons";

export default function Hero() {
  return (
    <section className="hero">
      <div className="right">
        <h1>Your tagline here for your cool product</h1>
        <p>
          This is a great place to describe your product and what it does. This
          is a great place to describe your product and what it does.
        </p>

        <ul className="good">
          <li>
            <Icons.Check size={22} className="check" />
            <span>Good reason one</span>
          </li>
          <li>
            <Icons.Check size={22} className="check" />
            <span>Good reason two</span>
          </li>
          <li>
            <Icons.Check size={22} className="check" />
            <span>Good reason three</span>
          </li>
          <li>
            <Icons.Check size={22} className="check" />
            <span>Good reason four</span>
          </li>
        </ul>

        <button className="btn-cta">
          Start now <Icons.ArrowRight size={24} />
        </button>

        <div className="happy-user">
          <ul className="profile">
            <li>
              <Icons.User />
            </li>
            <li>
              <Icons.User />
            </li>
            <li>
              <Icons.User />
            </li>
            <li>
              <Icons.User />
            </li>
            <li>
              <Icons.User />
            </li>
          </ul>

          <div className="comment">
            <ul className="star">
              <li>
                <Icons.Star />
              </li>
              <li>
                <Icons.Star />
              </li>
              <li>
                <Icons.Star />
              </li>
              <li>
                <Icons.Star />
              </li>
              <li>
                <Icons.Star />
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="left">
        <h1>Your grapich</h1>
      </div>
    </section>
  );
}
