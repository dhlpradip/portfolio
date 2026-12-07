"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { bouquets, npr, rounds } from "@/lib/project-demos";

function GuessYear() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState(1980);
  const [scores, setScores] = useState<number[]>([]);
  const photo = rounds[index];
  const revealed = scores.length > index;
  const distance = Math.abs(photo.year - guess);
  const total = scores.reduce((sum, score) => sum + score, 0);
  const lastRound = index === rounds.length - 1;

  function continueGame() {
    if (!revealed) {
      setScores([...scores, Math.max(0, 1000 - distance * 20)]);
      return;
    }
    if (lastRound) setScores([]);
    setIndex(lastRound ? 0 : index + 1);
    setGuess(1980);
  }

  return <div className="guess-demo">
    <div className="round-topline"><span>Round {index + 1} of {rounds.length}</span><span>Score: {total}</span></div>
    <div className="round-card">
      <Image className="archive-photo" src={photo.image} width={900} height={560} alt={photo.alt}/>
      <div className="round-body">
        {revealed ? <>
          <h4>{photo.alt}.</h4>
          <dl className="round-numbers">
            <div><dt>Your guess</dt><dd>{guess}</dd></div>
            <div><dt>Archive year</dt><dd>c. {photo.year}</dd></div>
            <div><dt>Round points</dt><dd>{scores[index]}</dd></div>
          </dl>
          <dl className="round-totals">
            <div><dt>Distance</dt><dd>{distance} <small>{distance === 1 ? "year" : "years"}</small></dd></div>
            <div><dt>Total score</dt><dd>{total}</dd></div>
          </dl>
        </> : <>
          <label htmlFor="demo-year">What year was this? <strong>{guess}</strong></label>
          <input id="demo-year" type="range" min="1900" max="2020" value={guess}
            onChange={e => setGuess(Number(e.target.value))}/>
        </>}
        <p className="round-credit">{photo.photographer} · {photo.place}<br/>
          Rounds Imaging · <a href={photo.source}>Source ↗</a>
        </p>
        <button type="button" onClick={continueGame}>{revealed ? (lastRound ? "Play again" : "Next photo") : "Check my guess"}</button>
        <span role="status" className="sr-only">{revealed
          ? `Archive year around ${photo.year}. Your guess was ${guess}. Round points ${scores[index]}. Total ${total}.`
          : `Round ${index + 1}. Choose a year.`}</span>
      </div>
    </div>
  </div>;
}

export function BouquetCart() {
  const [quantities, setQuantities] = useState(bouquets.map(() => 0));
  const total = bouquets.reduce((sum, item, i) => sum + item.price * quantities[i], 0);
  function change(index: number, delta: number) {
    setQuantities(current => current.map((value, i) => i === index ? Math.max(0, value + delta) : value));
  }
  return <div className="cart-demo">
    <p className="demo-meta">Build a sample cart</p>
    <div className="bouquets">{bouquets.map((item, i) =>
      <div key={item.name} className="bouquet">
        <Image src={item.image} width={500} height={400} alt={item.name}/>
        <strong>{item.name}</strong><p>{npr(item.price)}</p>
        <div className="quantity">
          <button disabled={!quantities[i]} onClick={() => change(i, -1)} aria-label={"Remove one " + item.name}>−</button>
          <output aria-label={item.name + " quantity"}>{quantities[i]}</output>
          <button onClick={() => change(i, 1)} aria-label={"Add one " + item.name}>+</button>
        </div>
      </div>)}</div>
    <div className="cart-summary"><span>Sample subtotal</span><strong aria-live="polite">{npr(total)}</strong></div>
  </div>;
}

type PreviewProps = {
  title: string; slug: string; summary: string; live: string; cover: string;
  action: string; children: ReactNode;
};

function Preview({title, slug, summary, live, cover, action, children}: PreviewProps) {
  return <article className="site-preview">
    <h3><Link href={"/projects/" + slug}>{title} ↗</Link></h3>
    <p>{summary}</p>
    <details open={slug === "kaileko"}>
      <summary>
        <Image src={cover} width={1000} height={633} sizes="(max-width: 850px) 88vw, 650px" alt={title + " live homepage screenshot"}/>
        <span><b className="open-demo">{action}</b><b className="close-demo">View site preview</b><i aria-hidden>↕</i></span>
      </summary>
      {children}
    </details>
    <div className="demo-links"><Link href={"/projects/" + slug}>Case study</Link><a href={live}>Visit live site ↗</a></div>
  </article>;
}

export function ProjectDemo({project}: {project:{slug:string;title:string;summary:string;live:string}}) {
  const history = project.slug === "kaileko";
  return <Preview {...project} cover={history ? "/demos/kaileko.webp" : "/demos/flowers.webp"}
    action={history ? "Play a two-photo round" : "Try the bouquet cart"}>
    {history ? <GuessYear/> : <BouquetCart/>}
  </Preview>;
}
