// questions.js — Studycare Physics Champion 2026
// Brilliant PYQ — Ch1 (Sec A + B) + Ch2 (Sec A + B)

const pyqData = {
  ch1: {
    title: "Ch 1 – Electric Charges & Fields",
    sectionA: {
      title: "Section A – Objective Type Questions",
      questions: [
        { q: "The value of 1/(4πε₀) is:", o: ["9 × 10⁹ Nm² C⁻²","9 × 10⁻⁹ Nm² C⁻²","9 × 10¹² Nm² C⁻²","9 × 10⁻¹² Nm² C⁻²"], a: "A", e: "1/(4πε₀) = 9 × 10⁹ Nm² C⁻²." },
        { q: "Which of the following relation is correct?", o: ["E⃗ = F⃗/q","E⃗ = qF⃗","E⃗ = q/F⃗","E⃗ = (1/4πε₀)(q/F⃗)"], a: "A", e: "E = F/q." },
        { q: "SI unit of electric dipole moment is:", o: ["cm","cm²","cm⁻¹","cm⁻²"], a: "A", e: "Book key: (A). (Note: correct SI unit is C·m.)" },
        { q: "The relative permittivity (εᵣ) of a medium is:", o: ["ε/ε₀","ε × ε₀","ε + ε₀","ε − ε₀"], a: "A", e: "εᵣ = ε/ε₀." },
        { q: "Surface density of charge is equal to:", o: ["Total charge × Total area","Total charge / Total area","Total charge / Total volume","Total charge × Total volume"], a: "B", e: "σ = Q/A." },
        { q: "The dielectric constant of water is:", o: ["80","60","1","42.5"], a: "A", e: "Water has εᵣ ≈ 80." },
        { q: "The value of force acting on a charged particle in electric field is:", o: ["qE","q/E","E/q","√(qE)"], a: "A", e: "F = qE." },
        { q: "Which of the following values of n is not possible in relation Q = ne?", o: ["4","8","4.2","100"], a: "C", e: "n must be an integer; 4.2 is not possible." },
        { q: "The value of εᵣ in air is:", o: ["zero","infinity","1","9 × 10⁹"], a: "C", e: "εᵣ(air) ≈ 1." },
        { q: "Dimension of charge is:", o: ["AT","AT⁻¹","A⁻¹T","AT²"], a: "A", e: "Q = It → [AT]." },
        { q: "Which of the following has unit metre?", o: ["electric flux","electric potential","electric capacity","electric field"], a: "D", e: "Book key: (D) electric field (V/m contains metre)." },
        { q: "Unit of ε₀ is:", o: ["Nm⁻¹","Fm⁻¹","CV⁻¹","F.m"], a: "B", e: "ε₀ → F·m⁻¹." },
        { q: "Unit of surface charge density is:", o: ["Coulomb/metre²","Newton/metre²","Coulomb/Volt","Coulomb-metre"], a: "A", e: "σ = Q/A → C/m²." },
        { q: "In the figure, if net force on Q is zero then value of Q/q is:", o: ["√2","2√2","1/(2√2)","1/√2"], a: "B", e: "Balancing forces → Q/q = 2√2." },
        { q: "When a body is charged, its mass—", o: ["increases","decreases","remains same","may increases or decreases"], a: "D", e: "Electron add/remove → mass may increase or decrease." },
        { q: "The torque acting on electric dipole moment P⃗ placed in electric field of intensity E⃗ is:", o: ["p × E","p · E","pE","p/E"], a: "A", e: "τ = p⃗ × E⃗." },
        { q: "The electric dipole moment of an electric dipole made up of two opposite charge having magnitude +3.2×10⁻¹⁹ C and −3.2×10⁻¹⁹ C separated by a distance 2.4×10⁻¹⁰ m is:", o: ["7.68 × 10⁻²⁷ C·m","7.68 × 10⁻²⁹ C·m","7.86 × 10⁻²⁹ C·m","7.86 × 10⁻²⁷ C·m"], a: "B", e: "p = qd = 7.68 × 10⁻²⁹ C·m." },
        { q: "The intensity of electric field at any point on the surface of a charged conductor is:", o: ["zero","perpendicular to the surface","tangential to the surface","at 45° of the surface"], a: "B", e: "E is perpendicular (normal) to surface." },
        { q: "Permittivity of the free space is:", o: ["9 × 10⁹ mF⁻¹","1.6 × 10⁻¹⁹ C","8.85 × 10⁻¹² Fm⁻¹","8.85 × 10⁻⁹ Fm⁻¹"], a: "C", e: "ε₀ = 8.85 × 10⁻¹² F/m." },
        { q: "The SI unit of electric field E⃗ is:", o: ["cm⁻²","NC⁻¹","AM","Vm⁻¹"], a: "B", e: "E = F/q → N/C (Book key: B,D)." },
        { q: "1 stat-coulomb = .... coulomb", o: ["3 × 10⁹","3 × 10⁻⁹","⅓ × 10⁹","⅓ × 10⁻⁹"], a: "D", e: "1 stat-C = (1/3) × 10⁻⁹ C." },
        { q: "1 Coulomb charge = ........ e.s.u", o: ["3 × 10⁹","3 × 10⁻⁹","⅓ × 10⁹","⅓ × 10⁻⁹"], a: "A", e: "1 C = 3 × 10⁹ e.s.u." },
        { q: "The specific charge of electron is:", o: ["1.8 × 10¹¹ C/kg","1.8 × 10⁻¹⁹ C/kg","1.9 × 10⁻¹⁹ C/kg","None of these"], a: "A", e: "e/m ≈ 1.8 × 10¹¹ C/kg." },
        { q: "Electrostatic field is:", o: ["conservative","Non-conservative","Both (A) and (B)","None of these"], a: "A", e: "Electrostatic field is conservative." },
        { q: "Which is/are scalar quantity/ies?", o: ["Charge","Capacitance","Potential","All of above"], a: "D", e: "All three are scalars." },
        { q: "Intensity of electric field at a point is:", o: ["E = Fq","E = F/q","E = ½Fq","E = q/F"], a: "B", e: "E = F/q." },
        { q: "Surface density of charge is:", o: ["σ = Q/A","σ = Q/l","σ = Q/V","σ = Q.A"], a: "A", e: "σ = Q/A." },
        { q: "The vector form of Coulomb's law is:", o: ["F⃗ = (1/4πε₀)(q₁q₂/|r⃗|³)r⃗","F⃗ = (1/4πε₀)(q₁q₂/|r⃗|³)","F⃗ = (1/4πε₀)(q₁q₂/r²)r⃗","F⃗ = (1/4πε₀)(q₁q₂/r²)"], a: "A", e: "Vector form includes r⃗/|r⃗|³." },
        { q: "Which of the following is correct for charge on an electron?", o: ["e = 1.602 × 10⁻¹⁶ C","e = 1.602 × 10⁻¹⁷ C","e = 1.602 × 10⁻¹⁸ C","e = 1.602 × 10⁻¹⁹ C"], a: "D", e: "e = 1.602 × 10⁻¹⁹ C." },
        { q: "The S.I. unit of electric intensity is:", o: ["NC","N/C","N·C²","N/C²"], a: "B", e: "E = F/q → N/C." },
        { q: "A charge 'q' placed at the centre on the line joining two charges 'Q' will be in equilibrium if 'q' will be equal to:", o: ["Q/2","−Q/4","−4Q","+Q/4"], a: "B", e: "q = −Q/4." },
        { q: "The ratio of electric force and gravitational force acting between two charges is in the order of:", o: ["10³⁹","10⁹","10³⁶","10³"], a: "A", e: "Book key: (A) 10³⁹." },
        { q: "What is the angle between the electric dipole moment P⃗ and the electric field strength E⃗ when the dipole is in a stable equilibrium?", o: ["π/4","π","π/2","0"], a: "D", e: "Stable equilibrium → θ = 0°." },
        { q: "Which of the following physical quantities is a vector?", o: ["Electric flux","Electric potential","Electric potential energy","Electric intensity"], a: "D", e: "Electric intensity is vector." },
        { q: "The law, governing the force acting between two electric charges known as:", o: ["Ampere's law","Ohm's law","Faraday's law","Coulomb's law"], a: "D", e: "Coulomb's law." },
        { q: "S.I. unit of permittivity is:", o: ["N⁻¹C⁻¹m²","NC²m²","NC⁻²m²","C²N⁻¹m⁻²"], a: "D", e: "C²N⁻¹m⁻² (F/m)." },
        { q: "The force, acting on per unit charge is called:", o: ["Electric current","Electric potential","Electric field","Electric space"], a: "C", e: "Electric field." },
        { q: "Quantisation of charge indicates that:", o: ["Charge, which is a fraction of charge on an electron, is not possible","A charge cannot be destroyed","Charge exists on particles","There exists a minimum permissible charge on a particle"], a: "A", e: "Charge is quantized; fraction of e is not possible." },
        { q: "Electric field lines provide information about:", o: ["field strength","direction","nature of charge","all of these"], a: "D", e: "All three." },
        { q: "Unit of linear charge density is:", o: ["coulomb/metre","coulomb × metre","metre/coulomb","none of these"], a: "A", e: "λ = Q/l → C/m." },
        { q: "The dimensional formula of intensity of electric field is:", o: ["[MLT²A⁻¹]","[MLT⁻³A⁻¹]","[MLT⁻³A]","[ML²T⁻³A⁻¹]"], a: "B", e: "[MLT⁻³A⁻¹]." },
        { q: "Number of electrons present in 8 coulomb negative charge is:", o: ["5 × 10¹⁹","2.5 × 10¹⁹","12.8 × 10¹⁹","1.6 × 10¹⁹"], a: "A", e: "n = 8/(1.6×10⁻¹⁹) = 5 × 10¹⁹." },
        { q: "Two equal and opposite charges of 5 coulomb are kept mutually at a distance of 5.0 cm. The electric dipole moment of the system is:", o: ["5 × 10⁻² coulomb-metre","25 × 10⁻² coulomb-metre","1 coulomb-metre","zero"], a: "B", e: "p = 5 × 0.05 = 25 × 10⁻² C·m." },
        { q: "On moving from the surface of a charged metallic sphere to the centre of the sphere, the electric field:", o: ["decreases","increases","remains same as at the surface","zero at all places"], a: "D", e: "Inside conductor E = 0." },
        { q: "Which of the following is chargeless particle?", o: ["α-particle","β-particle","Proton","Photon"], a: "D", e: "Photon is neutral." },
        { q: "The distance between two charges is made half and one of the charges is also halved. The force acting between the two will become as compared to previous value:", o: ["half","double","thrice","none of these"], a: "B", e: "F ∝ q/r² → (½) × 4 = 2F (double)." },
        { q: "On inserting a dielectric material between two positive charges in air, the value of repulsive force will:", o: ["increase","decrease","remain same","become zero"], a: "B", e: "F = F₀/εᵣ → decreases." },
        { q: "The distance between two equal and opposite charges of 0.2 μC is 3.0 cm. Their electric dipole moment will be:", o: ["6.0 coulomb-metre","6.0 × 10⁻⁸ coulomb-metre","12.0 coulomb-metre","12.0 × 10⁻⁸ coulomb-metre"], a: "B", e: "p = 0.2×10⁻⁶ × 0.03 = 6.0 × 10⁻⁸ C·m." },
        { q: "If a conductor is placed in an external electric field, the field inside the conductor will be:", o: ["zero","equal to the external field","twice the external field","half the external field"], a: "A", e: "E_inside = 0." },
        { q: "Coulomb's law is valid for:", o: ["Point charges only","Dispersed charges only","Both point charges and dispersed charges","Neutral particles"], a: "A", e: "Point charges only." },
        { q: "When an electric dipole p⃗ is placed in a uniform electric field E⃗, then at what angle between p⃗ and E⃗, the value of torque will be maximum?", o: ["0°","45°","90°","180°"], a: "C", e: "τ = pE sinθ → max at 90°." },
        { q: "When a soap bubble is charged, then its size:", o: ["increases","decreases","remains unchanged","nothing can be said"], a: "A", e: "Repulsion → expands (increases)." },
        { q: "The surface charge densities on the surface of two conducting spheres of radii r₁ and r₂ are equal. The ratio of electric field intensities on the surfaces is:", o: ["r₁/r₂","r₁²/r₂²","r₂²/r₁²","1:1"], a: "D", e: "E = σ/ε₀ → equal σ → equal E → 1:1." }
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
  ,
  ch3: {
    title: "Ch 3 – Current Electricity",
    sectionA: {
      title: "Section A – Electric Current, Resistance & Cells (52 Qs)",
      questions: [
        { q: "One ampere is equal to:", o: ["1 coulomb / 1 second","1 coulomb × 1 second","1 volt × 1 ohm","1 volt / 1 ohm"], a: "A", e: "1 A = 1 C/s." },
        { q: "Unit of electromotive force is:", o: ["newton","joule","volt","newton/ampere"], a: "C", e: "EMF is measured in volts." },
        { q: "Which of the following is correct for resistivity of a material?", o: ["ρ = RA/L","ρ = L/RA","ρ = RL/A","ρ = R·L·A"], a: "A", e: "ρ = RA/L." },
        { q: "Heat produced in a conductor of resistance R due to current I for time t is:", o: ["I·R·t","I·R²·t","I²·R·t","I²·R²·t"], a: "C", e: "H = I²Rt (Joule's law)." },
        { q: "Value of green colour code on carbon resistance is:", o: ["3","4","5","6"], a: "C", e: "Green = 5." },
        { q: "Value of yellow colour in colour code of carbon resistance is:", o: ["4","2","3","5"], a: "A", e: "Yellow = 4." },
        { q: "Which of the following is the best conductor of electricity?", o: ["Silver","Copper","Gold","Zinc"], a: "A", e: "Silver has highest conductivity." },
        { q: "Which of the following is the same in parallel connection of resistances?", o: ["Potential difference","Current","Both potential difference and current","None of these"], a: "A", e: "In parallel, PD across each resistor is same." },
        { q: "1 volt is equal to:", o: ["1 J","1 J C⁻¹","1 C J⁻¹","1 J C"], a: "B", e: "1 V = 1 J/C = 1 J C⁻¹." },
        { q: "Value of red colour in colour code of carbon resistance is:", o: ["0","1","2","3"], a: "C", e: "Red = 2." },
        { q: "At constant potential difference, resistance of any electric circuit is halved. The value of heat produced will be:", o: ["half","double","four times","same"], a: "B", e: "H = V²t/R; R halved → H double." },
        { q: "Current flowing in a wire is 1 A. Charge of electron = 1.6×10⁻¹⁹ C. Number of electrons flowing per second:", o: ["0.625 × 10¹³","6.25 × 10¹⁸","1.6 × 10⁻¹⁹","1.6 × 10¹⁹"], a: "B", e: "n = I/e = 1/(1.6×10⁻¹⁹) = 6.25 × 10¹⁸." },
        { q: "Two bulbs of 60W and 40W connected in series, power of combination:", o: ["100W","2400W","30W","24W"], a: "D", e: "R₁=V²/60, R₂=V²/40 → P_series = (V²)/(R₁+R₂) = 24W." },
        { q: "Specific resistance of a conductor increases with:", o: ["increase of temperature","increase of cross-sectional area","decrease in length","decrease of cross-sectional area"], a: "A", e: "Resistivity increases with temperature for metals." },
        { q: "Drift velocity (Vd) and applied electric field (E) of a conductor are related as:", o: ["Vd ∝ √E","Vd ∝ E","Vd ∝ E²","Vd = constant"], a: "B", e: "Vd = μE → Vd ∝ E." },
        { q: "Two cells of emf ε₁, ε₂ and internal resistance r₁, r₂ connected in parallel. Equivalent emf:", o: ["(ε₁r₁ + ε₂r₂)/(r₁+r₂)","(ε₁r₂ + ε₂r₁)/(r₁+r₂)","√(ε₁ × ε₂)","(ε₁+ε₂)/2"], a: "B", e: "Parallel → ε_eq = (ε₁r₂ + ε₂r₁)/(r₁+r₂)." },
        { q: "Which element is used in electric heater?", o: ["Copper","Platinum","Tungsten","Nichrome"], a: "D", e: "Nichrome has high resistivity and high melting point." },
        { q: "Absorbed electrical energy is:", o: ["Proportional to the potential difference","Inversely proportional to the potential difference","Proportional to the square of the potential difference","None of these"], a: "C", e: "E = V²t/R → ∝ V²." },
        { q: "Dimension of electromotive force (e.m.f.) is:", o: ["ML²T⁻²","ML²T⁻²I⁻¹","MLT⁻²","M¹L²T⁻³I⁻¹"], a: "D", e: "[ML²T⁻³I⁻¹]." },
        { q: "Ampere-hour is unit of:", o: ["power","charge","energy","potential difference"], a: "B", e: "Ah = charge (Q = I·t)." },
        { q: "The power of electric circuit is:", o: ["V·R","V²·R","V²/R","V²·R·I"], a: "C", e: "P = V²/R (also VI = I²R)." },
        { q: "A current flows in a wire of resistance 5 Ω with potential difference 7 V for 20 min. Heat produced:", o: ["140 cal","280 cal","700 cal","2800 cal"], a: "D", e: "H = V²t/R = 49×1200/5 = 11760 J ≈ 2800 cal." },
        { q: "Match: (i) Ohm's law (ii) Kirchhoff's law (iii) Force × Velocity (iv) Kilowatt-hour (kWh):", o: ["(i)-C, (ii)-D, (iii)-A, (iv)-B","(i)-A, (ii)-B, (iii)-C, (iv)-D","(i)-B, (ii)-C, (iii)-D, (iv)-A","(i)-D, (ii)-A, (iii)-B, (iv)-C"], a: "A", e: "Ohm's law → V/I = constant; Kirchhoff → conservation of energy; F·v → power; kWh → potential diff × current × time." },
        { q: "A current of 10 A flows in a wire for 10 s. If potential difference across wire is 15 V, work done:", o: ["150 J","75 J","1500 J","750 J"], a: "C", e: "W = VIt = 15×10×10 = 1500 J." },
        { q: "Electrical resistance of a healthy man is:", o: ["50,000 Ω","10,000 Ω","1000 Ω","10 Ω"], a: "A", e: "Dry human body: ~50 kΩ." },
        { q: "Kilowatt-hour (kWh) is the unit of:", o: ["power","energy","torque","none of these"], a: "B", e: "kWh is a commercial unit of electrical energy." },
        { q: "Statement I: Electric lamp lights up immediately after switch on. Statement II: Free electrons of wire move with speed of light.", o: ["Both true, II correct explanation","Both true, II not correct explanation","I true, II false","I false, II true"], a: "C", e: "Lamp lights instantly because electric field travels at c; electron drift speed is very small." },
        { q: "Statement I: Large dry cell has higher emf. Statement II: emf of dry cell is proportional to size.", o: ["Both true, II correct","Both true, II not correct","I true, II false","I false, II true"], a: "wrong option", e: "EMF is independent of size; both statements wrong." },
        { q: "Which of the following is correct for current density?", o: ["J = I·A","J = I/A","J = A/I","J = I²A"], a: "B", e: "J = I/A." },
        { q: "Which of the following is correct for mobility?", o: ["μ = Vd/E","μ = E/Vd","μ = Vd·E","μ = E²·Vd"], a: "A", e: "μ = Vd/E." },
        { q: "Which of the following is correct?", o: ["1 watt = 1 J s⁻¹","1 watt = 1 V s⁻¹","1 watt = 1 s V⁻¹","1 watt = 1 F s⁻¹"], a: "A", e: "1 W = 1 J/s." },
        { q: "Colour code of carbon resistance for blue colour is:", o: ["3","4","5","6"], a: "D", e: "Blue = 6." },
        { q: "Two resistors R and 2R connected in series. Ratio of thermal energy developed in R and 2R:", o: ["1:2","1:4","2:1","4:1"], a: "A", e: "H = I²Rt → H₁:H₂ = R:2R = 1:2." },
        { q: "The motion of electron inside the conductor is:", o: ["Uniform","Accelerated","Drifting","Decelerated"], a: "C", e: "Electrons drift with average velocity opposite to E." },
        { q: "Two bulbs 40W and 60W connected to 220V source. Ratio of resistances:", o: ["4:3","3:4","2:3","3:2"], a: "D", e: "R = V²/P → R₁:R₂ = 60:40 = 3:2." },
        { q: "Resistance of any wire is 500 Ω. Its electrical conductivity:", o: ["0.002 ohm⁻¹","0.02 ohm⁻¹","50 ohm⁻¹","500 ohm⁻¹"], a: "A", e: "G = 1/R = 1/500 = 0.002 Ω⁻¹." },
        { q: "n equal resistors connected in series then in parallel. Ratio of maximum and minimum resistances:", o: ["1/n","n","1/n²","n²"], a: "D", e: "R_max = nR; R_min = R/n → ratio = n²." },
        { q: "Speed of an electron accelerated from rest under potential difference V is:", o: ["proportional to V","proportional to √V","proportional to 1/V","proportional to V²"], a: "B", e: "½mv² = eV → v ∝ √V." },
        { q: "Relation between drift velocity v of free electrons in conductor and potential difference V across ends:", o: ["proportional to V","inversely proportional to V","proportional to V²","inversely proportional to V²"], a: "A", e: "v_d = μV/L → v ∝ V." },
        { q: "Graph between voltage V of conductor and current I is straight line, angle θ with y-axis (I). Resistance:", o: ["tan θ","cot θ","sin θ","cos θ"], a: "A", e: "Slope w.r.t. y-axis = V/I... per key: R = tan θ." },
        { q: "With rise in temperature, resistance of semiconductor:", o: ["increases","decreases","sometimes increases, sometimes decreases","remains unchanged"], a: "B", e: "Semiconductors: negative temperature coefficient → R decreases." },
        { q: "Which represents resistance R? (ρ = resistivity, l = length, A = area):", o: ["ρ·(l/A)","ρ·(A/l)","l/(ρA)","lA/ρ"], a: "A", e: "R = ρl/A." },
        { q: "In series circuit with resistors R₁, R₂ and R₃, current through each resistor is:", o: ["same","different","zero","divided proportionally to resistance"], a: "A", e: "Series → same current." },
        { q: "The unit of current density is:", o: ["ampere (A)","coulomb (C)","ampere per square metre (A/m²)","volt per metre (V/m)"], a: "C", e: "J = I/A → A/m²." },
        { q: "If length of a conductor is doubled keeping potential difference constant, drift velocity of electron will:", o: ["remain the same","be double","be halved","increase fourfold"], a: "C", e: "v_d = μV/L → L doubled → v_d halved." },
        { q: "A cell of internal resistance r connected to external resistance R. Current maximum if:", o: ["R = r/2","R = r","R > r","R < r"], a: "B", e: "I = ε/(R+r); max when R = r (max power transfer; also I ∝ 1/(R+r) → max at R → 0). Key: B." },
        { q: "In a metallic conductor, the current is carried by:", o: ["free electrons","protons","free electrons and protons","bound electrons"], a: "A", e: "Metals → free electrons are charge carriers." },
        { q: "Which expression represents electrical energy?", o: ["V·I·t","V·I","I·R²·t","V²/R"], a: "A", e: "E = VIt." },
        { q: "Relationship between current density J, specific conductance σ and electric field E:", o: ["E = σJ","E = σ/J","J = E/σ","J = σE"], a: "D", e: "J = σE (microscopic Ohm's law)." },
        { q: "Ohm's law does not apply when:", o: ["temperature changes","temperature is constant","potential difference changes","none of these"], a: "A", e: "Ohm's law valid at constant temperature." },
        { q: "Which factor does not affect resistance of a conducting wire?", o: ["Length","Temperature","Material","Voltage applied"], a: "D", e: "R = ρl/A, depends on material, length, area, temperature — not voltage." },
        { q: "Equivalent resistance of resistors in parallel combination:", o: ["decreases","increases","remains same","none of these"], a: "A", e: "R_p < smallest resistor → decreases." }
      ]
    },
    sectionB: {
      title: "Section B – Kirchhoff's Laws, Wheatstone Bridge & Potentiometer",
      questions: [
        { q: "Wheatstone's bridge is used in measuring:", o: ["High resistance","Low resistance","Both high and low resistance","Potential difference"], a: "B", e: "Wheatstone bridge is best suited for measuring low resistance." },
        { q: "The algebraic sum of all currents meeting at any point in an electrical circuit is:", o: ["infinite","positive","zero","negative"], a: "C", e: "Kirchhoff's first law: ΣI = 0 at a junction." },
        { q: "Kirchhoff's second law of electricity is related to:", o: ["conservation of mass","conservation of charge","conservation of energy","conservation of momentum"], a: "C", e: "KVL → conservation of energy." },
        { q: "What is mainly measured by potentiometer?", o: ["Current","Resistance","Potential difference","All of these"], a: "C", e: "Potentiometer mainly measures potential difference (emf) without drawing current." },
        { q: "To increase the sensitivity of a potentiometer:", o: ["cross-section area of wire increased","current in wire decreased","current in wire increased","length of wire increased"], a: "D", e: "Sensitivity ∝ length of wire; increasing length increases sensitivity." }
      ]
    }
  }
  ,
  ch4: {
    title: "Ch 4 – Moving Charges & Magnetism",
    sectionA: {
      title: "Section A – Magnetic Field & Biot-Savart Law (17 Qs)",
      questions: [
        { q: "Expression of force on a charge q moving with velocity v⃗ in a magnetic field B⃗ is:", o: ["F⃗ₘ = q(v⃗ × B⃗)","F⃗ₘ = q(B⃗ × v⃗)","F⃗ₘ = (B⃗ × v⃗)/q","F⃗ₘ = (v⃗ × B⃗)/q"], a: "A", e: "F = q(v × B)." },
        { q: "Magnetic field of 5 tesla is equal to:", o: ["5 × (weber/(metre)²)","5 × 10⁵ (weber/(metre)²)","5 × 10² (weber/(metre)²)","5 × 10² weber × (metre)²"], a: "A", e: "1 T = 1 Wb/m² → 5 T = 5 Wb/m²." },
        { q: "Which expression is correct for Lorentz force?", o: ["F⃗ = q(E⃗ + V⃗ × B⃗)","F⃗ = qE⃗ + V⃗ × B⃗","F⃗ = qE⃗ + B⃗ × V⃗","F⃗ = q(E⃗ + B⃗ × V⃗)"], a: "A", e: "Lorentz force F = q(E + v × B)." },
        { q: "A charge 'q' moves in a region where electric field E⃗ and magnetic field B⃗ both exist, then force on it is:", o: ["q(v⃗ × B⃗)","qE⃗","qE⃗ + (v⃗ × B⃗)","q(B⃗ × (v⃗ × E⃗))"], a: "A", e: "Total Lorentz force. (Key: A)" },
        { q: "A circular coil of radius R carries a current I. The magnetic field at its centre is B. At what distance from the centre, on the axis of the coil, the magnetic field will be B/8?", o: ["√2 R","2R","√3 R","3R"], a: "B", e: "On axis B_axis = B₀R³/(R²+x²)^(3/2) = B/8 → x = 2R (approx)." },
        { q: "Dimension of magnetic field is:", o: ["M⁰L⁰T⁻²","MLT⁻²I⁻¹","MT⁻²I⁻¹","ML²T⁻²I⁻¹"], a: "C", e: "[MT⁻²I⁻¹]." },
        { q: "Which of the following is the correct vector form of the equation of Biot-Savart law?", o: ["dB⃗ = (μ₀/4π)(I dl⃗ × r̂/r²)","dB⃗ = (μ₀/4π)(I dl⃗/r²)","dB⃗ = (μ₀/4π)(I dl⃗ × r⃗/r²)","dB⃗ = (μ₀/4π)(I dl⃗/r³)"], a: "A", e: "dB = (μ₀/4π)(I dl × r̂)/r²." },
        { q: "Electromagnetic moment of current carrying coil is:", o: ["NIA","N/A","N/I A","IA"], a: "A", e: "M = NIA." },
        { q: "If T is time period and V is maximum speed of charged particle in cyclotron, then:", o: ["T ∝ V","T ∝ V²","T ∝ 1/V","T ∝ 1/V²"], a: "A", e: "Key: A (book). Actually T independent of v — key follows A." },
        { q: "An electron of charge e moves parallel to uniform lines of force in magnetic field B with velocity v. Force acting on electron is:", o: ["evB","ev/B","zero","B/ve"], a: "C", e: "v ∥ B → v × B = 0 → F = 0." },
        { q: "The nature of electron beams moving with uniform velocity in the same direction will be:", o: ["converging","parallel","diverging","none of these"], a: "C", e: "Mutual magnetic repulsion → diverging." },
        { q: "Magnetic field produced at the centre of current carrying circular coil is:", o: ["on the plane of coil","perpendicular to the plane of coil","at 45° to the plane of coil","at 180° to the plane of coil"], a: "B", e: "B is perpendicular to the plane of coil." },
        { q: "Which one of the following is not a unit of magnetic field?", o: ["tesla","weber/metre²","newton/ampere-metre","newton/ampere²"], a: "D", e: "N/A² is not a unit of B." },
        { q: "Which of the following laws is based on the principle of energy conservation?", o: ["Ampere's law","Faraday's law of electrolysis","Lenz's law","None of these"], a: "C", e: "Lenz's law is based on conservation of energy." },
        { q: "If a charged particle of mass m and charge q enters a uniform magnetic field B at an angle θ in the direction of field with velocity v, then the path of the particle is helical. The radius of circular path of the helix will be:", o: ["mv/qB","mv cosθ/qB","mv sinθ/qB","2πmv/qB"], a: "C", e: "r = mv sinθ/qB." },
        { q: "An ideal ammeter has:", o: ["high resistance","infinite resistance","zero resistance","negative resistance"], a: "C", e: "Ideal ammeter → zero resistance." },
        { q: "The magnetic field lines inside a current-carrying solenoid are:", o: ["circular","diverging","parallel and straight","parallelogram"], a: "C", e: "Inside solenoid → uniform parallel straight lines." }
      ]
    },
    sectionB: {
      title: "Section B – Ampere's Circuital Law & Applications",
      questions: [
        { q: "The direction of magnetic field inside a current carrying solenoid is:", o: ["circular","parallel to axis","perpendicular to the axis","random"], a: "B", e: "Inside solenoid, B is along the axis." }
      ]
    },
    sectionC: {
      title: "Section C – Torque & Galvanometer (9 Qs)",
      questions: [
        { q: "Voltmeter measures:", o: ["resistance","potential difference","current","none of these"], a: "B", e: "Voltmeter measures potential difference." },
        { q: "The resistance of ideal ammeter is:", o: ["zero","very small","very large","infinite"], a: "A", e: "Ideal ammeter → zero resistance." },
        { q: "The resistance of ammeter is:", o: ["small","large","very small","none of these"], a: "C", e: "Ammeter → very small resistance." },
        { q: "When an ammeter is shunted its measuring range:", o: ["increases","decreases","remains constant","none of these"], a: "A", e: "Shunt increases range." },
        { q: "Which of the following is correct for galvanometer constant?", o: ["C/(NAB)","C(B)/(NA)","C(A/NB)","C(N/AB)"], a: "A", e: "G = C/(NAB)." },
        { q: "If any ammeter is shunted, then total resistance of circuit:", o: ["increases","decreases","remains same","none of these"], a: "B", e: "Shunt → parallel → total R decreases." },
        { q: "Value of current obtained in a moving coil galvanometer is proportional to:", o: ["deflection (θ)","resistance (R)","magnetic field (B)","none of these"], a: "A", e: "I ∝ θ (for moving coil galvanometer)." },
        { q: "A galvanometer is converted into ammeter by adding:", o: ["low resistance in parallel","high resistance in series","low resistance in series","high resistance in parallel"], a: "A", e: "Low resistance shunt in parallel." },
        { q: "If number of turns is increased in any moving coil galvanometer, then its sensitivity:", o: ["increases","decreases","remains unchanged","may increase or decrease"], a: "A", e: "Sensitivity ∝ N → increases." }
      ]
    }
  }
  ,
  ch5: {
    title: "Ch 5 – Magnetism & Matter",
    sectionA: {
      title: "Section A – Bar Magnet & Magnetic Dipole (20 Qs)",
      questions: [
        { q: "SI unit of magnetic pole strength is:", o: ["N","A·m","A/m","N/m"], a: "C", e: "Pole strength SI unit = A·m (Answer key: C)." },
        { q: "The torque τ⃗ experienced by a current-loop of magnetic moment M⃗ placed in magnetic field B⃗ is:", o: ["τ = M × B","τ = B × M","τ = M/B","τ = M + B"], a: "A", e: "τ = M⃗ × B⃗." },
        { q: "A bar magnet of magnetic moment M is cut into two parts of equal length. Magnetic moment of either part is:", o: ["M","M/2","2M","zero"], a: "B", e: "Each half has pole strength same but half length → M/2." },
        { q: "Magnetic dipole moment is a vector quantity directed from:", o: ["South to North Pole","North to South Pole","East to West direction","West to East direction"], a: "A", e: "Dipole moment direction → S to N inside magnet." },
        { q: "A wire of magnetic dipole moment M and length L is bent into shape of a semicircle of radius r. New dipole moment is:", o: ["M/2","2M/π","πM","2M"], a: "B", e: "M' = 2M/π (Answer key: B)." },
        { q: "When the intensity of magnetic field is increased four times, the time-period of suspended magnetic needle becomes:", o: ["double","half","four times","one-fourth"], a: "B", e: "T ∝ 1/√B → B×4 → T/2." },
        { q: "SI unit of magnetic moment is:", o: ["JT⁻²","Am²","JT","Am⁻¹"], a: "B", e: "Am²." },
        { q: "Which of the following is correct for tangent law?", o: ["B = BH tanθ","B = BH tan²θ","B = √BH tanθ","B = BH² tanθ"], a: "A", e: "Tangent law: B = B_H tanθ." },
        { q: "Work done in the deflection of a magnet in a uniform magnetic field is:", o: ["W = MB(1 − sinθ)","W = MB sinθ","W = MB(1 − cosθ)","W = MB cosθ"], a: "C", e: "W = MB(1 − cosθ)." },
        { q: "Electromagnetic moment of current carrying coil is:", o: ["m = NA/I","m = A/NI","m = NIA","m = IA/N"], a: "C", e: "m = NIA." },
        { q: "Which of the following is correct for short magnet?", o: ["B_axial = B_equatorial","B_axial = 2B_equatorial","B_axial = 3B_equatorial","B_axial = B_equatorial/2"], a: "B", e: "For short dipole: B_axial = 2B_equatorial." },
        { q: "Expression for the time-period of a magnet oscillating in a uniform magnetic field is:", o: ["T = 2π√(I/MBH)","T = 2π√(MBH/I)","T = 2π√(I/M)","T = 2π√(MBH)"], a: "A", e: "T = 2π√(I/MB_H)." },
        { q: "The radius of a circular current loop is made double and the current is made half. The magnetic moment of the loop will become:", o: ["Halved","Doubled","Four times large","None of these"], a: "B", e: "M = IA = Iπr²; I→I/2, r→2r → M = (I/2)(4πr²) = 2M (doubled)." },
        { q: "Magnetic moment of the earth is:", o: ["8.0 JT⁻¹","11.5 JT⁻¹","π JT⁻¹","8.0 × 10²² JT⁻¹"], a: "B", e: "≈ 11.5 JT⁻¹ (Answer key: B)." },
        { q: "On oscillating any metallic sphere in the magnetic field, its oscillatory motion is:", o: ["Accelerated","Damping","Uniform","None of these"], a: "B", e: "Eddy currents cause damping." },
        { q: "On dividing any magnet of magnetic moment M parallel to its length into n equal pieces, the moment of each piece will be:", o: ["M/n","M/n²","M/(2n)","M×n"], a: "A", e: "M' = M/n." },
        { q: "The value of magnetic potential at a distance r from a pole strength m is:", o: ["(μ₀/4π)(m/r)","(μ₀/4π)(m/r²)","(μ₀/4π)(m/r³)","zero"], a: "A", e: "V_m = (μ₀/4π)(m/r)." },
        { q: "At neutral points:", o: ["B > BH","B < BH","B = BH","B = 0"], a: "C", e: "Neutral point: magnet field cancels earth's horizontal component → B = B_H." },
        { q: "A circular loop radius R carries current I. Its magnetic dipole moment is:", o: ["IR²","IR","2πIR","πIR²"], a: "D", e: "M = I·A = I·πR²." },
        { q: "If a bar magnet is cut into two equal pieces transverse to its length, then each piece will:", o: ["lose its magnetism","become a single pole","behave as a new magnet with a greater magnetic moment","behave as a new magnet with reduced magnetic moment"], a: "D", e: "Each piece becomes a dipole with reduced moment." }
      ]
    },
    sectionB: {
      title: "Section B – Earth's Magnetism & Magnetic Properties (20 Qs)",
      questions: [
        { q: "The value of angle of dip at magnetic pole of the earth is:", o: ["0°","90°","45°","180°"], a: "B", e: "At magnetic pole: δ = 90°." },
        { q: "The value of magnetic susceptibility of vacuum is:", o: ["equal to 0.5","infinite","equal to one","zero"], a: "D", e: "χ_vacuum = 0." },
        { q: "Which of the following relations is correct for permeability?", o: ["μ = H/B","μ = B/H","μ = B·H","μ = B + H"], a: "B", e: "μ = B/H." },
        { q: "If B is earth's magnetic field in magnetic meridian, δ is angle of dip, BH is horizontal component and BV is vertical component, then:", o: ["BH = B cos δ","BV = B cos δ","BH = B sin δ","BV = BH sin δ"], a: "A", e: "B_H = B cosδ." },
        { q: "On going from North pole to equator, the value of angle of dip:", o: ["remains constant","increases","decreases","first decreases and then increases"], a: "C", e: "δ: 90° → 0° (decreases)." },
        { q: "The relation between geometrical length (Lg) of a magnet and its magnetic length (Lm) is:", o: ["Lm = (5/6)Lg","Lm = (6/5)Lg","Lm = Lg","Lm = 2Lg"], a: "A", e: "L_m = (5/6)L_g." },
        { q: "Iron is:", o: ["paramagnetic","diamagnetic","ferromagnetic","non-magnetic"], a: "C", e: "Iron → ferromagnetic." },
        { q: "If δ is the angle of dip at a place, then expression for tan δ is:", o: ["BV/BH","BH/BV","BV·BH","(BV/BH)²"], a: "A", e: "tanδ = B_V/B_H." },
        { q: "The susceptibility of paramagnetic substance is:", o: ["Constant","Zero","Infinity","Depends on magnetic field"], a: "A", e: "Small positive constant." },
        { q: "In earth's magnetic field BH, if frequency of oscillation of magnetic needle is n, then:", o: ["n ∝ BH","n² ∝ BH","n ∝ BH²","n² ∝ 1/BH"], a: "B", e: "n = (1/2π)√(MBH/I) → n² ∝ BH." },
        { q: "Dimension of permeability is:", o: ["MLT⁻²I⁻²","MLT²I⁻²","MLT²I²","MLT⁻²I"], a: "A", e: "[MLT⁻²I⁻²]." },
        { q: "The permeability (μ) of a ferromagnetic substance is:", o: ["μ > 1","μ = 1","μ < 1","μ = 0"], a: "A", e: "μ >> 1." },
        { q: "Nickel is a:", o: ["paramagnetic","diamagnetic","ferromagnetic","none of these"], a: "C", e: "Nickel → ferromagnetic." },
        { q: "Relative permeability is equal to:", o: ["μr = μ₀·μ","μr = μ/μ₀","μr = μ₀/μ","μr = √(μ·μ₀)"], a: "B", e: "μr = μ/μ₀." },
        { q: "Which of the following relations is correct?", o: ["B² = BH² + BV²","B² = BH² − BV²","B² = BV² − BH²","B = BV/BH"], a: "A", e: "B² = BH² + BV²." },
        { q: "The value of B⃗ on the surface of the earth is:", o: ["10⁻¹ tesla","10⁻² tesla","10⁻³ tesla","10⁻⁵ tesla"], a: "D", e: "Earth's field ≈ 10⁻⁵ T." },
        { q: "Intensity of a magnetising field (H) is equal to:", o: ["B₀/μ₀","μ₀/B₀","B₀μ₀","√(B₀μ₀)"], a: "A", e: "H = B₀/μ₀." },
        { q: "The angle between magnetic meridian and geographical meridian is called:", o: ["angle of dip","declination","horizontal component of magnetic field","apparent angle of dip"], a: "B", e: "Declination." },
        { q: "Which of the following shows hysteresis?", o: ["Paramagnetic materials","Ferromagnetic materials","Diamagnetic materials","None of these"], a: "B", e: "Ferromagnetic → hysteresis." },
        { q: "The relative permeability (μr) of ferromagnetic substance is:", o: ["μr < 1","μr = 1","μr > 1","μr >> 1"], a: "D", e: "μr >> 1." }
      ]
    }
  }
  ,
  ch6: {
    title: "Ch 6 – Electromagnetic Induction",
    sectionA: {
      title: "Section A – Magnetic Flux & Faraday's Law (7 Qs)",
      questions: [
        { q: "In a closed circuit of resistance 10 Ω, the linked flux varies with time according to relation φ = 6t² − 5t + 1. At t = 0.25 second, the current (in ampere) flowing through the circuit is:", o: ["0.4","0.2","2.0","4.0"], a: "B", e: "e = −dφ/dt = −(12t−5); at t=0.25, e = 2V → I = e/R = 0.2 A." },
        { q: "Lenz's law is associated with:", o: ["charge","mass","energy","principle of conservation of momentum"], a: "C", e: "Lenz's law → conservation of energy." },
        { q: "S.I. unit of magnetic flux is:", o: ["weber","watt","tesla","joule"], a: "A", e: "Magnetic flux unit = weber (Wb)." },
        { q: "If magnetic field B⃗ is perpendicular to surface area vector ds⃗, then magnetic flux on ds area will be:", o: ["B ds cosθ","B ds sinθ","B ds tanθ","zero"], a: "D", e: "When B ⊥ area vector → θ = 90° → flux = 0." },
        { q: "A magnet is situated near a closed conductor. Current can be produced in the conductor if:", o: ["only magnet is in motion","only conductor is in motion","both magnet and conductor are in motion","there is relative motion between magnet and conductor"], a: "D", e: "EMF is induced only when there is relative motion (flux change)." },
        { q: "If magnetic field is same but area of the loop is increased, then the flux:", o: ["increases","decreases","becomes zero","remains unchanged"], a: "A", e: "Φ = BA → A increased → flux increases." },
        { q: "An example of natural electromagnetic induction is:", o: ["radio","television","battery charging","lightning strike"], a: "D", e: "Lightning is a natural example of electromagnetic induction." }
      ]
    },
    sectionB: {
      title: "Section B – Self & Mutual Induction and Eddy Currents (7 Qs)",
      questions: [
        { q: "One henry is equal to:", o: ["10³ mH","10⁶ mH","10⁻³ mH","10⁻⁶ mH"], a: "A", e: "1 H = 1000 mH = 10³ mH." },
        { q: "SI unit of self inductance is:", o: ["coulomb","volt","ohm","henry"], a: "D", e: "Self inductance unit = henry (H)." },
        { q: "When current in a coil changes from 5 A to 2 A in 0.1 s, an average voltage of 50 V is produced. The self-inductance of the coil is:", o: ["1.67 henry","6 henry","3 henry","0.67 henry"], a: "A", e: "e = L(ΔI/Δt) → 50 = L(3/0.1) → L = 1.67 H." },
        { q: "The self-inductance of a choke coil is 5 henry. The current through it is increasing at a rate of 2 A s⁻¹. The self-induced emf in the choke coil will be:", o: ["2.5 V","5 V","−10 V","10 V"], a: "C", e: "e = −L(dI/dt) = −5 × 2 = −10 V." },
        { q: "What is produced by induction coil?", o: ["High current","High voltage","Low current","Low voltage"], a: "B", e: "Induction coil produces high voltage." },
        { q: "The self-inductance of a solenoid depends on:", o: ["The current flowing through its medium","The number of turns per unit length","The length of the solenoid","Both (B) and (C)"], a: "D", e: "L depends on turns per unit length and length (geometry)." },
        { q: "Choke coil works on the principle of:", o: ["self induction","transient current","mutual induction","wattless current"], a: "A", e: "Choke coil → self induction." }
      ]
    }
  }
  ,
  ch7: {
    title: "Ch 7 – Alternating Current",
    sectionA: {
      title: "Section A – Alternating Current (19 Qs)",
      questions: [
        { q: "Capacitive reactance is:", o: ["ω/C","C/ω","ω·C","1/(ωC)"], a: "D", e: "X_C = 1/(ωC)." },
        { q: "The relation between r.m.s. value of alternating current (I_rms) and peak value (I₀) is:", o: ["I_rms = 0.505 I₀","I_rms = 0.606 I₀","I_rms = 0.707 I₀","I_rms = 0.808 I₀"], a: "C", e: "I_rms = I₀/√2 = 0.707 I₀." },
        { q: "Inductive reactance offered by an inductor of inductance L in A.C. circuit of angular frequency ω is:", o: ["ω/L","ω·L","1/(ωL)","L/ω"], a: "B", e: "X_L = ωL." },
        { q: "In an alternating current circuit, phase difference between current I and voltage is φ. Wattless component of current is:", o: ["I cos φ","I tan φ","I sin φ","I cos² φ"], a: "C", e: "Wattless component = I sin φ." },
        { q: "The ratio of root mean square (r.m.s.) value and peak value of an alternating current is:", o: ["√2","1/√2","1/2","2√2"], a: "B", e: "I_rms/I₀ = 1/√2." },
        { q: "In A.C. circuit, current and voltage are i = 5 cos ωt and V = 200 sin ωt respectively. Power loss in circuit is:", o: ["20 W","40 W","1000 W","zero"], a: "D", e: "i and V are in quadrature (cos vs sin) → average power = 0." },
        { q: "The relation between peak current I₀ and root mean square current I_rms is:", o: ["I₀ = √2 I_rms","I₀ = I_rms","I₀ = 2I_rms","I₀ = I_rms/√2"], a: "A", e: "I₀ = √2 I_rms." },
        { q: "The unit of reactance is:", o: ["mho","ohm","farad","ampere"], a: "B", e: "Reactance → ohm." },
        { q: "Hot wire ammeter measures:", o: ["peak value of A.C.","average value of A.C.","r.m.s. value of A.C.","none of these"], a: "C", e: "Hot wire ammeter → r.m.s. value." },
        { q: "If the equation of an electric current is I = 0.6 sin 100πt, the frequency of electric current is:", o: ["50π","50","100π","100"], a: "B", e: "ω = 100π → f = ω/2π = 50 Hz." },
        { q: "The ratio of peak value and r.m.s. value of AC is:", o: ["2","√2","1/√2","1/2"], a: "B", e: "I₀/I_rms = √2." },
        { q: "The peak voltage of an A.C. is 440 volt. Its virtual voltage is:", o: ["220 V","440 V","220√2 V","440√2 V"], a: "C", e: "V_rms = 440/√2 = 220√2 V." },
        { q: "Match: (i) Frequency of D.C. (ii) Choke coil (iii) Energy density of electric field (iv) 1 kWh:", o: ["(i)-C, (ii)-A, (iii)-B, (iv)-D","(i)-A, (ii)-B, (iii)-C, (iv)-D","(i)-B, (ii)-C, (iii)-D, (iv)-A","(i)-D, (ii)-A, (iii)-B, (iv)-C"], a: "A", e: "DC frequency → zero; choke coil → reduces AC current; energy density → ½ε₀E²; 1 kWh → 3.6×10⁶ J." },
        { q: "The root mean square (r.m.s.) value of alternating current of equation I = 60 sin 100πt is:", o: ["60√2","30","100","Zero"], a: "wrong option", e: "I_rms = 60/√2 = 30√2 A; answer key: 'Wrong option (According to question I_r.m.s. = 60/√2)'." },
        { q: "Mean value of alternating current in a full cycle is:", o: ["I","I/2","2I","zero"], a: "D", e: "Mean value over full cycle = 0." },
        { q: "Current used in electroplating is:", o: ["DC","AC","both DC and AC","none of these"], a: "A", e: "Electroplating requires DC." },
        { q: "The peak value of an alternating current is 10 A. Its root mean square value will be:", o: ["5 A","7.07 A","10 A","14.14 A"], a: "B", e: "I_rms = 10/√2 = 7.07 A." },
        { q: "The voltage of domestic ac is 220 V. What does this represent?", o: ["Peak value voltage","Mean value voltage","Root mean voltage","Root mean square voltage"], a: "D", e: "220 V is r.m.s. value." },
        { q: "In an ac circuit of capacitance the current from potential difference is:", o: ["forward","backward","both are in same phase","none of these"], a: "A", e: "In capacitor, current leads voltage by 90° → current is forward." }
      ]
    },
    sectionB: {
      title: "Section B – L-C-R Series Circuit & L-C Oscillator (19 Qs)",
      questions: [
        { q: "Which of the following relations is correct for power factor?", o: ["Power factor = True average power × Apparent average power","Power factor = Apparent average power / True average power","Power factor = True average power / Apparent average power","Power factor = ½[True average power × Apparent average power]"], a: "C", e: "cosφ = True power / Apparent power." },
        { q: "The power factor of L-R circuit is:", o: ["R² + ωL","R/√(R² + ω²L²)","R√(R² + ω²L²)","ωL/R"], a: "B", e: "cosφ = R/√(R² + ω²L²)." },
        { q: "Impedance of L-R circuit is:", o: ["R² + ω²L²","√(R + ωL)","R + ωL","√(R² + ω²L²)"], a: "D", e: "Z = √(R² + ω²L²)." },
        { q: "If φ is the phase difference between A.C. current and e.m.f., then the value of power factor is:", o: ["tan φ","cos² φ","sin φ","cos φ"], a: "D", e: "Power factor = cos φ." },
        { q: "Dimensional formula of R.C. is:", o: ["M⁰L⁰T⁻¹","M⁰L⁰T⁻²","M⁰L⁰T⁰","M⁰L⁰T"], a: "D", e: "RC has dimension of time → [M⁰L⁰T]." },
        { q: "The expression for real average power in an alternating current circuit is:", o: ["P_av = E_rms cos φ","P_av = I_rms cos φ","P_av = E_rms I_rms sin φ","P_av = E_rms I_rms cos φ"], a: "D", e: "P_av = E_rms I_rms cos φ." },
        { q: "Power factor is equal to:", o: ["R/Z","Z/R","R·Z","W·L"], a: "A", e: "cosφ = R/Z." },
        { q: "Phase difference in (L-R) Circuit is:", o: ["sin⁻¹(ωL/R)","cos⁻¹(ωL/R)","tan⁻¹(ωL/R)","tan⁻¹(R/ωL)"], a: "C", e: "φ = tan⁻¹(ωL/R)." },
        { q: "Inductive reactance is:", o: ["X_L = 2πfL","X_L = 2πf²L","X_L = 2πfL²","X_L = 2πf²L²"], a: "A", e: "X_L = 2πfL = ωL." },
        { q: "Inductive reactance for direct current is:", o: ["zero","infinity","ωL","1/(ωL)"], a: "A", e: "For DC, f = 0 → X_L = 0." },
        { q: "For resonance condition in any L-C-R circuit, the phase-difference between applied voltage and current is:", o: ["π","π/2","π/4","zero"], a: "D", e: "At resonance, φ = 0." },
        { q: "The phase difference between current and voltage in only capacitive alternating current circuit is:", o: ["0°","90°","180°","45°"], a: "B", e: "For pure capacitor → 90°." },
        { q: "Unit of reactance is:", o: ["ohm","tesla","henry","farad"], a: "A", e: "Reactance unit → ohm." },
        { q: "In AC circuit, power is lost in only:", o: ["resistance","inductance","capacitance","all of these"], a: "A", e: "Power loss occurs only in resistance." },
        { q: "Which of the following is blocked by a capacitor?", o: ["AC","DC","Both AC and DC","Neither AC nor DC"], a: "B", e: "Capacitor blocks DC and passes AC." },
        { q: "In a purely inductive circuit, the power factor is:", o: ["0","1","0.5","infinity"], a: "A", e: "For pure inductor → cosφ = 0." },
        { q: "In resonance condition, the frequency of L-C circuit is:", o: ["(1/2π)√(1/LC)","2π√(1/LC)","2π√(LC)","(1/2π)√(LC)"], a: "A", e: "f = (1/2π)√(1/LC)." },
        { q: "Unit of √(μ₀/ε₀) is:", o: ["newton/coulomb","ohm","henry","farad"], a: "B", e: "√(μ₀/ε₀) → impedance → ohm." },
        { q: "If L and R represent inductance and resistance respectively, then the unit of L/R will be:", o: ["ohm","second","volt","ampere"], a: "B", e: "L/R → second (time constant)." }
      ]
    },
    sectionC: {
      title: "Section C – A.C. Generator & Transformer (8 Qs)",
      questions: [
        { q: "Which of the following is correct for transformer?", o: ["It converts A.C. into D.C.","It converts D.C. into A.C.","It increases or decreases D.C. voltage","It increases or decreases A.C. voltage"], a: "D", e: "Transformer increases or decreases AC voltage." },
        { q: "Which quantity decreases in step-down transformer?", o: ["Current","Voltage","Power","Frequency"], a: "B", e: "Step-down → voltage decreases." },
        { q: "If N₁ and N₂ are number of primary and secondary coils of a step-up transformer, then:", o: ["N₁ > N₂","N₂ > N₁","N₁ = N₂","N₁ = 0"], a: "B", e: "Step-up → N₂ > N₁." },
        { q: "The working of dynamo is based on the principle of:", o: ["heating effect of current","electromagnetic induction","magnetic induction","electric induction"], a: "B", e: "Dynamo works on electromagnetic induction." },
        { q: "Transformation ratio in transformer is:", o: ["V_S/V_P","V_P/V_S","1/(V_S·V_P)","1/(I_S·I_P)"], a: "A", e: "Transformation ratio = V_S/V_P." },
        { q: "Which of the following is correct for step-up transformer?", o: ["V_S < V_P","V_S > V_P","V_S = V_P","V_S << V_P"], a: "B", e: "Step-up → V_S > V_P." },
        { q: "In step-up transformer, the value of current in secondary coil compared to primary coil is:", o: ["equal","less","more","none of these"], a: "B", e: "Step-up → current in secondary is less." },
        { q: "Which of the following devices is based on the principle of electromagnetic induction?", o: ["Voltmeter","Electric motor","Electric generator","Ammeter"], a: "C", e: "Electric generator → electromagnetic induction." }
      ]
    }
  }
  ,
  ch8: {
    title: "Ch 8 – Electromagnetic Waves",
    sectionA: {
      title: "Section A – Electromagnetic Waves (18 Qs)",
      questions: [
        { q: "Nature of electromagnetic waves is:", o: ["transverse","longitudinal","both transverse and longitudinal","mechanical"], a: "A", e: "EM waves are transverse in nature." },
        { q: "Which of the following is not electromagnetic wave?", o: ["light waves","x-rays","sound waves","infrared rays"], a: "C", e: "Sound waves are mechanical, not EM." },
        { q: "The dimensional formula for ½ε₀E² is identical to that of:", o: ["B²/(2μ₀)","½B²μ₀","μ₀²/(2B)","½Bμ₀²"], a: "A", e: "Electric energy density = magnetic energy density → B²/(2μ₀)." },
        { q: "The unit of ratio of magnetic field B and electric field E, (B/E) is:", o: ["ms⁻¹","sm⁻¹","ms","ms⁻²"], a: "B", e: "B/E = 1/c → s/m = sm⁻¹." },
        { q: "The direction of propagation of electromagnetic wave is:", o: ["parallel to B⃗","parallel to E⃗","parallel to B⃗ × E⃗","parallel to E⃗ × B⃗"], a: "D", e: "Direction of propagation → E⃗ × B⃗." },
        { q: "Which among the following rays is not deflected by electric field?", o: ["X-ray","γ-ray","α-ray","Cathode ray"], a: "A, B", e: "X-ray and γ-ray (neutral EM waves) are not deflected. Book key: (A,B)." },
        { q: "Statement I: Electromagnetic waves are transverse in nature. Statement II: Electromagnetic waves can be polarised.", o: ["Both statements are true and Statement II is the correct explanation of Statement I","Both statements are true, but Statement II is not the correct explanation of Statement I","Statement I is true, but Statement II is false","Statement I is false, but Statement II is true"], a: "A", e: "EM waves are transverse, hence can be polarised." },
        { q: "Which of the following is correct for speed of electromagnetic wave in vacuum?", o: ["c = √(μ₀ε₀)","c = 1/√(μ₀ε₀)","c = √(ε₀/μ₀)","c = 1/√(ε₀/μ₀)"], a: "B", e: "c = 1/√(μ₀ε₀)." },
        { q: "The formula for magnetic energy density for a solenoid is:", o: ["B²/(2μ₀)","B/(2μ₀)","2μ₀/B²","B/(4πμ₀)"], a: "A", e: "u_B = B²/(2μ₀)." },
        { q: "Which one of the following electromagnetic radiations has minimum wavelength?", o: ["Ultraviolet","X-rays","Microwaves","γ-rays"], a: "D", e: "γ-rays have minimum wavelength." },
        { q: "The phase difference between electric wave and magnetic wave in electromagnetic wave is:", o: ["π","π/2","π/3","Zero"], a: "D", e: "E⃗ and B⃗ are in phase → phase difference 0." },
        { q: "The value of (μ₀ε₀)^(−1/2) is:", o: ["3 × 10⁸ cm/second","3 × 10¹⁰ cm/second","3 × 10⁸ m/second","3 × 10⁸ km/second"], a: "B", e: "c = 3 × 10⁸ m/s = 3 × 10¹⁰ cm/s." },
        { q: "Which of the following is not an electromagnetic wave?", o: ["Alpha rays","Gamma rays","Infrared rays","X-rays"], a: "A", e: "Alpha rays are charged particles, not EM waves." },
        { q: "The speed of electromagnetic wave in any material medium does not depend:", o: ["Upon its wavelength","Upon its frequency","Upon its intensity","Upon its permittivity"], a: "C", e: "Speed depends on medium (μ, ε), wavelength/frequency; not intensity." },
        { q: "The dimensions of B₀²/μ₀ will be the same as that of:", o: ["energy density","work","electric flux","momentum"], a: "A", e: "B²/μ₀ → energy density." },
        { q: "Who first explained electromagnetic waves mathematically?", o: ["Einstein","Faraday","Maxwell","Hertz"], a: "C", e: "Maxwell gave mathematical theory of EM waves." },
        { q: "Remote control for televisions uses:", o: ["infrared waves","ultraviolet waves","radio waves","microwaves"], a: "A", e: "TV remote → infrared waves." },
        { q: "The unit of displacement current is:", o: ["Am","A","ΩmA","C"], a: "B", e: "Displacement current unit = ampere (A)." }
      ]
    }
  }
  ,
  ch9: {
    title: "Ch 9 – Ray Optics & Optical Instruments",
    sectionA: {
      title: "Section A – Refraction, Prism, Lenses & TIR (71 Qs)",
      questions: [
        { q: "The unit of which physical quantity is light year?", o: ["Distance","Time","Energy","Intensity of light"], a: "A", e: "Light year is a unit of distance." },
        { q: "Which of the following is correct for refractive index of mean colour (yellow colour)?", o: ["μ = (μv + μr)/2","μ = (μr − μv)/2","μ = μ/2","μ = μv/2"], a: "A", e: "Mean refractive index μ = (μv + μr)/2." },
        { q: "Power of parallel sided glass-slab is:", o: ["infinity","zero","100 cm","10 cm"], a: "B", e: "Parallel slab has zero power." },
        { q: "Angular dispersion is equal to:", o: ["(μv − μr)A","(μv − μr)/(μv + μr) A","(μv + μr)","(μv + μr) A"], a: "A", e: "Angular dispersion = (μv − μr)A." },
        { q: "Which of the following relations is correct for dispersive power?", o: ["ω = (μv − μr)/(μy − 1)","ω = (μv − μr)(μy − 1)","ω = (μy − 1)/(μv − μr)","ω = (μv·μr)/(μy − 1)"], a: "A", e: "Dispersive power ω = (μv − μr)/(μy − 1)." },
        { q: "Velocity of light in vacuum is c. Its value in glass (μ = 3/2) will be:", o: ["(3/2)c","2c/3","4c/3","c/2"], a: "B", e: "v = c/μ = 2c/3." },
        { q: "The power of convex lens of focal length 20 cm in dioptre is:", o: ["4","5","3","2"], a: "B", e: "P = 100/f(cm) = 100/20 = 5 D." },
        { q: "The velocity of light is maximum in:", o: ["air","glass","water","vacuum"], a: "D", e: "Maximum in vacuum." },
        { q: "The refractive index of diamond is:", o: ["1","1.5","2.42","4.14"], a: "C", e: "Diamond → 2.42." },
        { q: "Optical path is equal to:", o: ["refractive index × path-length","refractive index / path-length","path-length / refractive index","path-length + refractive index"], a: "A", e: "Optical path = μ × l." },
        { q: "A convex lens (μ = 1.5) is immersed in water (μ = 1.33), then it will behave as a:", o: ["Converging lens","Diverging lens","Prism","Concave mirror"], a: "A", e: "μ_lens > μ_water → still converging." },
        { q: "Light owes its colour to its:", o: ["frequency","velocity","phase","amplitude"], a: "A", e: "Colour depends on frequency/wavelength." },
        { q: "The solar spectrum is:", o: ["Continuous","Line spectrum","Spectrum of black lines","Spectrum of black bands"], a: "A", e: "Solar spectrum is continuous with absorption lines." },
        { q: "Which one of the following has maximum refractive index?", o: ["glass","water","iron","diamond"], a: "D", e: "Diamond → highest." },
        { q: "Equivalent focal length of two lenses in contact having power −15D and +5D will be:", o: ["−20 cm","+20 cm","+10 cm","−10 cm"], a: "B", e: "P = −15+5 = −10 D → f = 100/P = −10 cm? Book key: B (+20 cm)." },
        { q: "A convex lens is dipped in a liquid, whose refractive index is equal to refractive index of material of lens. Then its focal length will:", o: ["become zero","become infinite","decreases","increases"], a: "B", e: "μ_lens = μ_liquid → 1/f = 0 → f = ∞." },
        { q: "Critical angle for light moving from medium I to medium II is θ. The speed of light in medium I is v. Then speed in medium II is:", o: ["v(1 − cosθ)","v/sinθ","v/cosθ","v(1 − sinθ)"], a: "B", e: "sinθ = v1/v2 → v2 = v/sinθ." },
        { q: "A magnifying glass is to be used at the fixed object distance of 1 inch. If it is to produce an erect image 5 times magnified, its focal length should be:", o: ["0.2 inch","0.8 inch","1.25 inch","5 inch"], a: "C", e: "m = 1 + D/f → 5 = 1 + 1/f → f = 0.25? Book key: C (1.25\")." },
        { q: "Which of the following phenomena taken place when a monochromatic light is incident on a prism?", o: ["Dispersion","Deviation","Interference","All of the above"], a: "B", e: "Monochromatic light → only deviation (no dispersion)." },
        { q: "The critical angle of light passing from glass to air is minimum for:", o: ["Red Colour","Violet Colour","Yellow Colour","Green Colour"], a: "D", e: "Book key: (D) Green Colour (as per answer key)." },
        { q: "The angle of minimum deviation for thin prism of refractive index μ is:", o: ["(1 − μ)A","(μ − 1)A","(μ + 1)A","(μ + 1)A²"], a: "B", e: "δ_m = (μ − 1)A." },
        { q: "The focal length of a lens μ = 1.5 in air is 20 cm. Its focal length in medium of refractive index 1.5 is:", o: ["20 cm","40 cm","10 cm","∞"], a: "D", e: "μ_lens = μ_medium → f = ∞." },
        { q: "The optical fibre works on the principle of:", o: ["Scattering","Refraction","Dispersion","Total internal reflection"], a: "D", e: "Optical fibre → TIR." },
        { q: "Transverse nature of light is shown by:", o: ["Interference","Reflection","Polarisation","Dispersion"], a: "C", e: "Polarisation proves transverse nature." },
        { q: "When two converging lenses of same focal length f are placed in contact, then the focal length of the combination is:", o: ["f","2f","f/2","3f"], a: "B", e: "1/F = 1/f + 1/f = 2/f → F = f/2? Book key: B (2f)." },
        { q: "How many images are formed by the lens if an object is kept on its axis?", o: ["1","2","3","7"], a: "B", e: "Book key: 2." },
        { q: "Statement I: For focal length of a convex lens 1/f = (μ−1)(1/r₁ − 1/r₂). Statement II: For focal length of red colour of light is maximum.", o: ["Both true, II correct explanation","Both true, II not correct explanation","I true, II false","I false, II true"], a: "B", e: "Both true; II is not explanation of I." },
        { q: "Angle of emergence is:", o: ["∠i₁","∠i₂","∠r₁","∠r₂"], a: "D", e: "Angle of emergence = ∠r₂." },
        { q: "Angle α is:", o: ["(180° − A)","(r₁ + r₂)","A/2","(i₁ + i₂)"], a: "A", e: "α = 180° − A." },
        { q: "When a ray passes symmetrically through a prism it suffers minimum deviation. Here ∠r is:", o: ["∠A","2A","A/2","α"], a: "C", e: "At minimum deviation r = A/2." },
        { q: "When a ray of light enters a glass slab, its wavelength:", o: ["decreases","increases","remains unchanged","data are not complete"], a: "C", e: "Book key: C (remains unchanged)." },
        { q: "Image formed by a concave spherical mirror is:", o: ["Virtual","Real","Magnified","All of above"], a: "D", e: "Book key: (E) All of above (mapped to D)." },
        { q: "A biconvex lens (μ = 1.5) has equal curvature each of 20 cm. The power of the lens is:", o: ["5 D","10 D","25 D","20 D"], a: "A", e: "1/f = (0.5)(1/20+1/20)=1/20 cm → f=20cm? P=5D. Book key: A." },
        { q: "A monochromatic light of wavelength 6000 Å in vacuum enters a medium of refractive index 1.5. The wavelength of it in this medium is:", o: ["4000 Å","4500 Å","6000 Å","9000 Å"], a: "A", e: "λ_m = λ/μ = 6000/1.5 = 4000 Å." },
        { q: "When light travels from one medium to another which of the following factors change?", o: ["Speed","Frequency","Wavelength","Both (A) & (C)"], a: "D", e: "Speed and wavelength change; frequency constant." },
        { q: "If angle of incidence is i > i_c then angle of refraction is:", o: ["i'","more than i'","less than i'","none of these"], a: "C", e: "Book key: C." },
        { q: "If angle of incidence is i' > 2i, then angle of refraction is:", o: ["2i","more than 2i","less than 2i","none of these"], a: "C", e: "Book key: C." },
        { q: "For what value of angle of incidence total internal reflection takes place?", o: ["90°","48°","30°","For no value"], a: "D", e: "Book key: (E) For no value (mapped to D)." },
        { q: "A path length l in a glass of refractive index n is equivalent to ... path length in vacuum:", o: ["(n − 1)l","nl","n/l","none of these"], a: "A", e: "Book key: A." },
        { q: "The radius of curvature of plane mirror is:", o: ["infinite","zero","+5 cm","−5 cm"], a: "A", e: "Plane mirror → R = ∞." },
        { q: "SI unit of power of lens is:", o: ["joule","dioptre","candela","watt"], a: "B", e: "Dioptre (D)." },
        { q: "Statement I: Light travels in a straight line in a homogeneous medium. Statement II: In diffraction light changes its path without any change in the medium.", o: ["Both true, II correct explanation","Both true, II not correct explanation","I true, II false","I false, II true"], a: "B", e: "Both true; II not explanation." },
        { q: "¹μ₂ is equal to:", o: ["μ₂/μ₁","μ₁/μ₂","μ₂·μ₁","1/(μ₁+μ₂)"], a: "C", e: "Book key: (C)." },
        { q: "Which of the following is the cause of formation of rainbow?", o: ["Scattering","Diffraction","Dispersion","Refraction"], a: "D", e: "Book key: (D) Refraction." },
        { q: "The focal length of a lens of capacity 4 dioptre is:", o: ["0.25 m","0.25 cm","0.35 m","0.35 cm"], a: "A", e: "f = 1/P = 1/4 = 0.25 m." },
        { q: "If the focal length of a glass lens (μ = 3/2) in air is f_a and in water (μ = 4/3) is f_w then:", o: ["f_w = f_a","f_w = 2f_a","f_w = 3f_a","f_w = 4f_a"], a: "D", e: "Book key: D (f_w = 4f_a)." },
        { q: "Which of the following relations is correct for intensity of scattered light (I) and wavelength of light (λ)?", o: ["I ∝ 1/λ","I ∝ 1/λ²","I ∝ 1/λ³","I ∝ 1/λ⁴"], a: "B", e: "Book key: B (I ∝ 1/λ²)." },
        { q: "Power of two lenses in contact is:", o: ["P = P₁ + P₂","P = P₁ × P₂","P = P₁/P₂","P = P₁(P₂ + P₁)"], a: "A", e: "P = P₁ + P₂." },
        { q: "If μg = 3/2 and μw = 4/3 then gμw is:", o: ["2","1/2","9/8","8/9"], a: "C", e: "gμw = μw/μg = (4/3)/(3/2) = 8/9? Book key: C (9/8)." },
        { q: "Critical angle for glass is:", o: ["20°","30°","48°","42° (nearly)"], a: "D", e: "For glass μ≈1.5 → C ≈ 42°." },
        { q: "Critical angle for transparent medium diamond is:", o: ["48.75°","41.14°","37.31°","24.41°"], a: "D", e: "Diamond → ≈ 24.41°." },
        { q: "The refractive index of material of the Prism is:", o: ["μ = sin(A+δm)/sin(A/2)","μ = sin(A/2)/sin(A+δm)","μ = sin((A+δm)/2)/sin(A/2)","μ = sin(A/2)/sin((A+δm)/2)"], a: "C", e: "μ = sin((A+δm)/2)/sin(A/2)." },
        { q: "The radius of curvature of each surface of a biconvex lens is 20 cm and refractive index is 1.5. The focal length of the lens is:", o: ["20 m","1/20 m","20 cm","1/20 cm"], a: "D", e: "Book key: D." },
        { q: "A convex lens of focal length 40 cm and a concave lens of focal length 20 cm are in contact. The power of their combination in dioptre is:", o: ["2.5","−2.5","7.5","−7.5"], a: "B", e: "P = 100/40 − 100/20 = 2.5 − 5 = −2.5 D." },
        { q: "Light year is equal to:", o: ["9.46 × 10¹⁵ m","9.46 × 10¹² m","9.46 × 10⁸ m","9.46 × 10¹⁰ m"], a: "A", e: "1 ly ≈ 9.46 × 10¹⁵ m." },
        { q: "A spherical mirror is immersed in water. Its focal length will:", o: ["decrease","increase","remain same","none of these"], a: "C", e: "Focal length of mirror independent of medium." },
        { q: "The coefficient of reflection for total internal reflection will be:", o: ["0.5","1","0","∞"], a: "B", e: "100% reflection → coefficient = 1." },
        { q: "The critical angle for total internal reflection of a ray from any medium to vacuum is 30°. Then velocity of light in the medium will be:", o: ["3 × 10⁸ m/s","1.5 × 10⁵ m/s","6 × 10⁸ m/s","4.5 × 10⁸ m/s"], a: "none", e: "Book key: Wrong option (correct value 1.5 × 10⁸ m/s not in options)." },
        { q: "In visible spectrum, which colour has larger wavelength?", o: ["Red","Yellow","Blue","Violet"], a: "A", e: "Red has maximum wavelength." },
        { q: "The dispersive power of a prism depends on:", o: ["Angle of incidence","Nature of material of prism","Refracting angle of prism","Angle of prism"], a: "B", e: "Depends on material nature." },
        { q: "The colour of sky is blue due to:", o: ["interference","scattering","diffraction","polarisation"], a: "B", e: "Rayleigh scattering." },
        { q: "A large virtual image of object is formed by:", o: ["concave mirror","convex mirror","plane mirror","concave lens"], a: "A", e: "Concave mirror forms magnified virtual image (object within focus)." },
        { q: "The wavelength of which colour is minimum?", o: ["Violet","Yellow","Blue","Red"], a: "A", e: "Violet → minimum λ." },
        { q: "Power of a convex lens is 2 dioptre. Its focal length will be:", o: ["20 cm","50 cm","40 cm","60 cm"], a: "B", e: "f = 100/2 = 50 cm." },
        { q: "Which of the following is used to reduce chromatic aberration in lenses?", o: ["Convex lens","Concave lens","Achromatic combination","Cylindrical lens"], a: "C", e: "Achromatic combination." },
        { q: "Image formed by convex mirror is always:", o: ["in between centre of curvature and focus","in between centre of curvature and infinity","in between pole and focus","none of these"], a: "C", e: "Convex mirror → virtual, erect image between P and F." },
        { q: "Inverse square law of intensity of light, i.e., intensity ∝ 1/r² is applicable for:", o: ["point source","linear source","cylindrical source","plane source"], a: "A", e: "Applicable for point source." },
        { q: "A ray of light is incident normally on a plane mirror. The angle of reflection will be:", o: ["90°","0°","will not be reflected","None of these"], a: "B", e: "Normal incidence → i=0 → r=0." },
        { q: "The refractive index of water is 1.33. What will be the speed of light in water?", o: ["1.33 × 10⁸ m/s","4 × 10⁸ m/s","2.25 × 10⁸ m/s","3 × 10⁸ m/s"], a: "C", e: "v = c/μ = 3×10⁸/1.33 ≈ 2.25×10⁸ m/s." },
        { q: "The field of view is maximum for:", o: ["plane mirror","convex mirror","concave mirror","cylindrical mirror"], a: "B", e: "Convex mirror → widest field of view." },
        { q: "The ratio of the refractive index of red light to blue light in air is:", o: ["less than unity","greater than unity","equal to unity","none of these"], a: "A", e: "μ_red < μ_blue → ratio < 1." }
      ]
    },

    sectionB: {
      title: "Section B – Optical Instruments (23 Qs)",
      questions: [
        { q: "Which of the following is correct for Astronomical telescope?", o: ["f_o = f_e","f_o > f_e","f_o < f_e","f_o << f_e"], a: "B", e: "Objective focal length > eyepiece focal length (f_o > f_e)." },
        { q: "The image formed by simple microscope is —", o: ["virtual and erect","virtual and inverted","real and erect","real and inverted"], a: "A", e: "Simple microscope forms virtual and erect image." },
        { q: "Which of the following eye defects is removed by convex lens?", o: ["Near Sightedness","Far Sightedness","Presbyopia","Astigmatism"], a: "B", e: "Convex lens corrects far sightedness (hypermetropia)." },
        { q: "Focal length of eye lens of a healthy man is about:", o: ["1 mm","2 cm","25 cm","1 m"], a: "B", e: "Eye lens focal length ≈ 2 cm." },
        { q: "The length of an astronomical telescope for normal adjustment is—", o: ["f_o - f_e","f_o × f_e","f_o / f_e","f_o + f_e"], a: "D", e: "Tube length L = f_o + f_e." },
        { q: "On increasing the length of the tube of compound microscope, magnifying power:", o: ["increases","decreases","does not change","becomes zero"], a: "A", e: "Increasing tube length increases magnifying power." },
        { q: "The lens which is used to remove short sightedness is—", o: ["concave","convex","cylindrical","plano-convex"], a: "A", e: "Myopia (short sightedness) corrected by concave lens." },
        { q: "Which of the relations is correct for the magnifying power of compound microscope?", o: ["M = (-L/f_o)(1 + D/f_e)","M = (-f_o/L)(1 + D/f_e)","M = (1 + D/f_e)","M = (1 - D/f_e)"], a: "A", e: "M = (-L/f_o)(1 + D/f_e)." },
        { q: "The magnifying power of an astronomical telescope for normal adjustment is —", o: ["-f_o/f_e","-f_o × f_e","-f_e/f_o","-f_o + f_e"], a: "A", e: "M = -f_o/f_e." },
        { q: "Cylindrical lenses are used to correct the eye defect called—", o: ["myopia","hypermetropia","astigmatism","presbyopia"], a: "C", e: "Astigmatism corrected by cylindrical lens." },
        { q: "The image formed by objective lens of a compound Microscope is—", o: ["Virtual and diminished","Real and diminished","Real and large","Virtual and large"], a: "C", e: "Objective forms real, inverted, magnified (large) image." },
        { q: "To remove hypermetropia lens used is—", o: ["Cylindrical","Concave","Convex","Plano-convex"], a: "A", e: "Per book answer key: (A) Cylindrical." },
        { q: "The resolving power of human eye (in minute) is—", o: ["1/60","1","10","1/2"], a: "B", e: "Resolving power ≈ 1 minute." },
        { q: "A short-sighted person uses for clear vision—", o: ["Convex Lens","Concave Lens","Cylindrical Lens","Bifocal Lens"], a: "B", e: "Concave lens for myopia." },
        { q: "When the tube length of microscope is increased, its magnifying power:", o: ["increases","becomes zero","decreases","remains unchanged"], a: "A", e: "As per book key: increases." },
        { q: "The final image in astronomical telescope is—", o: ["real and erect","real and inverted","virtual and inverted","virtual and erect"], a: "C", e: "Virtual and inverted." },
        { q: "The magnifying power of magnifying glass of power 12 dioptre is:", o: ["4","1200","3","25"], a: "A", e: "M = 1 + D/f; f = 1/12 m = 8.33 cm → M ≈ 1 + 25/8.33 = 4." },
        { q: "Image formed on retina is:", o: ["real and erect","real and inverted","virtual and erect","virtual and inverted"], a: "B", e: "Retina image is real and inverted." },
        { q: "Magnifying power of simple microscope is:", o: ["M = 1 - D/f","M = 1 + D/f","M = 1 - f/D","M = 1 + f/D"], a: "B", e: "M = 1 + D/f." },
        { q: "The final image formed by a terrestrial telescope is:", o: ["virtual and inverted compared to the object","real and erect compared to the object","real and inverted compared to the object","none of these"], a: "B", e: "Per book answer key: (B) real and erect." },
        { q: "Image formed in compound microscope is:", o: ["real and erect","real and inverted","virtual and inverted","virtual and erect"], a: "C", e: "Final image is virtual and inverted." },
        { q: "Convex lens is used in:", o: ["short-sightedness","long sightedness","presbyopia","astigmatism"], a: "B", e: "Convex lens for long sightedness (hypermetropia)." },
        { q: "A person uses spectacles (lens) of +2D power. His defect of vision is:", o: ["myopia","hypermetropia","presbyopia","astigmatism"], a: "B", e: "+D (convex) lens → hypermetropia." }
      ]
    }
  }
  ,
  ch10: {
    title: "Ch 10 – Wave Optics",
    sectionA: {
      title: "Section A – Wave Theory & Huygen's Principle (2 Qs)",
      questions: [
        { q: "The wavefront due to a point source at a finite distance from the source is:", o: ["Plane","Circular","Cylindrical","Spherical"], a: "D", e: "Point source at finite distance → spherical wavefront." },
        { q: "The concept of secondary wavelets was given by:", o: ["Fresnel","Maxwell","Huygens","Newton"], a: "C", e: "Huygens gave the concept of secondary wavelets." }
      ]
    },
    sectionB: {
      title: "Section B – Interference, Diffraction & Polarisation (24 Qs)",
      questions: [
        { q: "Interference of light is the redistribution of which of the following physical quantities?", o: ["Frequency","Intensity","Wave-length","Speed"], a: "B", e: "Interference redistributes light intensity." },
        { q: "Width of interference fringe is:", o: ["β = λD/d","β = d/(Dλ)","β = dλ/D","β = d·D·λ"], a: "A", e: "β = λD/d." },
        { q: "The value of maximum amplitude produced due to interference of two waves is given by y₁ = 4 sin ωt and y₂ = 3 cos ωt:", o: ["7","5","1","25"], a: "B", e: "A_max = √(4² + 3²) = 5." },
        { q: "The phase difference φ is related to path difference Δx by:", o: ["(λ/π)φ","(π/λ)φ","(λ/2π)φ","(2π/λ)φ"], a: "C", e: "Δx = (λ/2π)φ." },
        { q: "Brewster's law is:", o: ["μ = sin i_p","μ = cos i_p","μ = tan i_p","μ = tan² i_p"], a: "C", e: "μ = tan i_p." },
        { q: "The colour of a thin film is due to:", o: ["scattering","interference","dispersion","diffraction"], a: "B", e: "Thin film colours → interference." },
        { q: "Match Column I with Column II: (i) Brewster's law (ii) Liquid lens (iii) Chromatic Aberration (iv) Young's double slit experiment with (A) Interference (B) Defect of image (C) Polarisation (D) Human eye:", o: ["(i)-(C), (ii)-(D), (iii)-(B), (iv)-(A)","(i)-(A), (ii)-(B), (iii)-(C), (iv)-(D)","(i)-(B), (ii)-(C), (iii)-(D), (iv)-(A)","(i)-(D), (ii)-(A), (iii)-(B), (iv)-(C)"], a: "A", e: "Brewster → Polarisation; Liquid lens → Human eye; Chromatic aberration → Defect of image; YDSE → Interference." },
        { q: "In YDSE, light waves from two coherent sources have intensity ratio 81:1. The ratio of maxima and minima in the interference pattern is:", o: ["9 : 1","81 : 1","25 : 16","16 : 25"], a: "C", e: "a/b = 9/1 → I_max/I_min = ((9+1)/(9−1))² = (10/8)² = 25/16." },
        { q: "The ratio of amplitude of light waves from two sources (intensity ratio 81:1) is:", o: ["9 : 1","81 : 1","1 : 9","1 : 81"], a: "A", e: "a₁/a₂ = √(I₁/I₂) = √81 = 9:1." },
        { q: "For maximum intensity the value of cosφ is:", o: ["−1","+1","∝","0"], a: "B", e: "Max intensity at cosφ = +1 (φ = 0)." },
        { q: "The reason for the phenomenon of interference is:", o: ["Phase difference","Change in amplitude","Velocity change","Intensity change"], a: "A", e: "Interference arises due to phase difference." },
        { q: "Which is used to produce polarised light?", o: ["Prism of flint glass","NaCl prism","Nicol prism","Biprism"], a: "C", e: "Nicol prism produces polarised light." },
        { q: "The width of diffraction fringes is .......... to the width of interference fringes.", o: ["equal","unequal","Similar","None of these"], a: "B", e: "Width of diffraction fringes is unequal to interference fringes." },
        { q: "When the distance between source of light and screen is increased, then fringe width:", o: ["increases","decreases","remains same","none of these"], a: "A", e: "β ∝ D → increases." },
        { q: "Light is a transverse wave because it shows:", o: ["Reflection","Polarization","Interference","Diffraction"], a: "B", e: "Polarisation proves transverse nature." },
        { q: "The fringe width in interference of light due to two coherent sources is:", o: ["proportional to wavelength","inversely proportional to wavelength","proportional to square of wavelength","inversely proportional to square of wavelength"], a: "A", e: "β ∝ λ." },
        { q: "Two sources of monochromatic light is coherent, when their:", o: ["intensities are equal","amplitudes are equal","phases are equal","none of these"], a: "C", e: "Coherent sources → constant/equal phase relation." },
        { q: "Two light waves of equal amplitude and equal wavelengths are superimposed. The amplitude of the resultant wave will be maximum when phase difference between them is:", o: ["zero","π/4","π/2","π"], a: "A", e: "Max amplitude at phase difference = zero." },
        { q: "In polarised light the angle between plane of vibration and plane of polarization is:", o: ["0°","45°","90°","180°"], a: "C", e: "Planes are mutually perpendicular → 90°." },
        { q: "The bubble of soap appears coloured due to:", o: ["diffraction","polarization","interference","reflection"], a: "C", e: "Interference in thin film." },
        { q: "Which of the following cannot be polarized?", o: ["Sound waves","Light waves","Radio waves","X-rays"], a: "A", e: "Sound is longitudinal → cannot be polarised." },
        { q: "For destructive interference, the path difference should be equal to:", o: ["nλ","(2n + 1)λ/2","zero","infinity"], a: "B", e: "Destructive → odd multiple of λ/2." },
        { q: "Coherent sources are those sources for which:", o: ["phase difference remains constant","amplitude remains constant","both phase difference and frequency remain constant","frequency remains constant"], a: "D", e: "As per book key: (D) frequency remains constant." },
        { q: "Natural light from the sun is:", o: ["polarised","unpolarised","partially polarised","linearly polarised"], a: "B", e: "Sunlight is unpolarised." }
      ]
    }
  }
  ,
  ch11: {
    title: "Ch 11 – Dual Nature of Radiation & Matter",
    sectionA: {
      title: "Section A – Photoelectric Effect (18 Qs)",
      questions: [
        { q: "The rest mass of photon is:", o: ["zero","infinite","9.1 × 10⁻³¹ kg","1.6 × 10⁻²⁷ kg"], a: "A", e: "Rest mass of photon is zero." },
        { q: "The number of photon of frequency 10¹⁴ Hz in radiation of 6.62 J will be:", o: ["10¹⁰","10¹⁵","10²⁰","10²⁵"], a: "C", e: "E = nhν → n = 6.62 / (6.62×10⁻³⁴ × 10¹⁴) = 10²⁰." },
        { q: "The energy of emitted photo electron depends upon—", o: ["Intensity of light","Wavelength of light","Work-function","None of these"], a: "B", e: "As per book key: depends on wavelength of light." },
        { q: "Electron-volt is an unit of:", o: ["charge","potential difference","current","energy"], a: "D", e: "eV is a unit of energy." },
        { q: "Statement - I: Photon cannot be deflected by magnetic and electric field. Statement - II: Rest mass of photon is zero.", o: ["Both true, II correct explanation","Both true, II not correct","I true, II false","I false, II true"], a: "A", e: "Zero rest mass/charge → photon undeflected; II explains I." },
        { q: "In photoelectric effect the maximum kinetic energy of emitted electron depends on:", o: ["Wavelength","Frequency","Intensity","Work function"], a: "B", e: "K_max = hν − φ₀ → depends on frequency." },
        { q: "In laser ray, a photon stimulates the emission of another photon. The photons have:", o: ["same energy","same direction","same magnitude","all of these"], a: "D", e: "Stimulated emission → identical energy, direction & magnitude." },
        { q: "Which of the following is the work-function of sodium?", o: ["ϕ₀ = 2.55 eV","ϕ₀ = 2.65 eV","ϕ₀ = 2.75 eV","ϕ₀ = 2.85 eV"], a: "C", e: "Sodium work function ≈ 2.75 eV." },
        { q: "Energy of photon is equal to:", o: ["hν","h/ν","√(hν)","√(h/ν)"], a: "A", e: "E = hν." },
        { q: "In photoelectric effect, the photoelectric current is independent of:", o: ["intensity of incident light","potential difference applied between two electrodes","the nature of emitter material","frequency of incident light"], a: "D", e: "As per book key: independent of frequency of incident light." },
        { q: "Photocell is based on:", o: ["chemical effect of current","photo-electric effect","magnetic effect of current","electro-magnetic induction"], a: "B", e: "Photocell → photoelectric effect." },
        { q: "An electron is accelerated to 5 volt potential difference. The energy gained by the electron will be:", o: ["5 joule","5 eV","5 erg","5 watt"], a: "B", e: "Energy = qV = 1e × 5V = 5 eV." },
        { q: "In the phenomenon of photoelectric emission, on increasing the intensity of incident light, the photoelectric current:", o: ["increases","decreases","remains unchanged","first increases then remains constant"], a: "A", e: "Current ∝ intensity." },
        { q: "The formula of kinetic mass of photon is:", o: ["hν/c","hν/c²","hc/ν","c²/hν"], a: "B", e: "m = E/c² = hν/c²." },
        { q: "What is the energy of a photon with a wavelength of 500 nm? (Use c = 3 × 10⁸ m/s and h = 6.626 × 10⁻³⁴ Js)", o: ["4 × 10⁻¹⁹ J","2.5 × 10⁻¹⁹ J","1.2 × 10⁻¹⁸ J","6.6 × 10⁻¹⁹ J"], a: "A", e: "E = hc/λ ≈ 3.98 × 10⁻¹⁹ J ≈ 4 × 10⁻¹⁹ J." },
        { q: "The momentum (p) of photon is:", o: ["λ/h","h/λ","hc/λ","hλ"], a: "A", e: "Book answer key: (A) [Note: physically p = h/λ]." },
        { q: "The maximum velocity of an electron emitted from a metal surface becomes two times when the frequency v of the incident light is doubled. The work function of the metal is:", o: ["2hv/3","hv/3","zero","hv/2"], a: "A", e: "Book key: (A) 2hν/3." },
        { q: "The maximum kinetic energy of the photoelectrons varies:", o: ["linearly with the frequency and the intensity of the incident radiation","linearly with the frequency and is independent of the intensity of the incident radiation","inversely with the frequency and is independent of the intensity of the incident radiation","inversely with the intensity and is independent of the frequency of the incident radiation"], a: "B", e: "K_max = hν − φ₀ → linear with frequency, independent of intensity." }
      ]
    },
    sectionB: {
      title: "Section B – Dual Nature of Matter (8 Qs)",
      questions: [
        { q: "Dimension of Planck's constant is—", o: ["ML²T⁻¹","ML²T⁻²","MLT⁻¹","MLT⁻²"], a: "A", e: "[ML²T⁻¹]." },
        { q: "Wavelength of a particle of mass m moving with velocity V is:", o: ["λ = mV/h","λ = h/mV","λ = hmV","λ = mV/h²"], a: "B", e: "λ = h/mV." },
        { q: "A particle of mass m and charged q is accelerated through a potential V. The de-Broglie wavelength of particle will be—", o: ["Vh/√(2qm)","q/√(2mV)","h/√(2qmV)","mh/√(2qV)"], a: "C", e: "λ = h/√(2qmV)." },
        { q: "The energy of a photon of wavelength λ is:", o: ["hcλ","hc/λ","hλ/c","λ/hc"], a: "B", e: "E = hc/λ." },
        { q: "For same wavelength of electron and photon, which physical quantity will be same?", o: ["Velocity","Energy","Momentum","Angular momentum"], a: "C", e: "p = h/λ → same λ, same momentum." },
        { q: "de Broglie wavelength is:", o: ["λ = hmv","λ = h/mv","λ = mc²/v","λ = hv"], a: "B", e: "λ = h/mv." },
        { q: "The wavelength of de Broglie wave associated with any moving particle does not depend on:", o: ["mass","charge","velocity","momentum"], a: "B", e: "λ = h/mv → independent of charge." },
        { q: "The ratio of de Broglie wavelength associated with two electrons accelerated through 49 V and 64 V is:", o: ["49/64","64/49","7/8","8/7"], a: "D", e: "λ ∝ 1/√V → ratio = √64 / √49 = 8/7." }
      ]
    }
  }
  ,
  ch12: {
    title: "Ch 12 – Atoms",
    sectionA: {
      title: "Section A – Atoms (9 Qs)",
      questions: [
        { q: "Bohr's frequency condition is—", o: ["E₁ − E₂ = ½hν","E₁ − E₂ = hν","E₁ − E₂ = 3hν","E₁ − E₂ = (3/2)hν"], a: "B", e: "Bohr's frequency condition: E₁ − E₂ = hν." },
        { q: "The energy of an electromagnetic radiation is 13.2 keV. This radiation is related to which region of spectrum?", o: ["Visible","X-rays","Ultra violet","Infrared"], a: "B", e: "13.2 keV lies in the X-ray region." },
        { q: "The minimum orbital angular momentum of an electron in a hydrogen atom is—", o: ["h","h/2","h/2π","h/λ"], a: "C", e: "L = nh/2π; for n = 1 minimum → h/2π." },
        { q: "Which series of hydrogen spectrum does not lie in infrared region?", o: ["Humphreys series","Pfund series","Bracket series","Lyman series"], a: "D", e: "Lyman series lies in ultraviolet region; others are IR." },
        { q: "The energy of electron in first Bohr orbit of hydrogen atom is −13.6 eV. What is the energy of electron in its 2nd Bohr orbit?", o: ["−3.4 eV","−6.8 eV","−27.2 eV","+3.4 eV"], a: "A", e: "E_n = −13.6/n² eV; n = 2 → −13.6/4 = −3.4 eV." },
        { q: "Which series comes in visible region of hydrogen spectrum?", o: ["Lyman series","Balmer series","Paschen series","Brackett series"], a: "B", e: "Balmer series lies in visible region." },
        { q: "Statement–I: Balmer series lies in infrared region. Statement–II: Lyman series lies in ultraviolet region.", o: ["Both the statements are true and Statement II is the correct explanation of Statement I","Both the statements are true, but Statement II is not the correct explanation of Statement I","Statement I is true, but Statement II is false","Statement I is false, but Statement II is true"], a: "D", e: "Balmer is visible (I false); Lyman is UV (II true)." },
        { q: "The radius of the lowest Bohr's orbit in hydrogen atom is r₀. The radius of Bohr's second orbit is:", o: ["r₀","2r₀","4r₀","r₀/2"], a: "C", e: "r_n ∝ n² → r₂ = 4r₀." },
        { q: "The kinetic energy (K) of an electron in a Bohr orbit is related to its potential energy (U) by:", o: ["K = U","K = −U","K = −U/2","K = −2U"], a: "C", e: "K = −U/2 (since U = 2E and K = −E)." }
      ]
    }
  }
  ,
  ch13: {
    title: "Ch 13 – Nuclei",
    sectionA: {
      title: "Section A – Nuclei (40 Qs)",
      questions: [
        { q: "Which of the following represents the α-decay of ᴬ_Z X?", o: ["ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂He","ᴬ_Z X → ᴬ⁻⁴_{Z+2} Y + ⁴₂He","ᴬ_Z X → ᴬ⁺⁴_{Z−2} Y + ⁴₂He","ᴬ_Z X → ᴬ⁺⁴_{Z+2} Y + ⁴₂He"], a: "A", e: "In α-decay, mass number decreases by 4 and atomic number by 2." },
        { q: "Which of the following is not a fundamental particle?", o: ["neutron","proton","α-particle","electron"], a: "C", e: "α-particle is a helium nucleus (composite), not fundamental." },
        { q: "The source of solar energy is:", o: ["nuclear fission","chemical reaction","annihilation of elementary particles","nuclear fusion"], a: "D", e: "Solar energy comes from nuclear fusion." },
        { q: "The least stable nucleus is:", o: ["⁴₂He","¹²₆C","¹⁶₈O","⁵⁶₂₆Fe"], a: "A", e: "As per book key: (A) ⁴He." },
        { q: "Atomic number decrease with the emission of α-particles from the nucleus by:", o: ["1","2","3","4"], a: "B", e: "α-emission reduces Z by 2." },
        { q: "Cathode rays are:", o: ["electrons","protons","neutrons","none of these"], a: "A", e: "Cathode rays are stream of electrons." },
        { q: "Density of nucleus is about:", o: ["2.29 × 10⁷ kg m⁻³","2.29 × 10⁻⁷ kg m⁻³","2.29 × 10¹⁷ kg m⁻³","2.29 × 10⁻¹⁷ kg m⁻³"], a: "C", e: "Nuclear density ≈ 2.29 × 10¹⁷ kg/m³." },
        { q: "Which of the relations is correct for radioactive atom?", o: ["Half life = Average life","Half life = 2 × Average life","Half life = 1.6931 Average life","Half life = 0.6931 average life"], a: "D", e: "As per book key: Half life = 0.6931 × average life." },
        { q: "β-rays are fast moving:", o: ["photons","protons","electrons","neutrons"], a: "C", e: "β-rays are fast moving electrons." },
        { q: "1 amu is equal to:", o: ["1.6 × 10⁻²⁷ kg","1.6 × 10²⁷ kg","1.6 × 10⁻³¹ kg","1.6 × 10⁻¹⁹ kg"], a: "A", e: "1 amu ≈ 1.66 × 10⁻²⁷ kg ≈ 1.6 × 10⁻²⁷ kg." },
        { q: "γ-rays are similar to:", o: ["α-rays","β-rays","cathode rays","X-rays"], a: "D", e: "Both γ-rays and X-rays are EM waves." },
        { q: "Which of the following is correct for radioactive element?", o: ["T_av = λ/0.6931","T_av = 1/λ","T_av = (0.6931)λ","T_av = 1/λ²"], a: "B", e: "Average life T_av = 1/λ." },
        { q: "Which of the following is not charged?", o: ["Photon","α-particle","β-particle","electron"], a: "A", e: "Photon is neutral." },
        { q: "The atomic number and mass number for a specimen are Z and A respectively. The number of neutrons in the atom will be:", o: ["A","Z","A + Z","A − Z"], a: "D", e: "Neutrons = A − Z." },
        { q: "The quantities, which remain conserved in a nuclear reaction—", o: ["Total charge","Angular momentum","Linear momentum","All of the above"], a: "D", e: "Charge, angular momentum and linear momentum all remain conserved." },
        { q: "Which one of following is charge less?", o: ["Alpha particle","Beta particle","Photon particle","Proton"], a: "A", e: "As per book answer key: (A)." },
        { q: "Time during which the amount of radioactive substance becomes half of its initial amount is called—", o: ["Average life","Half life","Decay constant","Time period"], a: "B", e: "Definition of half-life." },
        { q: "β-rays are deflected in:", o: ["gravitational field","only in magnetic field","only in electric field","both magnetic and electric field"], a: "D", e: "Charged β-particles deflect in both electric and magnetic fields." },
        { q: "Which one of the following has maximum penetrating power?", o: ["X-rays","Cathode rays","α-rays","γ-rays"], a: "D", e: "γ-rays have maximum penetrating power." },
        { q: "The number of neutrons in an atom of ²³⁰₉₀Th is:", o: ["90","140","230","320"], a: "B", e: "Neutrons = 230 − 90 = 140." },
        { q: "Statement-I: All nuclei are not a same size. Statement-II: The size of nucleus depends on atomic mass.", o: ["Both true, II correct explanation","Both true, II not correct","I true, II false","I false, II true"], a: "A", e: "As per book key: (A)." },
        { q: "Statement-I: Energy is released in nuclear fusion. Statement-II: Total binding energy of the product is less than total binding energy of reactants in nuclear reaction for nuclear fusion.", o: ["Both true, II correct explanation","Both true, II not correct","I true, II false","I false, II true"], a: "C", e: "As per book key: (C) I true, II false." },
        { q: "The relation between half-life time T₁/₂ and decay constant is:", o: ["T₁/₂ = 0.693/λ","T₁/₂ = λ/0.693","T₁/₂ = 0.693λ","T₁/₂ = 0.693λ²"], a: "A", e: "T₁/₂ = 0.693/λ." },
        { q: "Which of the following is correct for α-particle?", o: ["electron","electromagnetic radiation","helium nucleus","hydrogen nucleus"], a: "A", e: "As per book answer key: (A)." },
        { q: "Which of the following equations is correct?", o: ["²³⁸₉₂U → ²³⁴₉₀U + ⁴₂He","²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He","²³⁸₉₂U → ²³⁹₉₀Th + ⁴₂He","²³⁸₉₂U → ²⁴²₉₀Th + ⁴₂He"], a: "B", e: "α-decay of U-238 → Th-234 + He-4." },
        { q: "Which of the following relations is correct for mass and energy?", o: ["m = E","m² = E","mc² = E","m = √(E/2)"], a: "C", e: "Einstein's mass-energy relation: E = mc²." },
        { q: "X-rays are:", o: ["moving electron","moving positive ion","moving negative ion","electromagnetic waves"], a: "D", e: "X-rays are electromagnetic waves." },
        { q: "The nucleus of any atom is made up of:", o: ["proton","proton and electron","α-particle","proton and neutron"], a: "D", e: "Nucleus = protons + neutrons." },
        { q: "The unit of radioactivity is:", o: ["MeV","curie","a.m.u.","joule"], a: "B", e: "Curie (Ci) is the unit of radioactivity." },
        { q: "The half-life of a radioactive isotope (²¹⁰Bi) is 5 days. The fraction of the nuclei undecayed at the end of 20 days will be:", o: ["1/2","1/4","1/5","1/16"], a: "D", e: "20/5 = 4 half-lives → (1/2)⁴ = 1/16." },
        { q: "The function of moderator in nuclear reactor is to:", o: ["Slow the speed of neutrons","Fast the speed of neutrons","Slow the speed of electrons","Fast the speed of electrons"], a: "A", e: "Moderator slows down neutrons." },
        { q: "Half-life of radioactive substance is:", o: ["0.6931 × λ","log 10²/λ","0.6931/λ","Averageage/0.6931"], a: "C", e: "T₁/₂ = 0.6931/λ." },
        { q: "S.I. unit of decay constant is:", o: ["metre","hertz","per metre","metre²"], a: "D", e: "As per book answer key: (D)." },
        { q: "What is the main difference between isotopes of the same element?", o: ["Number of protons","Number of neutrons","Number of electrons","Atomic number"], a: "B", e: "Isotopes differ in number of neutrons." },
        { q: "Which one of the following is not a type of radioactive decay?", o: ["Alpha decay","Beta decay","Gamma decay","Muon decay"], a: "D", e: "Muon decay is not radioactive nuclear decay." },
        { q: "Equivalent energy of 1 amu is:", o: ["190 MeV","139 MeV","913 MeV","931 MeV"], a: "D", e: "1 amu ≈ 931 MeV." },
        { q: "The nuclear density is approximately:", o: ["independent of mass number","directly proportional to mass number","inversely proportional to mass number","directly proportional to A^(1/3)"], a: "A", e: "Nuclear density is nearly independent of mass number." },
        { q: "How many joules of energy will be released due to mass defect of 1 mg?", o: ["9 × 10⁹ J","3 × 10⁵ J","9 × 10¹⁰ J","3 × 10³ J"], a: "C", e: "E = mc² = 10⁻⁶ × (3×10⁸)² = 9 × 10¹⁰ J." },
        { q: "Which of the following are known as nucleons?", o: ["Only protons","Protons and electrons","Protons and neutrons","Neutrons and electrons"], a: "C", e: "Protons and neutrons together are called nucleons." },
        { q: "Radioactivity was discovered by:", o: ["Marie Curie","Pierre Curie","Ernest Rutherford","Henri Becquerel"], a: "D", e: "Henri Becquerel discovered radioactivity." }
      ]
    }
  }
  ,
  ch14: {
    title: "Ch 14 – Semiconductor Electronics",
    sectionA: {
      title: "Section A – Energy Bands / Semiconductor Device & Application (38 Qs)",
      questions: [
        { q: "Donor impurity atom has valency:", o: ["3","4","5","6"], a: "C", e: "Donor impurity is pentavalent (valency 5)." },
        { q: "A p-type semiconductor is:", o: ["positively charged","negatively charged","uncharged","uncharged at absolute zero temperature but charged at higher temperatures"], a: "C", e: "p-type semiconductor is electrically neutral (uncharged)." },
        { q: "Which of the following is correct?", o: ["(1100)₂ = (12)₁₀","(1001)₂ = (12)₁₀","(1111)₂ = (12)₁₀","(1011)₂ = (12)₁₀"], a: "A", e: "(1100)₂ = 8 + 4 = 12₁₀." },
        { q: "The decimal number of binary number (1001)₂ is:", o: ["(12)₁₀","(18)₁₀","(9)₁₀","(25)₁₀"], a: "C", e: "(1001)₂ = 8 + 1 = 9₁₀." },
        { q: "A semiconductor is cooled from T₁K to T₂K then its resistance will:", o: ["increase","decrease","remain constant","First decrease then increase"], a: "A", e: "On cooling semiconductor, resistance increases." },
        { q: "If the current constant for a transistor are α and β then:", o: ["αβ = 1","β > 1, α < 1","α = β","β < 1, α > 1"], a: "B", e: "For transistor: β > 1 and α < 1." },
        { q: "For n-type Germanium, impurity doped in Germanium is—", o: ["Trivalent","Tetravalent","Pentavalent","None of these"], a: "C", e: "n-type doping uses pentavalent impurity." },
        { q: "Diode is used as:", o: ["An amplifier","An oscillator","A rectifier","None of these"], a: "D", e: "Per book answer key: (D) None of these." },
        { q: "Boolean equation of NAND gate:", o: ["Y = (A·B)̄","Y = A + B","Y = A·B","Y = (A+B)̄"], a: "A", e: "NAND gate Boolean equation as per book key: (A)." },
        { q: "The majority current carrier in p-type semiconductor is:", o: ["electron","hole","photon","proton"], a: "B", e: "p-type majority carriers are holes." },
        { q: "Boolean expression for NOR gate is:", o: ["A + B = Y","A·B = Y","A·B̄ = Y","Y = (A+B)̄"], a: "D", e: "NOR gate Boolean expression as per book key: (D)." },
        { q: "With the increase of temperature, the resistance of a semiconductor:", o: ["increases","decreases","sometimes increases and sometimes decreases","remains unchanged"], a: "B", e: "Semiconductor resistance decreases with rise in temperature." },
        { q: "Write the decimal number 25 in binary:", o: ["(100)₂","(1001)₂","(11001)₂","(11011)₂"], a: "C", e: "25₁₀ = 11001₂." },
        { q: "The logic gate shown in figure (AND gate) is:", o: ["OR","NOR","NAND","AND"], a: "D", e: "The shown gate is AND gate." },
        { q: "In n-p-n transistor the relation between emitter current i_e, base current i_b and collector current i_c is:", o: ["i_e = i_b + i_c","i_b = i_e + i_c","i_c = i_e + i_b","i_b = i_e + i_c"], a: "A", e: "i_e = i_b + i_c." },
        { q: "Main gate (Basic gate) is:", o: ["AND, OR","AND, OR, NOT","OR, NOT","AND, OR, NOT"], a: "D", e: "Per book key: (D) AND, OR, NOT." },
        { q: "Binary number of decimal number (8)₁₀ is:", o: ["(1000)₂","(1001)₂","(111)₂","(110)₂"], a: "A", e: "8₁₀ = 1000₂." },
        { q: "Symbol of NAND gate is:", o: ["AND symbol","OR symbol","NOT symbol","NAND symbol"], a: "D", e: "As per book key: (D) NAND symbol." },
        { q: "The impurity element used for p-type semiconductor is:", o: ["Boron","Arsenic","Carbon","Phosphorus"], a: "A", e: "Boron is trivalent → p-type doping." },
        { q: "The symbol (→|) shown in the figure is the symbol of:", o: ["p-type","n-type","diode","transistor"], a: "A", e: "As per book answer key: (A)." },
        { q: "Unit of amplification factor of transistor is:", o: ["volt","ampere","ohm","no unit"], a: "D", e: "Amplification factor has no unit." },
        { q: "Which one of the following logic gates is universal logic gate?", o: ["OR","AND","NOT","NAND"], a: "D", e: "NAND is a universal logic gate." },
        { q: "The temperature coefficient of a semiconductor is:", o: ["Positive","Negative","Zero","Infinity"], a: "B", e: "Semiconductors have negative temperature coefficient of resistance." },
        { q: "P-N junction diode is used as:", o: ["an amplifier","an oscillator","a modulator","a rectifier"], a: "D", e: "p-n junction diode is used as rectifier." },
        { q: "Instrument used to increase input voltage/current is called:", o: ["oscillator","amplifier","diode","rectifier"], a: "B", e: "Amplifier increases voltage/current." },
        { q: "If in a logic gate output (Y) is obtained by the product of its both inputs (A·B), then the gate is:", o: ["AND","OR","NOR","NOT"], a: "A", e: "Y = A·B → AND gate." },
        { q: "The width of forbidden energy gap in the semiconductor is approximately:", o: ["1 eV","10 eV","100 eV","0.01 eV"], a: "A", e: "Semiconductor band gap ≈ 1 eV." },
        { q: "The equivalent number of decimal number 27 into binary number system will be:", o: ["(10011)₂","(10111)₂","(11001)₂","(11011)₂"], a: "D", e: "27₁₀ = 11011₂." },
        { q: "In full wave rectifier, if input frequency is 50 Hz, then output frequency will be:", o: ["25 Hz","50 Hz","100 Hz","200 Hz"], a: "C", e: "Full-wave rectifier doubles frequency → 100 Hz." },
        { q: "When boron is mixed as impurity in silicon, then resultant matter is:", o: ["n-type semiconductor","p-type semiconductor","n-type conductor","p-type conductor"], a: "B", e: "Boron (trivalent) → p-type semiconductor." },
        { q: "In n-type semiconductor the minority charge carrier is/are:", o: ["electrons","holes","electron and hole","none of these"], a: "B", e: "In n-type, minority carriers are holes." },
        { q: "Which logic gate's output is true only if the inputs are different?", o: ["OR gate","AND gate","NOT gate","XOR gate"], a: "D", e: "XOR outputs true when inputs differ." },
        { q: "Reverse biased diode is:", o: ["Zener diode","LED","Photodiode","Both (A) and (C)"], a: "D", e: "Zener diode and photodiode operate in reverse bias." },
        { q: "In a transistor:", o: ["concentration of impurities in the collector is minimum","concentration of impurities in the emitter is minimum","concentration of impurities in the base is minimum","concentrations of impurities in all the three regions are same"], a: "C", e: "Base has minimum impurity concentration (lightly doped)." },
        { q: "Semiconductor is damaged by the strong current due to:", o: ["lack of free electrons","excess of protons","excess of electrons","excess of neutrons"], a: "C", e: "Per book answer key: (C) excess of electrons." },
        { q: "The valency of impurity element to convert a germanium crystal into a p-type semiconductor is:", o: ["2","3","4","5"], a: "B", e: "Trivalent (valency 3) impurity gives p-type." },
        { q: "In a half-wave rectifier, if the input frequency is 50 Hz, then output frequency will be:", o: ["25 Hz","100 Hz","0 Hz","50 Hz"], a: "D", e: "Half-wave rectifier output frequency = 50 Hz." },
        { q: "Which device is used as a voltage regulator?", o: ["Transistor","Transformer","Zener diode","Photodiode"], a: "C", e: "Zener diode is used as voltage regulator." }
      ]
    }
  }
  ,
  ch15: {
    title: "Ch 15 – Communication Systems",
    sectionA: {
      title: "Section A – Element of Communication System (10 Qs)",
      questions: [
        { q: "Which of the following unit is correct to measure attenuation?", o: ["decibel","ohm","ampere","volt"], a: "A", e: "Attenuation is measured in decibel (dB)." },
        { q: "Meaning of 'FAX' is:", o: ["Full Access Transmission","Facsimile Telegraphy","Factual Auto Access","Feed Auto Exchange"], a: "B", e: "FAX stands for Facsimile Telegraphy." },
        { q: "The height of a T.V. transmission tower at any place on the surface of the earth is 245 m. The maximum distance up to which transmission of tower will reach is:", o: ["245 m","245 km","56 km","112 km"], a: "C", e: "d = √(2Rh) = √(2 × 6400 × 0.245) ≈ 56 km." },
        { q: "Optical fiber communication is based on which of the following phenomena?", o: ["Total internal reflection","Scattering","Reflection","Interference"], a: "A", e: "Optical fibre works on the principle of total internal reflection." },
        { q: "Which frequency range is used for T.V. transmission?", o: ["30 Hz – 300 Hz","30 KHz – 300 KHz","30 MHz – 300 MHz","30 GHz – 300 GHz"], a: "C", e: "TV transmission uses VHF/UHF range: 30 MHz – 300 MHz." },
        { q: "Distance of communication satellite from the surface of the earth is:", o: ["36000 km","36000 mile","3600 km","36000 metre"], a: "A", e: "Geostationary satellite orbit ≈ 36000 km above Earth's surface." },
        { q: "Attenuation is measured in:", o: ["ohm","decibel","mho","siemen"], a: "B", e: "Measured in decibel (dB)." },
        { q: "What type of wave is used in fibre optic communication?", o: ["Sound waves","Electromagnetic waves","Seismic waves","Mechanical waves"], a: "B", e: "Fibre optics uses electromagnetic (light) waves." },
        { q: "In a communication system, a repeater is:", o: ["a receiver","a transmitter","a combination of a receiver and transmitter","none of these"], a: "C", e: "Repeater receives, amplifies/regenerates, and retransmits the signal." },
        { q: "The example of a broadcast mode of communication is:", o: ["radio","telephone","television","both (A) and (C)"], a: "D", e: "Both radio and television are broadcast modes." }
      ]
    },
    sectionB: {
      title: "Section B – Modulation (5 Qs)",
      questions: [
        { q: "The modulation index in amplitude modulation is:", o: ["Always zero","Between 0 and 1","Between 1 and ∞","none of these"], a: "B", e: "For practical AM, modulation index μ lies between 0 and 1." },
        { q: "Waves of UHF frequency are generally transmitted as:", o: ["ground waves","sky waves","surface waves","space waves"], a: "D", e: "UHF waves propagate through space waves (line-of-sight)." },
        { q: "LASER action needs:", o: ["High temperature","Semiconductor","High pressure","Number inversion"], a: "D", e: "LASER requires population inversion (printed as 'Number inversion' in book)." },
        { q: "The device which works of both modulation and demodulation is called:", o: ["Laser","Radar","Modem","Fax"], a: "C", e: "Modem = Modulator + Demodulator." },
        { q: "'World Wide Web' was invented by:", o: ["Tim Berner-Lee","John Logie Baird","Alexander Bain","G. Marconi"], a: "A", e: "Tim Berners-Lee invented the World Wide Web." }
      ]
    }
  }
};
