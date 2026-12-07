"use client";

import Link from "next/link";
import { useState } from "react";
import { DISTRICTS, NepalNaksha, getDistrictInfo, type ValidDistrict } from "nepal-naksha-react";
import { naksha } from "@/lib/nepal-naksha";

export function NakshaDemo() {
  return <article className="site-preview">
    <h3><Link href="/projects/nepal-naksha">{naksha.title} ↗</Link></h3>
    <p>{naksha.description}</p>
    <NakshaMap />
    <div className="demo-links"><a href={naksha.github}>GitHub ↗</a><a href={naksha.npm}>npm package ↗</a></div>
  </article>;
}

export function NakshaMap() {
  const [district, setDistrict] = useState<ValidDistrict>("Kathmandu");
  const info = getDistrictInfo(district);
  return <div className="naksha-panel">
      <NepalNaksha value={district} onSelect={setDistrict}
        colors={{active:"#659a88",hover:"#b5dfbf",selected:"#fa8860",stroke:"#233c37",selectedStroke:"#663727"}}/>
      <div className="naksha-selection">
        <label>District <select value={district} onChange={e => setDistrict(e.target.value as ValidDistrict)}>
          {DISTRICTS.map(name => <option key={name}>{name}</option>)}
        </select></label>
        {info && <p aria-live="polite"><strong lang="ne">{info.nepali}</strong> · {info.provinceName} Province · HQ {info.headquarters}</p>}
      </div>
  </div>;
}
