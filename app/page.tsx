import { Button } from "@/components/Button";
import Image from "next/image";

export default function Home() {
  return <div className="container"><section className="hero"><div className="hero-copy"><span className="eyebrow">Independent product designer / 2026</span><h1>Designing things that feel <em>clear.</em></h1><p className="lead">Hi, I&apos;m Andie Cris. I turn complex ideas into simple, useful digital experiences for people and the teams building them.</p><div className="hero-actions"><Button href="/projects">View projects</Button><Button href="/contact" variant="outline">Contact me</Button></div></div><div className="hero-art"><Image src="/meme.jpg" alt="Portrait" width={360} height={465} className="portrait-image" /></div></section></div>;
}
