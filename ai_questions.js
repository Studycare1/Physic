// ai_questions.js — Studycare Physics Champion 2026
// AI Analysis-Based Important Questions (Ch1–Ch5)

const aiData = {
  ch1: {
    title: "Ch 1 – Electric Charges & Fields",
    questions: [
      { q: "A point charge q is placed at the centre of a cube. The flux through one face of the cube is:", o: ["q/ε₀","q/6ε₀","q/2ε₀","q/12ε₀"], a: "B", e: "Total flux q/ε₀, divided equally among 6 faces → q/6ε₀." },
      { q: "Two point charges +q and −q are placed at distance 2a apart. Electric field at midpoint is:", o: ["Zero","(1/4πε₀)(2q/a²)","(1/4πε₀)(q/a²)","(1/4πε₀)(4q/a²)"], a: "B", e: "Both fields act in same direction → E = 2 × kq/a²." },
      { q: "A charge q is placed at the corner of a cube. The flux through the cube is:", o: ["q/ε₀","q/8ε₀","q/24ε₀","q/6ε₀"], a: "B", e: "Corner charge shared by 8 cubes → flux through one cube = q/8ε₀." },
      { q: "Electric field due to uniformly charged spherical shell at a point inside it is:", o: ["Zero","σ/ε₀","(1/4πε₀)(q/R²)","(1/4πε₀)(q/r²)"], a: "A", e: "Enclosed charge inside = 0 → E = 0." },
      { q: "Two charges +4 μC and −2 μC are 10 cm apart. Force between them is:", o: ["7.2 N (attractive)","7.2 N (repulsive)","3.6 N (attractive)","3.6 N (repulsive)"], a: "A", e: "F = 9×10⁹ × 4×10⁻⁶ × 2×10⁻⁶ / (0.1)² = 7.2 N; opposite charges → attractive." },
      { q: "A body has charge −4.8 × 10⁻¹⁸ C. Number of excess electrons is:", o: ["10","20","30","40"], a: "C", e: "n = Q/e = 4.8×10⁻¹⁸ / 1.6×10⁻¹⁹ = 30." },
      { q: "Electric field at a point on equatorial line of dipole is:", o: ["Along p⃗","Opposite to p⃗","Perpendicular to p⃗","Zero"], a: "B", e: "E_equatorial = kp/r³, opposite to p⃗." },
      { q: "Two charges +q and +4q are placed 30 cm apart. Neutral point lies at:", o: ["10 cm from +q","20 cm from +q","15 cm from +q","30 cm from +q"], a: "A", e: "q/x² = 4q/(30−x)² → x = 10 cm." },
      { q: "Dipole moment 2 × 10⁻⁶ C·m in uniform field 10⁵ N/C at 30°. Torque is:", o: ["0.1 N·m","0.2 N·m","0.3 N·m","0.4 N·m"], a: "A", e: "τ = pE sin30° = 2×10⁻⁶ × 10⁵ × 0.5 = 0.1 N·m." },
      { q: "A charged particle q, mass m in uniform field E. Its acceleration is:", o: ["qE/m","mE/q","q/mE","E/qm"], a: "A", e: "a = F/m = qE/m." }
    ]
  },

  ch2: {
    title: "Ch 2 – Electrostatic Potential & Capacitance",
    questions: [
      { q: "Electric potential at centre of a uniformly charged spherical shell is:", o: ["Zero","kQ/R","kQ/r²","Infinite"], a: "B", e: "Inside shell potential is constant and equal to surface value kQ/R." },
      { q: "Work done in moving a charge q along equipotential surface is:", o: ["qV","Zero","qV/2","Infinite"], a: "B", e: "ΔV = 0 → W = qΔV = 0." },
      { q: "Two capacitors 3 μF and 6 μF in series across 100 V. Charge on each is:", o: ["100 μC","200 μC","300 μC","600 μC"], a: "B", e: "C_s = 2 μF → Q = C_s V = 2×100 = 200 μC." },
      { q: "A parallel plate capacitor has capacitance C. If a dielectric of constant K fills it completely, new capacitance is:", o: ["C/K","KC","C+K","C−K"], a: "B", e: "C' = KC." },
      { q: "Energy density of electric field is given by:", o: ["½ε₀E²","ε₀E²","½ε₀E","ε₀/E²"], a: "A", e: "u = ½ε₀E²." },
      { q: "Three capacitors of 2 μF each are connected in parallel. Equivalent capacitance is:", o: ["2 μF","3 μF","6 μF","2/3 μF"], a: "C", e: "C_p = 2+2+2 = 6 μF." }
    ]
  },

  ch3: {
    title: "Ch 3 – Current Electricity",
    questions: [
      { q: "A wire of resistance R is stretched to double its length. New resistance is:", o: ["R/2","2R","4R","R/4"], a: "C", e: "R ∝ l² → length double → R becomes 4R." },
      { q: "Three resistors 2Ω, 3Ω, 6Ω in parallel. Equivalent resistance is:", o: ["1 Ω","2 Ω","11 Ω","6 Ω"], a: "A", e: "1/R = 1/2 + 1/3 + 1/6 = 1 → R = 1 Ω." },
      { q: "A cell of emf 2 V and internal resistance 1 Ω is connected to 1 Ω external resistance. Current is:", o: ["0.5 A","1 A","2 A","4 A"], a: "B", e: "I = E/(R+r) = 2/2 = 1 A." },
      { q: "Kirchhoff's junction rule is based on conservation of:", o: ["Energy","Charge","Momentum","Mass"], a: "B", e: "ΣI = 0 at junction → conservation of charge." },
      { q: "Drift velocity of electrons in a conductor is of order:", o: ["10⁶ m/s","10⁻⁴ m/s","10⁸ m/s","10² m/s"], a: "B", e: "Drift velocity ≈ 10⁻⁴ m/s." },
      { q: "Two bulbs 100 W and 60 W are in series across 220 V. Which glows brighter?", o: ["100 W bulb","60 W bulb","Both equal","None"], a: "B", e: "In series, P ∝ R; 60 W bulb has higher R → glows brighter." }
    ]
  },

  ch4: {
    title: "Ch 4 – Moving Charges & Magnetism",
    questions: [
      { q: "A charged particle enters a magnetic field perpendicular to it. Its path is:", o: ["Straight line","Circle","Parabola","Helix"], a: "B", e: "v ⊥ B → circular path." },
      { q: "Magnetic force on a charge moving parallel to magnetic field is:", o: ["Maximum","Zero","qBv","qBv/2"], a: "B", e: "v ∥ B → v × B = 0 → F = 0." },
      { q: "A current carrying straight conductor produces magnetic field at distance r:", o: ["∝ r","∝ 1/r","∝ 1/r²","∝ r²"], a: "B", e: "B = μ₀I/(2πr) → B ∝ 1/r." },
      { q: "An ammeter is converted from galvanometer by connecting:", o: ["Low resistance in series","Low resistance in parallel","High resistance in series","High resistance in parallel"], a: "B", e: "Low resistance shunt in parallel." },
      { q: "A proton and α-particle enter same magnetic field with same velocity perpendicularly. Ratio of radii is:", o: ["1 : 2","1 : 4","2 : 1","1 : 1"], a: "A", e: "r = mv/qB → r_p/r_α = (m/e)/(4m/2e) = 1/2." },
      { q: "Magnetic field inside a long solenoid is:", o: ["μ₀nI","μ₀I/(2πr)","μ₀n²I","Zero"], a: "A", e: "B = μ₀nI." }
    ]
  },

  ch5: {
    title: "Ch 5 – Magnetism & Matter",
    questions: [
      { q: "Time period of oscillation of a bar magnet in horizontal field BH is T. If BH is made 4 times, new T is:", o: ["T/2","2T","4T","T/4"], a: "A", e: "T ∝ 1/√BH → BH×4 → T/2." },
      { q: "Magnetic susceptibility of a diamagnetic material is:", o: ["Small positive","Small negative","Large positive","Zero"], a: "B", e: "Diamagnetic → small negative χ." },
      { q: "At magnetic pole of Earth, angle of dip is:", o: ["0°","45°","90°","180°"], a: "C", e: "At magnetic pole δ = 90°." },
      { q: "A bar magnet of magnetic moment M is cut into two equal halves perpendicular to its length. Moment of each part is:", o: ["M","M/2","2M","M/4"], a: "B", e: "Each half becomes a dipole with reduced pole strength/length." },
      { q: "Ferromagnetic materials are strongly attracted by magnet because μr is:", o: ["< 1","= 1",">> 1","= 0"], a: "C", e: "μr >> 1 for ferromagnetic." },
      { q: "Angle of dip at equator is:", o: ["0°","30°","60°","90°"], a: "A", e: "At equator δ = 0°." }
    ]
  }
};
