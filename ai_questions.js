// ai_questions.js — Studycare Physics Champion 2026
// AI Analysis-Based Important Questions
// Format: { q, o:[A,B,C,D], a:"correct", e:"solution" }

const aiData = {
  ch1: {
    title: "Ch 1 – Electric Charges & Fields",
    questions: [
      { q: "A point charge q is placed at the centre of a cube. The flux through one face of the cube is:", o: ["q/ε₀","q/6ε₀","q/2ε₀","q/12ε₀"], a: "B", e: "Total flux = q/ε₀. By symmetry, each of 6 faces receives q/6ε₀." },
      { q: "Two point charges +q and −q are placed at distance 2a apart. The electric field at the midpoint is:", o: ["Zero","(1/4πε₀)(2q/a²)","(1/4πε₀)(q/a²)","(1/4πε₀)(4q/a²)"], a: "B", e: "Both charges produce fields in same direction at midpoint: E = 2 × (1/4πε₀)(q/a²)." },
      { q: "A charge q is placed at the corner of a cube. The flux through the cube is:", o: ["q/ε₀","q/8ε₀","q/24ε₀","q/6ε₀"], a: "B", e: "Corner charge is shared by 8 cubes → flux through one cube = q/(8ε₀)." },
      { q: "Electric field due to a uniformly charged spherical shell at a point inside it is:", o: ["Zero","σ/ε₀","(1/4πε₀)(q/R²)","(1/4πε₀)(q/r²)"], a: "A", e: "Inside uniformly charged shell, enclosed charge = 0 → E = 0." },
      { q: "Two charges +4 μC and −2 μC are 10 cm apart. The force between them is:", o: ["7.2 N (attractive)","7.2 N (repulsive)","3.6 N (attractive)","3.6 N (repulsive)"], a: "A", e: "F = 9×10⁹ × 4×10⁻⁶ × 2×10⁻⁶ / (0.1)² = 7.2 N; opposite charges → attractive." },
      { q: "A body has a charge of −4.8 × 10⁻¹⁸ C. Number of excess electrons is:", o: ["10","20","30","40"], a: "C", e: "n = Q/e = 4.8×10⁻¹⁸ / 1.6×10⁻¹⁹ = 30." },
      { q: "Electric field at a point on the equatorial line of a dipole is:", o: ["Along p⃗","Opposite to p⃗","Perpendicular to p⃗","Zero"], a: "B", e: "E_equatorial = (1/4πε₀)(p/r³), directed opposite to p⃗." },
      { q: "Two charges +q and +4q are placed 30 cm apart. The neutral point lies at:", o: ["10 cm from +q","20 cm from +q","15 cm from +q","30 cm from +q"], a: "A", e: "q/x² = 4q/(30−x)² → (30−x)/x = 2 → x = 10 cm from +q." },
      { q: "A dipole of moment 2 × 10⁻⁶ C·m is placed in a uniform field 10⁵ N/C at 30°. Torque on it is:", o: ["0.1 N·m","0.2 N·m","0.3 N·m","0.4 N·m"], a: "A", e: "τ = pE sin30° = 2×10⁻⁶ × 10⁵ × 0.5 = 0.1 N·m." },
      { q: "A charged particle of charge q and mass m is placed in a uniform electric field E. Its acceleration is:", o: ["qE/m","mE/q","q/mE","E/qm"], a: "A", e: "F = qE, a = F/m = qE/m." }
    ]
  }
};
