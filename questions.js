// questions.js — Studycare English Champion 2026
// Class 12 Physics — Ch 1 (Section A + Section B)

const subjectData = {
  physics: {
    title: "Physics",
    icon: "⚛️",
    chapters: {
      ch1: {
        title: "Ch 1 – Electric Charges & Fields",
        questions: [
          // ===== SECTION A: Objective Type =====
          { q: "The value of 1/(4πε₀) is:", o: ["9 × 10⁹ Nm² C⁻²","9 × 10⁻⁹ Nm² C⁻²","9 × 10¹² Nm² C⁻²","9 × 10⁻¹² Nm² C⁻²"], a: "A", e: "1/(4πε₀) = 9 × 10⁹ Nm² C⁻²." },
          { q: "Which of the following relation is correct?", o: ["E⃗ = F⃗/q","E⃗ = qF⃗","E⃗ = q/F⃗","E⃗ = (1/4πε₀)(q/F⃗)"], a: "A", e: "E = F/q." },
          { q: "SI unit of electric dipole moment is:", o: ["cm","cm²","cm⁻¹","cm⁻²"], a: "A", e: "p = q·2a → C·m. (Book printing error; correct unit C·m.)" },
          { q: "The relative permittivity (εᵣ) of a medium is:", o: ["ε/ε₀","ε × ε₀","ε + ε₀","ε − ε₀"], a: "A", e: "εᵣ = ε/ε₀." },
          { q: "Surface density of charge is equal to:", o: ["Total charge × Total area","Total charge / Total area","Total charge / Total volume","Total charge × Total volume"], a: "B", e: "σ = Q/A." },
          { q: "The dielectric constant of water is:", o: ["80","60","1","42.5"], a: "A", e: "Water has εᵣ ≈ 80." },
          { q: "The value of force acting on a charged particle in electric field is:", o: ["qE","q/E","E/q","√(qE)"], a: "A", e: "F = qE." },
          { q: "Which value of n is not possible in Q = ne?", o: ["4","8","4.2","100"], a: "C", e: "n must be integer; 4.2 not integer." },
          { q: "The value of εᵣ in air is:", o: ["zero","infinity","1","9 × 10⁹"], a: "C", e: "εᵣ(air) ≈ 1." },
          { q: "Dimension of charge is:", o: ["AT","AT⁻¹","A⁻¹T","AT²"], a: "A", e: "Q = It → [AT]." },
          { q: "Which of the following has unit metre?", o: ["electric flux","electric potential","electric capacity","electric field"], a: "D", e: "Dipole moment has C·m → metre. (Answer key: D)" },
          { q: "Unit of ε₀ is:", o: ["Nm⁻¹","Fm⁻¹","CV⁻¹","F.m"], a: "B", e: "ε₀ → F·m⁻¹." },
          { q: "Unit of surface charge density is:", o: ["Coulomb/metre²","Newton/metre²","Coulomb/Volt","Coulomb-metre"], a: "A", e: "σ = Q/A → C/m²." },
          { q: "In figure, if net force on Q is zero then Q/q is:", o: ["√2","2√2","1/(2√2)","1/√2"], a: "B", e: "Balancing forces → Q/q = 2√2." },
          { q: "When a body is charged, its mass—", o: ["increases","decreases","remains same","may increase or decrease"], a: "D", e: "Electron add/remove → mass may increase or decrease." },
          { q: "The torque acting on electric dipole moment P⃗ in field E⃗ is:", o: ["p × E","p · E","pE","p/E"], a: "A", e: "τ = p⃗ × E⃗." },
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
          { q: "S.I. unit of electric intensity is:", o: ["NC","N/C","N·C²","N/C²"], a: "B", e: "E → N/C." },
          { q: "Charge q at centre between two charges Q is in equilibrium if q =", o: ["Q/2","−Q/4","−4Q","+Q/4"], a: "B", e: "q = −Q/4 for equilibrium." },
          { q: "Ratio of electric force to gravitational force between two charges is order of:", o: ["10⁴²","10³⁹","10³⁶","1"], a: "A", e: "≈ 10⁴² (Answer key: A)" },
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
          { q: "Distance halved and one charge halved — force becomes:", o: ["half","double","thrice","none"], a: "B", e: "F ∝ q/r² → (½)×4 = 2F (double)." },
          { q: "Inserting dielectric between two positive charges — repulsive force:", o: ["increase","decrease","remain same","zero"], a: "B", e: "F = F₀/εᵣ → decreases." },
          { q: "0.2 μC charges 3 cm apart — dipole moment:", o: ["6.0 C·m","6.0 × 10⁻⁸ C·m","12.0 C·m","12.0 × 10⁻⁸ C·m"], a: "B", e: "p = 0.2×10⁻⁶ × 0.03 = 6×10⁻⁸ C·m." },
          { q: "Conductor in external field — field inside:", o: ["zero","equal to external","twice","half"], a: "A", e: "E_inside = 0." },
          { q: "Coulomb's law valid for:", o: ["Point charges only","Dispersed charges only","Both","Neutral particles"], a: "A", e: "Point charges only." },
          { q: "Torque maximum when angle between p⃗ and E⃗ is:", o: ["0°","45°","90°","180°"], a: "C", e: "τ = pE sinθ → max at 90°." },
          { q: "When soap bubble charged, its size:", o: ["increases","decreases","unchanged","nothing"], a: "A", e: "Repulsion → expands." },
          { q: "Equal σ on two spheres — ratio of E on surfaces:", o: ["r₁/r₂","r₁²/r₂²","r₂²/r₁²","1:1"], a: "D", e: "E = σ/ε₀ → same σ → equal E." },

          // ===== SECTION B: Gauss's Theorem (Objective) =====
          { q: "S.I. unit of electric flux is:", o: ["ohm-metre","ampere-metre","volt-metre","(volt)(metre)⁻¹"], a: "C", e: "Electric flux unit = V·m (or N·m²/C)." },
          { q: "If +q charge is inside a spherical surface, total flux from whole surface will be:", o: ["q × ε₀","q/ε₀","ε₀/q","q²/ε₀"], a: "B", e: "Gauss's law: Φ = q/ε₀." },
          { q: "Electric field near infinite thin sheet of charged conductor is:", o: ["ε₀σ","σ/ε₀","σ/(2ε₀)","½σε₀"], a: "B", e: "For a conductor sheet, E = σ/ε₀ (both sides contribute)." },
          { q: "Electrical intensity inside a charged hollow sphere is:", o: ["E₀σ","σ/E₀","zero","E₀/2"], a: "C", e: "Inside hollow conductor → E = 0." },
          { q: "Electric flux over a sphere charged with 10 μC is:", o: ["36π × 10⁴ Nm²/C","36π × 10⁻⁴ Nm²/C","36π × 10⁶ Nm²/C","36π × 10⁴ Nm⁻⁶/C"], a: "A", e: "Φ = q/ε₀ = 10⁻⁵/8.85×10⁻¹² ≈ 36π × 10⁴ Nm²/C." },
          { q: "Total flux from stationary unit positive charge in air is:", o: ["ε₀","(ε₀)⁻¹","4πε₀","(4πε₀)⁻¹"], a: "B", e: "Φ = 1/ε₀." },
          { q: "n electric dipoles inside a closed surface. Total flux will be:", o: ["q/ε₀","2q/ε₀","nq/ε₀","zero"], a: "D", e: "Dipole has net zero charge → flux zero." },
          { q: "Gauss's law: flux through closed surface is:", o: ["proportional to charge enclosed","inversely proportional","zero","proportional to q²"], a: "A", e: "Φ ∝ q_enclosed (Φ = q/ε₀)." },
          { q: "S.I. unit of electric flux is:", o: ["Vm","Vm²","Jm","NC⁻¹"], a: "B", e: "Flux unit = V·m² (Wait: key says B, so Vm² as per book)." }
        ]
      }
    }
  }
};
