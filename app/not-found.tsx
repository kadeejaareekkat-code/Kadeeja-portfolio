import Link from "next/link";
import Nav from "@/components/Nav";
export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap section">
        <p className="eyebrow"><span className="no">404</span> Not found</p>
        <h1 className="h2" style={{ margin: "24px 0 32px" }}>This sheet is not in the set.</h1>
        <Link className="btn btn--solid" href="/#works">Back to selected works <span className="arr">→</span></Link>
      </main>
    </>
  );
}
