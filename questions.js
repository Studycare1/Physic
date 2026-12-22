// questions.js — Studycare English Champion 2026
// Class 12 Physics — Ch 1: Electric Charges & Fields
// Sections: objective (MCQ) + descriptive (Short/Long)

const subjectData = {
  physics: {
    title: "Physics",
    icon: "⚛️",
    chapters: {
      ch1: {
        title: "Ch 1 – Electric Charges & Fields",
        questions: [
          // ===== SECTION A: OBJECTIVE =====
          { q: "The value of 1/(4πε₀) is:", o: ["9 × 10⁹ Nm² C⁻²","9 × 10⁻⁹ Nm² C⁻²","9 × 10¹² Nm² C⁻²","9 × 10⁻¹² Nm² C⁻²"], a: "A", e: "1/(4πε₀) = 9 × 10⁹ Nm² C⁻²." },
          { q: "Which relation is correct?", o: ["E⃗ = F⃗/q","E⃗ = qF⃗","E⃗ = q/F⃗","E⃗ = (1/4πε₀)(q/F⃗)"], a: "A", e: "E = F/q." },
          { q: "SI unit of electric dipole moment is:", o: ["cm","cm²","cm⁻¹","cm⁻²"], a: "A", e: "p = q·2a → C·m (book printing error)." },
          { q: "Relative permittivity (εᵣ) of a medium is:", o: ["ε/ε₀","ε × ε₀","ε + ε₀","ε − ε₀"], a: "A", e: "εᵣ = ε/ε₀." },
          { q: "Surface density of charge is equal to:", o: ["Total charge × Total area","Total charge / Total area","Total charge / Total volume","Total charge × Total volume"], a: "B", e: "σ = Q/A." },
          { q: "The dielectric constant of water is:", o: ["80","60","1","42.5"], a: "A", e: "Water has εᵣ ≈ 80." },
          { q: "Force acting on a charged particle in electric field is:", o: ["qE","q/E","E/q","√(qE)"], a: "A", e: "F = qE." },
          { q: "Which value of n is not possible in Q = ne?", o: ["4","8","4.2","100"], a: "C", e: "n must be integer." },
          { q: "The value of εᵣ in air is:", o: ["zero","infinity","1","9 × 10⁹"], a: "C", e: "εᵣ(air) ≈ 1." },
          { q: "Dimension of charge is:", o: ["AT","AT⁻¹","A⁻¹T","AT²"], a: "A", e: "Q = It → [AT]." },
          { q: "Which of the following has unit metre?", o: ["electric flux","electric potential","electric capacity","electric field"], a: "D", e: "Dipole moment has C·m → contains metre. (Answer key: D)" },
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
          { q: "S.I. unit of electric intensity is:", o: ["NC","N/C","N·C²","N/C²"], a: "B", e: "E → N/C." },
          { q: "Charge q at centre between two charges Q is in equilibrium if q =", o: ["Q/2","−Q/4","−4Q","+Q/4"], a: "B", e: "q = −Q/4." },
          { q: "Ratio of electric to gravitational force between two charges is order of:", o: ["10⁴²","10³⁹","10³⁶","1"], a: "A", e: "≈ 10⁴² (Answer key: A)" },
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
          { q: "Equal σ on two spheres — ratio of E on surfaces:", o: ["r₁/r₂","r₁²/r₂²","r₂²/r₁²","1:1"], a: "D", e: "E = σ/ε₀ → same σ → equal E." },

          // ===== SECTION B: GAUSS'S THEOREM (OBJECTIVE) =====
          { q: "S.I. unit of electric flux is:", o: ["ohm-metre","ampere-metre","volt-metre","(volt)(metre)⁻¹"], a: "C", e: "Electric flux unit = V·m." },
          { q: "If +q charge is inside a spherical surface, total flux from whole surface will be:", o: ["q × ε₀","q/ε₀","ε₀/q","q²/ε₀"], a: "B", e: "Gauss's law: Φ = q/ε₀." },
          { q: "Electric field near infinite thin sheet of charged conductor is:", o: ["ε₀σ","σ/ε₀","σ/(2ε₀)","½σε₀"], a: "B", e: "For conductor sheet, E = σ/ε₀." },
          { q: "Electrical intensity inside a charged hollow sphere is:", o: ["E₀σ","σ/E₀","zero","E₀/2"], a: "C", e: "Inside hollow conductor → E = 0." },
          { q: "Electric flux over a sphere charged with 10 μC is:", o: ["36π × 10⁴ Nm²/C","36π × 10⁻⁴ Nm²/C","36π × 10⁶ Nm²/C","36π × 10⁴ Nm⁻⁶/C"], a: "A", e: "Φ = q/ε₀ ≈ 36π × 10⁴ Nm²/C." },
          { q: "Total flux from stationary unit positive charge in air is:", o: ["ε₀","(ε₀)⁻¹","4πε₀","(4πε₀)⁻¹"], a: "B", e: "Φ = 1/ε₀." },
          { q: "n electric dipoles inside a closed surface. Total flux will be:", o: ["q/ε₀","2q/ε₀","nq/ε₀","zero"], a: "D", e: "Dipole has net zero charge → flux zero." },
          { q: "Gauss's law: flux through closed surface is:", o: ["proportional to charge enclosed","inversely proportional","zero","proportional to q²"], a: "A", e: "Φ = q/ε₀." },
          { q: "S.I. unit of electric flux is:", o: ["Vm","Vm²","Jm","NC⁻¹"], a: "B", e: "As per answer key: Vm²." }
        ],

        // ===== DESCRIPTIVE (Short + Long) =====
        descriptive: [
          { q: "Define volume density of charge. Write its S.I. unit.", type: "Short", ans: "Volume charge density (ρ) is the charge per unit volume: ρ = q/V. S.I. unit: coulomb per metre³ (C/m³)." },
          { q: "What do you mean by intensity of electric field?", type: "Short", ans: "Electric field intensity at a point is the force experienced per unit positive charge placed at that point: E = F/q. Unit: N/C or V/m. It is a vector." },
          { q: "What is the principle of conservation of charge?", type: "Short", ans: "The total electric charge of an isolated system remains constant. Charge can neither be created nor destroyed; it can only be transferred from one body to another." },
          { q: "Draw lines of force of electric field due to a system of two equal point charges.", type: "Short", ans: "For two equal positive charges, field lines radiate outward and repel each other; the pattern is symmetric with a neutral point at the midpoint. For equal and opposite charges (dipole), lines go from + to −." },
          { q: "Define dielectric strength and relative permittivity.", type: "Short", ans: "Dielectric strength: maximum electric field a dielectric can withstand without breakdown. Relative permittivity (εᵣ): ratio of permittivity of medium to that of free space, εᵣ = ε/ε₀." },
          { q: "Define electric dipole moment and write its SI unit.", type: "Short", ans: "Electric dipole moment is the product of magnitude of either charge and the separation between them: p = q × 2a. It is a vector directed from −q to +q. S.I. unit: coulomb-metre (C·m)." },
          { q: "Why do electric lines of force never intersect each other? Can two equipotential surfaces intersect?", type: "Short", ans: "If two field lines intersected, the electric field at that point would have two directions — impossible. Two equipotential surfaces cannot intersect because at the point of intersection the potential would have two different values." },
          { q: "Define electric field intensity in a current carrying conductor and Equipotential Surface.", type: "Short", ans: "Electric field intensity: force per unit charge (E = F/q). Equipotential surface: a surface on which every point has the same electric potential; no work is done in moving a charge along it." },
          { q: "Write two basic properties of electric charge.", type: "Short", ans: "(1) Quantisation: charge exists in integral multiples of e (1.6×10⁻¹⁹ C). (2) Conservation: total charge of an isolated system is constant. Also: additivity and invariance." },
          { q: "A sphere of radius 5 cm has a charge of 31.41 μC. Calculate the surface density of charge.", type: "Short", ans: "Surface area A = 4πr² = 4π(0.05)² = 0.0314 m². σ = Q/A = 31.41×10⁻⁶ / 0.0314 ≈ 1.0 × 10⁻³ C/m²." },
          { q: "Define intensity of electric field at any point. Write down its S.I. unit.", type: "Short", ans: "E = F/q (force per unit positive charge). S.I. unit: newton per coulomb (N/C) or volt per metre (V/m)." },
          { q: "10¹⁹ electrons are placed on an uncharged body. Calculate the charge produced on the body.", type: "Short", ans: "Q = ne = 10¹⁹ × 1.6×10⁻¹⁹ = 1.6 C. Since electrons are negative, charge = −1.6 C." },
          { q: "An electric dipole is held in a uniform electric field. The dipole is aligned parallel to electric field. Find the work done in rotating it through 180°.", type: "Short", ans: "W = pE(cosθ₁ − cosθ₂) = pE(cos0° − cos180°) = pE(1 − (−1)) = 2pE." },
          { q: "Define electric field intensity. Derive an expression for electric field intensity at a point situated on the axis of electric dipole.", type: "Long", ans: "E = F/q. On the axis of a dipole (charges +q, −q separated by 2a): E_axial = (1/4πε₀) · 2pr/(r² − a²)². For r >> a, E ≈ (1/4πε₀) · 2p/r³, directed along p." },
          { q: "Derive an expression for the torque experienced by electric dipole in external electric field.", type: "Long", ans: "Forces on +q and −q are qE and −qE. Torque τ = qE(2a sinθ) = pE sinθ. Vector form: τ = p⃗ × E⃗. Maximum at θ = 90°, zero at θ = 0° or 180°." },
          { q: "Two pith balls of mass 0.2 g each are suspended by two nylon strings of length 50 cm each. They are charged with equal charge. If they come to rest after repulsion at a distance of 4 cm, find the charge on each ball.", type: "Long", ans: "At equilibrium: F_e = mg tanθ. θ ≈ (2 cm)/(50 cm) = 0.04 rad → tanθ ≈ 0.04. F_e = 0.2×10⁻³ × 9.8 × 0.04 ≈ 7.84×10⁻⁵ N. Also F_e = (1/4πε₀)q²/r² → q² = F_e r² / (9×10⁹) → q ≈ 1.2 × 10⁻⁹ C." },
          { q: "Define electric flux. Write its SI unit.", type: "Short", ans: "Electric flux through a surface is the number of electric field lines passing normally through it: Φ = E·A cosθ. S.I. unit: volt-metre (V·m) or N·m²/C." },
          { q: "(i) Write down unit and dimension of permittivity of free space. (ii) A Gaussian surface contains charges (−q), (+2q), (−q). Evaluate net electric flux.", type: "Short", ans: "(i) Unit: F/m (or C²N⁻¹m⁻²); dimension: [M⁻¹L⁻³T⁴A²]. (ii) q_net = −q + 2q − q = 0 → Φ = 0." },
          { q: "An electric dipole of dipole moment 2 × 10⁻⁶ C·m is kept inside a closed surface. What will be the net flux coming out from the surface?", type: "Short", ans: "Net charge of a dipole = 0. By Gauss's law, Φ = q_net/ε₀ = 0." },
          { q: "Deduce Coulomb's Law from Gauss's law.", type: "Long", ans: "Take a point charge q. Choose a spherical Gaussian surface of radius r. By symmetry E is radial and constant: Φ = E·4πr² = q/ε₀ → E = q/(4πε₀r²). Force on another charge q₀: F = q₀E = (1/4πε₀) qq₀/r² — Coulomb's law." },
          { q: "Apply Gauss theorem to find the electric field near a charged conductor.", type: "Long", ans: "For a charged conductor with surface charge density σ, choose a small Gaussian pillbox straddling the surface. Flux through the outer face = EA, inner face = 0 (E = 0 inside). EA = σA/ε₀ → E = σ/ε₀, directed normal to the surface." },
          { q: "Define electric flux. State and prove Gauss's theorem.", type: "Long", ans: "Electric flux Φ = ∮E⃗·dA⃗. Gauss's theorem: total flux through a closed surface = q_enclosed/ε₀. Proof: For a point charge q at centre of sphere, Φ = E·4πr² = (1/4πε₀)(q/r²)·4πr² = q/ε₀. Holds for any closed surface (by solid-angle argument)." },
          { q: "State and prove Gauss's theorem in electrostatics. Calculate electric field intensity at a point outside a hollow uniformly charged sphere.", type: "Long", ans: "Statement: Φ = q_enclosed/ε₀. Proof as above. For a hollow sphere of radius R with charge q, at external point r > R: E·4πr² = q/ε₀ → E = q/(4πε₀r²). Inside (r < R): q_enclosed = 0 → E = 0." }
        ]
      }
    }
  }
};
