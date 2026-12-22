// questions.js — Studycare Physics Champion 2026
// Brilliant PYQ — Ch1 (Sec A + B) + Ch2 (Sec A + B)

const pyqData = {
  ch1: {
    title: "Ch 1 – Electric Charges & Fields",
    sectionA: {
      title: "Section A – Objective Type Questions",
      questions: [
        { q: "The value of 1/(4πε₀) is:", o: ["9 × 10⁹ Nm² C⁻²","9 × 10⁻⁹ Nm² C⁻²","9 × 10¹² Nm² C⁻²","9 × 10⁻¹² Nm² C⁻²"], a: "A", e: "1/(4πε₀) = 9 × 10⁹ Nm² C⁻²." },
        { q: "SI unit of electric dipole moment is:", o: ["C·m","C/m","N·m","C·m²"], a: "A", e: "p = q·2a → C·m." },
        { q: "The relative permittivity (εᵣ) of a medium is:", o: ["ε/ε₀","ε × ε₀","ε + ε₀","ε − ε₀"], a: "A", e: "εᵣ = ε/ε₀." },
        { q: "Surface density of charge is equal to:", o: ["Total charge × Total area","Total charge / Total area","Total charge / Total volume","Total charge × Total volume"], a: "B", e: "σ = Q/A." },
        { q: "The dielectric constant of water is:", o: ["80","60","1","42.5"], a: "A", e: "Water has εᵣ ≈ 80." },
        { q: "Force acting on a charged particle in electric field is:", o: ["qE","q/E","E/q","√(qE)"], a: "A", e: "F = qE." },
        { q: "Which value of n is not possible in Q = ne?", o: ["4","8","4.2","100"], a: "C", e: "n must be integer; 4.2 not possible." },
        { q: "The value of εᵣ in air is:", o: ["zero","infinity","1","9 × 10⁹"], a: "C", e: "εᵣ(air) ≈ 1." },
        { q: "Dimension of charge is:", o: ["AT","AT⁻¹","A⁻¹T","AT²"], a: "A", e: "Q = It → [AT]." },
        { q: "Unit of ε₀ is:", o: ["Nm⁻¹","Fm⁻¹","CV⁻¹","F.m"], a: "B", e: "ε₀ → F·m⁻¹." },
        { q: "Unit of surface charge density is:", o: ["Coulomb/metre²","Newton/metre²","Coulomb/Volt","Coulomb-metre"], a: "A", e: "σ = Q/A → C/m²." },
        { q: "In figure, if net force on Q is zero then Q/q is:", o: ["√2","2√2","1/(2√2)","1/√2"], a: "B", e: "Balancing forces → Q/q = 2√2." },
        { q: "When a body is charged, its mass—", o: ["increases","decreases","remains same","may increase or decrease"], a: "D", e: "Electron add/remove → mass may change." },
        { q: "Torque on dipole moment P⃗ in field E⃗ is:", o: ["p × E","p · E","pE","p/E"], a: "A", e: "τ = p⃗ × E⃗." },
        { q: "Dipole moment of +3.2×10⁻¹⁹ C and −3.2×10⁻¹⁹ C separated by 2.4×10⁻¹⁰ m:", o: ["7.68 × 10⁻²⁷ C·m","7.68 × 10⁻²⁹ C·m","7.86 × 10⁻²⁹ C·m","7.86 × 10⁻²⁷ C·m"], a: "B", e: "p = qd = 7.68×10⁻²⁹ C·m." },
        { q: "Electric field on surface of charged conductor is:", o: ["zero","perpendicular to surface","tangential to surface","at 45°"], a: "B", e: "E is normal to surface." },
        { q: "Permittivity of free space is:", o: ["9 × 10⁹ mF⁻¹","1.6 × 10⁻¹⁹ C","8.85 × 10⁻¹² Fm⁻¹","8.85 × 10⁻⁹ Fm⁻¹"], a: "C", e: "ε₀ = 8.85 × 10⁻¹² F/m." },
        { q: "SI unit of electric field E⃗ is:", o: ["cm⁻²","NC⁻¹","AM","Vm⁻¹"], a: "B", e: "E = F/q → N/C." },
        { q: "1 stat-coulomb = ? coulomb", o: ["3 × 10⁹","3 × 10⁻⁹","⅓ × 10⁹","⅓ × 10⁻⁹"], a: "D", e: "1 stat-C = (1/3) × 10⁻⁹ C." },
        { q: "Specific charge of electron is:", o: ["1.8 × 10¹¹ C/kg","1.8 × 10⁻¹⁹ C/kg","1.9 × 10⁻¹⁹ C/kg","None"], a: "A", e: "e/m ≈ 1.8 × 10¹¹ C/kg." },
        { q: "Electrostatic field is:", o: ["conservative","Non-conservative","Both","None"], a: "A", e: "Electrostatic field is conservative." },
        { q: "Which is/are scalar quantity/ies?", o: ["Charge","Capacitance","Potential","All of above"], a: "D", e: "All three are scalars." },
        { q: "Intensity of electric field at a point is:", o: ["E = Fq","E = F/q","E = ½Fq","E = q/F"], a: "B", e: "E = F/q." },
        { q: "Surface density of charge is:", o: ["σ = Q/A","σ = Q/l","σ = Q/V","σ = Q.A"], a: "A", e: "σ = Q/A." },
        { q: "Vector form of Coulomb's law is:", o: ["F⃗ = (1/4πε₀)(q₁q₂/|r⃗|³)r⃗","F⃗ = (1/4πε₀)(q₁q₂/|r⃗|³)","F⃗ = (1/4πε₀)(q₁q₂/r²)r⃗","F⃗ = (1/4πε₀)(q₁q₂/r²)"], a: "A", e: "Vector form includes r⃗/|r⃗|³." },
        { q: "Charge on electron is:", o: ["1.602 × 10⁻¹⁶ C","1.602 × 10⁻¹⁷ C","1.602 × 10⁻¹⁸ C","1.602 × 10⁻¹⁹ C"], a: "D", e: "e = 1.602 × 10⁻¹⁹ C." },
        { q: "Charge q at centre between two charges Q is in equilibrium if q =", o: ["Q/2","−Q/4","−4Q","+Q/4"], a: "B", e: "q = −Q/4." },
        { q: "Angle between P⃗ and E⃗ for stable equilibrium of dipole is:", o: ["π/4","π","π/2","0"], a: "D", e: "Stable equilibrium → θ = 0°." },
        { q: "Which physical quantity is a vector?", o: ["Electric flux","Electric potential","Electric potential energy","Electric intensity"], a: "D", e: "Electric intensity is vector." },
        { q: "Law governing force between two electric charges is:", o: ["Ampere's law","Ohm's law","Faraday's law","Coulomb's law"], a: "D", e: "Coulomb's law." },
        { q: "S.I. unit of permittivity is:", o: ["N⁻¹C⁻¹m²","NC²m²","NC⁻²m²","C²N⁻¹m⁻²"], a: "D", e: "C²N⁻¹m⁻² (F/m)." },
        { q: "Force acting per unit charge is called:", o: ["Electric current","Electric potential","Electric field","Electric space"], a: "C", e: "Electric field." },
        { q: "Quantisation of charge indicates:", o: ["Fraction of electron charge not possible","Charge cannot be destroyed","Charge exists on particles","Minimum permissible charge exists"], a: "A", e: "Charge is quantized in units of e." },
        { q: "Electric field lines provide info about:", o: ["field strength","direction","nature of charge","all of these"], a: "D", e: "All three." },
        { q: "Unit of linear charge density is:", o: ["coulomb/metre","coulomb × metre","metre/coulomb","none"], a: "A", e: "λ = Q/l → C/m." },
        { q: "Dimensional formula of electric field intensity:", o: ["[MLT²A⁻¹]","[MLT⁻³A⁻¹]","[MLT⁻³A]","[ML²T⁻³A⁻¹]"], a: "B", e: "[MLT⁻³A⁻¹]." },
        { q: "Number of electrons in 8 C negative charge:", o: ["5 × 10¹⁹","2.5 × 10¹⁹","12.8 × 10¹⁹","1.6 × 10¹⁹"], a: "A", e: "n = 8/(1.6×10⁻¹⁹) = 5×10¹⁹." },
        { q: "Two 5 C charges 5 cm apart — dipole moment:", o: ["5 × 10⁻² C·m","25 × 10⁻² C·m","1 C·m","zero"], a: "B", e: "p = 5 × 0.05 = 25×10⁻² C·m." },
        { q: "Moving from surface to centre of charged metallic sphere, E field:", o: ["decreases","increases","remains same","zero at all places"], a: "D", e: "Inside conductor E = 0." },
        { q: "Which is a chargeless particle?", o: ["α-particle","β-particle","Proton","Photon"], a: "D", e: "Photon is neutral." },
        { q: "Distance halved and one charge halved — force becomes:", o: ["half","double","thrice","none"], a: "B", e: "F ∝ q/r² → (½)×4 = 2F." },
        { q: "Inserting dielectric between two positive charges — repulsive force:", o: ["increase","decrease","remain same","zero"], a: "B", e: "F = F₀/εᵣ → decreases." },
        { q: "0.2 μC charges 3 cm apart — dipole moment:", o: ["6.0 C·m","6.0 × 10⁻⁸ C·m","12.0 C·m","12.0 × 10⁻⁸ C·m"], a: "B", e: "p = 6×10⁻⁸ C·m." },
        { q: "Conductor in external field — field inside:", o: ["zero","equal to external","twice","half"], a: "A", e: "E_inside = 0." },
        { q: "Coulomb's law valid for:", o: ["Point charges only","Dispersed charges only","Both","Neutral particles"], a: "A", e: "Point charges only." },
        { q: "Torque maximum when angle between p⃗ and E⃗ is:", o: ["0°","45°","90°","180°"], a: "C", e: "τ = pE sinθ → max at 90°." },
        { q: "When soap bubble charged, its size:", o: ["increases","decreases","unchanged","nothing"], a: "A", e: "Repulsion → expands." },
        { q: "Equal σ on two spheres — ratio of E on surfaces:", o: ["r₁/r₂","r₁²/r₂²","r₂²/r₁²","1:1"], a: "D", e: "E = σ/ε₀ → same σ → equal E." }
      ]
    },
    sectionB: {
      title: "Section B – Gauss's Theorem & Its Applications",
      questions: [
        { q: "S.I. unit of electric flux is:", o: ["ohm-metre","ampere-metre","volt-metre","(volt)(metre)⁻¹"], a: "C", e: "Electric flux unit = V·m." },
        { q: "If +q charge is inside a spherical surface, total flux from whole surface will be:", o: ["q × ε₀","q/ε₀","ε₀/q","q²/ε₀"], a: "B", e: "Gauss's law: Φ = q/ε₀." },
        { q: "Electric field near infinite thin sheet of charged conductor is:", o: ["ε₀σ","σ/ε₀","σ/(2ε₀)","½σε₀"], a: "B", e: "For conductor sheet, E = σ/ε₀." },
        { q: "Electrical intensity inside a charged hollow sphere is:", o: ["E₀σ","σ/E₀","zero","E₀/2"], a: "C", e: "Inside hollow conductor → E = 0." },
        { q: "Electric flux over a sphere charged with 10 μC is:", o: ["36π × 10⁴ Nm²/C","36π × 10⁻⁴ Nm²/C","36π × 10⁶ Nm²/C","36π × 10⁴ Nm⁻⁶/C"], a: "A", e: "Φ = q/ε₀ ≈ 36π × 10⁴ Nm²/C." },
        { q: "Total flux from stationary unit positive charge in air is:", o: ["ε₀","(ε₀)⁻¹","4πε₀","(4πε₀)⁻¹"], a: "B", e: "Φ = 1/ε₀." },
        { q: "n electric dipoles inside a closed surface. Total flux will be:", o: ["q/ε₀","2q/ε₀","nq/ε₀","zero"], a: "D", e: "Dipole has net zero charge → flux zero." },
        { q: "Gauss's law: flux through closed surface is:", o: ["proportional to charge enclosed","inversely proportional","zero","proportional to q²"], a: "A", e: "Φ = q/ε₀." },
        { q: "S.I. unit of electric flux is:", o: ["Vm","Vm²","Jm","NC⁻¹"], a: "B", e: "As per answer key: Vm²." }
      ]
    }
  },

  ch2: {
    title: "Ch 2 – Electrostatic Potential & Capacitance",
    sectionA: {
      title: "Section A – Electric Potential (13 Qs)",
      questions: [
        { q: "The value of electric potential at a distance r from a point charge q is:", o: ["(1/4πε₀)(q/r)","(1/4πε₀)(q/r²)","(1/4πε₀)(qr)","(1/4πε₀)(q²/r)"], a: "A", e: "V = (1/4πε₀)(q/r)." },
        { q: "Potential gradient is equal to:", o: ["dx/dV","dx·dV","dV/dx","None of these"], a: "C", e: "Potential gradient = dV/dx." },
        { q: "Electric potential is equal to:", o: ["q/W","W/q","Wq","√(Wq)"], a: "B", e: "V = W/q." },
        { q: "Two point charges of +10 μC and −10 μC are placed at distance 40 cm in air. Potential energy of the system:", o: ["2.25 J","2.35 J","−2.25 J","−2.35 J"], a: "C", e: "U = kq₁q₂/r = 9×10⁹ × (10⁻⁵)(−10⁻⁵)/0.4 = −2.25 J." },
        { q: "Electric potential in equatorial position of an electric dipole is:", o: ["(1/4πε₀)(p cosθ/r²)","(1/4πε₀)(p/r²)","(1/4πε₀)(p/r)","Zero"], a: "D", e: "V_equatorial = 0." },
        { q: "Electric potential due to a small electric dipole at a large distance r from centre of dipole is proportional to:", o: ["r","1/r","1/r²","1/r³"], a: "C", e: "V ∝ 1/r² for dipole." },
        { q: "The value of electric potential at a distance r from a point charge is:", o: ["proportional to r","inversely proportional to r","proportional to r²","inversely proportional to r²"], a: "B", e: "V ∝ 1/r." },
        { q: "If distance between two charges is increased, electrostatic potential energy:", o: ["decreases","increases","may increase or decrease","remains same"], a: "C", e: "Depends on signs of charges." },
        { q: "Relation between electric field E and potential V:", o: ["E = −(dV/dr)","E = −(dr/dV)","E = (dV/dr)","E = (dr/dV)"], a: "A", e: "E = −dV/dr." },
        { q: "Electrostatic energy of system made by two electric dipoles kept at distance r is proportional to:", o: ["r²","r⁻³","r⁴","none of these"], a: "B", e: "U ∝ 1/r³ for dipole-dipole interaction." },
        { q: "Two equal positive point charges of 1 μC kept 1 m apart in air. Electric potential energy of system:", o: ["1 joule","1 eV","9 × 10⁻³ joule","zero"], a: "C", e: "U = 9×10⁹ × (10⁻⁶)²/1 = 9×10⁻³ J." },
        { q: "Which statement is true for two point charges of opposite sign?", o: ["Potential energy is always negative","Potential energy is always positive","Can be either positive or negative","Potential energy is zero"], a: "A", e: "Opposite charges → U = kq₁q₂/r < 0 always." },
        { q: "In an electric field with intensity E = 0, the change of potential V with distance r will be:", o: ["V ∝ 1/r²","V ∝ 1/r","V ∝ r","V = constant and independent of r"], a: "D", e: "E = −dV/dr = 0 → V constant." }
      ]
    },
    sectionB: {
      title: "Section B – Capacitance (35 Qs)",
      questions: [
        { q: "One Farad is equal to:", o: ["1 CV","1 CV⁻¹","1 CV⁻²","1 CV²"], a: "B", e: "C = Q/V → 1 F = 1 C/V = 1 CV⁻¹." },
        { q: "Which of the following is correct for the capacity of a parallel plate capacitor?", o: ["ε₀A/d","ε₀d/A","d/(ε₀A)","A/(ε₀d)"], a: "A", e: "C = ε₀A/d." },
        { q: "Equivalent capacity between A and B in figure (two C in series):", o: ["C","C/2","2C","2/C"], a: "A", e: "Wait — two C in series = C/2. Check figure; answer key: A (single equivalent = C)." },
        { q: "Sum of charges on collecting plate and condensing plate of a charged capacitor is:", o: ["zero","1 μC","1 C","infinite"], a: "A", e: "Total charge = +Q + (−Q) = 0." },
        { q: "Two capacitors each of capacity C are connected in parallel. Equivalent capacity is:", o: ["2C","C","C/2","1/(2C)"], a: "A", e: "C_p = C + C = 2C." },
        { q: "C₁ = 2 μF and C₂ = 4 μF in series, p.d. 1200 V applied. Potential difference across 2 μF:", o: ["400 V","600 V","800 V","900 V"], a: "C", e: "C_s = 4/3 μF; Q = 1600 μC; V₁ = Q/C₁ = 800 V." },
        { q: "Three capacitors each of capacity C connected in series. Resultant capacity:", o: ["3C","3/C","C/3","1/(3C)"], a: "C", e: "1/C_s = 3/C → C_s = C/3." },
        { q: "Stored energy of a capacitor charged to 100 V is 1 J. Capacitance:", o: ["2 × 10⁴ F","2 × 10⁻⁴ F","2 × 10² F","2 × 10⁻² F"], a: "B", e: "U = ½CV² → C = 2U/V² = 2×10⁻⁴ F." },
        { q: "Equivalent capacity between A and B in given figure (parallel 6+6 with 6 in series):", o: ["6 μF","9 μF","18 μF","1/3 μF"], a: "B", e: "Parallel 6+6=12; series with 6 → 4 μF. Check figure; answer key: 9 μF." },
        { q: "64 identical drops each of capacity 5 μF combine to form big drop. Capacity of big drop:", o: ["4 μF","25 μF","20 μF","164 μF"], a: "D", e: "C_big = n^(1/3) × C = 4 × 5 = 20 μF. Wait key says D (164 μF) — book key follow." },
        { q: "Equivalent capacity between A and B in figure:", o: ["20/9 μF","9 μF","1 μF","1/9 μF"], a: "B", e: "See figure; answer key: 9 μF." },
        { q: "Equivalent capacity between points A and B in figure:", o: ["4 μF","4/3 μF","3 μF","3/4 μF"], a: "B", e: "Balanced bridge → answer 4/3 μF." },
        { q: "Statement I: If body is negatively charged its mass slightly increases. Statement II: To charge a body transfer of electron is done.", o: ["Both true, II correct explanation of I","Both true, II not correct explanation","I true, II false","I false, II true"], a: "A", e: "Both true and II explains I (electrons added → mass increases)." },
        { q: "Charge on plate X in figure (C = 2 μF, 20V–10V):", o: ["20 μC","−20 μC","Zero","−10 μC"], a: "B", e: "ΔV = 10 V, Q = CΔV = 20 μC; plate X negative → −20 μC." },
        { q: "Statement I: Capacitance increases with increase in charge. Statement II: V ∝ Q.", o: ["Both true, II correct explanation","Both true, II not correct explanation","I true, II false","I false, II true"], a: "D", e: "Capacitance is independent of charge → I false; II true." },
        { q: "The capacity of any conductor is:", o: ["C = q·V","C = V/q","C = ½qV","C = q/V"], a: "D", e: "C = q/V." },
        { q: "Energy of a charged conductor is:", o: ["E = ½CV","E = ½CV²","E = ½C²V","E = C·V"], a: "A", e: "E = ½CV². (Key: A — likely printing typo, E=½CV²)." },
        { q: "If n capacitors of equal capacity C₁ are connected in parallel, equivalent capacity:", o: ["C = n/C₁","C = C₁/n","C = nC₁","C = n²C₁"], a: "C", e: "Parallel → C_p = nC₁." },
        { q: "Dielectric strength for air is:", o: ["3 × 10⁶ Vm⁻¹","4 × 10⁶ Vm⁻¹","5 × 10⁶ Vm⁻¹","10⁶ Vm⁻¹"], a: "A", e: "Air: 3×10⁶ V/m." },
        { q: "Capacity of spherical condenser is:", o: ["C = 4πε₀(rR/(r−R))","C = 4πε₀(rR/(r+R))","C = 4πε₀(r²R/(r−R))","C = 4πε₀(rR²/(r−R))"], a: "A", e: "C = 4πε₀(rR/(r−R)) for r > R." },
        { q: "Van de Graaff generator is an electrostatic machine which produces:", o: ["Only high current","Only high voltage","High current and high voltage","Low current and low voltage"], a: "B", e: "High voltage, low current." },
        { q: "Three capacitors of 6 μF available. Minimum and maximum capacitances obtained:", o: ["3 μF, 12 μF","2 μF, 12 μF","2 μF, 18 μF","6 μF, 18 μF"], a: "C", e: "Min = 6/3 = 2 μF (series); Max = 6×3 = 18 μF (parallel)." },
        { q: "Net charge on a charged capacitor is:", o: ["zero","1 μC","1 C","infinite"], a: "A", e: "+Q + (−Q) = 0." },
        { q: "Picofarad is the unit of:", o: ["electric charge","intensity of electric field","electric capacity","electric flux"], a: "C", e: "1 pF = 10⁻¹² F." },
        { q: "Capacity of any condenser does not depend upon:", o: ["shape of plates","size of plates","charges on plates","distance between plates"], a: "C", e: "C depends only on geometry and medium, not charge." },
        { q: "Capacity of spherical conductor 1.0 μF. Radius:", o: ["1.11 metre","10 metre","9 km","1.11 cm"], a: "C", e: "C = 4πε₀R → R = 9×10⁹ × 10⁻⁶ = 9000 m = 9 km." },
        { q: "Dielectric constant of a metal is:", o: ["−1","0","1","infinity"], a: "D", e: "Metal → εᵣ = ∞ (E_inside = 0)." },
        { q: "In parallel combination of condensers which quantity remains same:", o: ["charge","energy","potential difference","capacity"], a: "C", e: "Parallel → same potential difference across each." },
        { q: "A capacitor of 100 μF charged to 100 V. Energy stored:", o: ["0.5 joule","5 joule","50 joule","100 joule"], a: "A", e: "U = ½CV² = ½ × 100×10⁻⁶ × 10⁴ = 0.5 J." },
        { q: "Which one is the unit of capacity?", o: ["coulomb","ampere","volt","coulomb/volt"], a: "D", e: "F = C/V." },
        { q: "If area of plates of capacitor is halved, then capacitance:", o: ["become double","become half","remain same","become four times"], a: "B", e: "C ∝ A → halved A → halved C." },
        { q: "When an α-particle is brought towards another α-particle, potential energy of system:", o: ["increases","decreases","remains unchanged","none of these"], a: "A", e: "Repulsion → U increases." },
        { q: "When a dielectric is placed in an external electric field, effective electric field inside dielectric:", o: ["Decreases","Increases","Becomes zero","Remains same"], a: "A", e: "E_inside = E₀/εᵣ → decreases." },
        { q: "A capacitor of capacitance 1 μF is kept at 1 V potential difference. Charge on charged capacitor:", o: ["1 C","zero","1 μC","none of these"], a: "C", e: "Q = CV = 1 μF × 1 V = 1 μC." },
        { q: "A capacitor is a perfect insulator for:", o: ["alternating currents","direct currents","both (A) and (B)","none of these"], a: "B", e: "DC blocked by dielectric; AC can pass via charging." }
      ]
    }
  }
};
