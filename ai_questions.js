// ai_questions.js — Studycare Physics Champion 2026
// AI Analysis-Based Important Questions

const aiData = {
  "ch1": {
    "title": "Ch 1 – Electric Charges & Fields",
    "questions": [
      {
        "q": "Force between two point charges in vacuum is F. If the medium of dielectric constant K is introduced, force becomes:",
        "o": [
          "KF",
          "F/K",
          "F/K²",
          "K²F"
        ],
        "a": "B",
        "e": "F_medium = F_vacuum / K."
      },
      {
        "q": "Two identical charges separated by distance r repel with force F. If each charge is doubled and distance halved, new force is:",
        "o": [
          "4F",
          "8F",
          "16F",
          "32F"
        ],
        "a": "C",
        "e": "F ∝ q²/r² → (2²)/(1/2)² = 4×4 = 16F."
      },
      {
        "q": "Coulomb force between two electrons placed 1 m apart is about:",
        "o": [
          "2.3 × 10⁻²⁸ N",
          "2.3 × 10⁻¹⁹ N",
          "9 × 10⁹ N",
          "1.6 × 10⁻¹⁹ N"
        ],
        "a": "A",
        "e": "F = k e²/r² ≈ 9×10⁹ × (1.6×10⁻¹⁹)² ≈ 2.3×10⁻²⁸ N."
      },
      {
        "q": "The ratio of electrostatic force to gravitational force between two protons is of order:",
        "o": [
          "10³⁶",
          "10²⁰",
          "10¹⁰",
          "10⁻³⁶"
        ],
        "a": "A",
        "e": "F_e/F_g ≈ 10³⁶ for protons."
      },
      {
        "q": "Three charges q, q, −q are placed at vertices of an equilateral triangle of side a. Net force on −q is:",
        "o": [
          "kq²/a²",
          "√3 kq²/a²",
          "2kq²/a²",
          "zero"
        ],
        "a": "B",
        "e": "Two equal forces at 60° → resultant √3 kq²/a²."
      },
      {
        "q": "Two equal charges +q are placed at ±a on x-axis. Electric field at point (0, x) on perpendicular bisector is:",
        "o": [
          "2kqx/(x²+a²)^(3/2)",
          "kqx/(x²+a²)",
          "2kq/(x²+a²)",
          "zero"
        ],
        "a": "A",
        "e": "E = 2kqx/(x²+a²)^(3/2), directed away from axis for positive charges."
      },
      {
        "q": "Electric field due to an infinite straight line charge of linear density λ at distance r is:",
        "o": [
          "λ/(4πε₀r)",
          "λ/(2πε₀r)",
          "2λ/(πε₀r)",
          "λr/(2πε₀)"
        ],
        "a": "B",
        "e": "E = λ/(2πε₀r)."
      },
      {
        "q": "Electric field due to an infinite non-conducting sheet of surface charge density σ is:",
        "o": [
          "σ/ε₀",
          "σ/(2ε₀)",
          "2σ/ε₀",
          "zero"
        ],
        "a": "B",
        "e": "E = σ/(2ε₀) for non-conducting sheet."
      },
      {
        "q": "Two infinite parallel sheets have charges +σ and −σ. Electric field between them and outside respectively are:",
        "o": [
          "σ/ε₀ and σ/ε₀",
          "σ/ε₀ and zero",
          "σ/2ε₀ and zero",
          "zero and σ/ε₀"
        ],
        "a": "B",
        "e": "Between: σ/ε₀; outside fields cancel → 0."
      },
      {
        "q": "Electric field inside a uniformly charged non-conducting solid sphere (radius R, total Q) at distance r<R from centre is:",
        "o": [
          "kQ/r²",
          "kQr/R³",
          "kQ/R²",
          "zero"
        ],
        "a": "B",
        "e": "E = kQr/R³ (∝ r inside)."
      },
      {
        "q": "Electric field outside a uniformly charged sphere of radius R and charge Q at distance r>R is:",
        "o": [
          "kQr/R³",
          "kQ/r²",
          "kQ/R²",
          "zero"
        ],
        "a": "B",
        "e": "Behaves like point charge at centre → kQ/r²."
      },
      {
        "q": "Electric potential at the centre of a uniformly charged ring of radius R and charge Q is:",
        "o": [
          "zero",
          "kQ/R",
          "kQ/R²",
          "kQ/2R"
        ],
        "a": "B",
        "e": "V = kQ/R at centre of ring."
      },
      {
        "q": "Electric field at the centre of a uniformly charged ring is:",
        "o": [
          "zero",
          "kQ/R²",
          "kQ/R",
          "maximum"
        ],
        "a": "A",
        "e": "By symmetry, fields cancel at centre → 0."
      },
      {
        "q": "Electric field on the axis of a ring of radius R, charge Q at distance x from centre is:",
        "o": [
          "kQx/(R²+x²)^(3/2)",
          "kQ/(R²+x²)",
          "kQx/(R+x)²",
          "kQ/R²"
        ],
        "a": "A",
        "e": "E_axis = kQx/(R²+x²)^(3/2)."
      },
      {
        "q": "A closed surface encloses charges +2q and −q. Net electric flux through surface is:",
        "o": [
          "3q/ε₀",
          "q/ε₀",
          "q/2ε₀",
          "zero"
        ],
        "a": "B",
        "e": "Φ = q_net/ε₀ = q/ε₀."
      },
      {
        "q": "A uniform electric field E passes parallel to the axis of a hemisphere of radius R. Flux through curved surface is:",
        "o": [
          "zero",
          "πR²E",
          "2πR²E",
          "E/πR²"
        ],
        "a": "B",
        "e": "Flux through hemisphere equals through circular base = πR²E."
      },
      {
        "q": "A square plate of side a is placed perpendicular to uniform field E. Flux through it is:",
        "o": [
          "Ea",
          "Ea²",
          "E/a²",
          "zero"
        ],
        "a": "B",
        "e": "Φ = EA = Ea²."
      },
      {
        "q": "A charge q is placed at centre of a cube. Flux through one face is:",
        "o": [
          "q/ε₀",
          "q/6ε₀",
          "q/3ε₀",
          "q/8ε₀"
        ],
        "a": "B",
        "e": "By symmetry, total q/ε₀ divides equally among 6 faces."
      },
      {
        "q": "A charge q is placed at a corner of a cube. Flux through the face opposite to that corner is:",
        "o": [
          "q/ε₀",
          "q/8ε₀",
          "q/24ε₀",
          "zero"
        ],
        "a": "C",
        "e": "Corner charge shared by 8 cubes; opposite face gets q/(8×3ε₀)=q/24ε₀."
      },
      {
        "q": "A charge q is placed at the centre of an edge of a cube. Total flux through the cube is:",
        "o": [
          "q/ε₀",
          "q/2ε₀",
          "q/4ε₀",
          "q/8ε₀"
        ],
        "a": "C",
        "e": "Edge centre shared by 4 cubes → q/(4ε₀)."
      },
      {
        "q": "Gauss's law is valid for a closed surface of:",
        "o": [
          "spherical shape only",
          "any arbitrary shape",
          "cubical shape only",
          "plane surface only"
        ],
        "a": "B",
        "e": "Gauss's law holds for any closed surface shape."
      },
      {
        "q": "A uniform electric field E exists in a region. Net electric flux through any closed surface in that region is:",
        "o": [
          "EA",
          "E/A",
          "zero",
          "infinite"
        ],
        "a": "C",
        "e": "No net charge enclosed → flux zero for uniform field."
      },
      {
        "q": "An electric dipole has charges +2 μC and −2 μC separated by 4 cm. Its dipole moment is:",
        "o": [
          "8 × 10⁻⁸ C·m",
          "4 × 10⁻⁸ C·m",
          "2 × 10⁻⁸ C·m",
          "8 × 10⁻⁶ C·m"
        ],
        "a": "A",
        "e": "p = qd = 2×10⁻⁶ × 0.04 = 8×10⁻⁸ C·m."
      },
      {
        "q": "For a short electric dipole, electric field on its axial line at distance r (r>>a) is:",
        "o": [
          "kp/r³",
          "2kp/r³",
          "kp/2r³",
          "zero"
        ],
        "a": "B",
        "e": "E_axial = 2kp/r³."
      },
      {
        "q": "Electric field at a point on equatorial line of a short dipole at distance r is:",
        "o": [
          "kp/r³",
          "2kp/r³",
          "kp/r²",
          "zero"
        ],
        "a": "A",
        "e": "E_eq = kp/r³."
      },
      {
        "q": "Ratio of electric field on axial line to equatorial line of a short dipole at same distance is:",
        "o": [
          "1:2",
          "2:1",
          "1:1",
          "1:4"
        ],
        "a": "B",
        "e": "E_axial : E_eq = 2:1."
      },
      {
        "q": "Electric potential on axial line of a short dipole is:",
        "o": [
          "zero",
          "kp/r²",
          "2kp/r²",
          "kp/r³"
        ],
        "a": "B",
        "e": "V_axial = kp/r²; V_equatorial = 0."
      },
      {
        "q": "Torque on an electric dipole placed perpendicular to uniform electric field is:",
        "o": [
          "zero",
          "pE",
          "pE/2",
          "2pE"
        ],
        "a": "B",
        "e": "τ = pE sin90° = pE."
      },
      {
        "q": "Potential energy of a dipole in uniform field is maximum when angle between p⃗ and E⃗ is:",
        "o": [
          "0°",
          "90°",
          "180°",
          "45°"
        ],
        "a": "C",
        "e": "U = −pE cosθ; max (+pE) at θ=180°."
      },
      {
        "q": "Work done in rotating a dipole from stable equilibrium (θ=0°) to unstable equilibrium (θ=180°) is:",
        "o": [
          "pE",
          "2pE",
          "zero",
          "pE/2"
        ],
        "a": "B",
        "e": "W = pE(1−cos180°) = 2pE."
      },
      {
        "q": "Net force on an electric dipole placed in a uniform electric field is:",
        "o": [
          "zero",
          "pE",
          "2pE",
          "qE"
        ],
        "a": "A",
        "e": "Equal and opposite forces cancel → net force 0."
      },
      {
        "q": "Two equal positive point charges are placed at some separation. The electric field at midpoint is:",
        "o": [
          "maximum",
          "zero",
          "kq/r²",
          "2kq/r²"
        ],
        "a": "B",
        "e": "Fields equal and opposite → cancel at midpoint."
      },
      {
        "q": "In electrostatics, electric field lines can:",
        "o": [
          "form closed loops",
          "never form closed loops",
          "intersect each other",
          "start from negative charge and end at positive"
        ],
        "a": "B",
        "e": "Electrostatic field lines are open curves (start +, end −)."
      },
      {
        "q": "Work done in moving a charge along a closed path in an electrostatic field is:",
        "o": [
          "qE",
          "zero",
          "infinite",
          "2qE"
        ],
        "a": "B",
        "e": "Electrostatic field is conservative → W_closed = 0."
      },
      {
        "q": "Electric potential energy of two point charges q₁ and q₂ separated by r is:",
        "o": [
          "kq₁q₂/r",
          "kq₁q₂/r²",
          "zero",
          "k(q₁+q₂)/r"
        ],
        "a": "A",
        "e": "U = kq₁q₂/r."
      },
      {
        "q": "Three equal charges q are placed at vertices of equilateral triangle side a. Total electrostatic PE is:",
        "o": [
          "kq²/a",
          "2kq²/a",
          "3kq²/a",
          "zero"
        ],
        "a": "C",
        "e": "Three pairs → U = 3kq²/a."
      },
      {
        "q": "A body carries charge 1.6 × 10⁻¹⁸ C. Number of electrons transferred is:",
        "o": [
          "1",
          "10",
          "16",
          "100"
        ],
        "a": "B",
        "e": "n = 1.6×10⁻¹⁸ / 1.6×10⁻¹⁹ = 10."
      },
      {
        "q": "Which of the following charge values is not possible on an isolated body?",
        "o": [
          "1.6 × 10⁻¹⁹ C",
          "3.2 × 10⁻¹⁹ C",
          "2.4 × 10⁻¹⁹ C",
          "4.8 × 10⁻¹⁹ C"
        ],
        "a": "C",
        "e": "2.4×10⁻¹⁹ C is not an integral multiple of e."
      },
      {
        "q": "Two charges 2 μC and 8 μC are separated by some distance. Ratio of forces acting on them is:",
        "o": [
          "1:4",
          "4:1",
          "1:1",
          "2:1"
        ],
        "a": "C",
        "e": "By Newton's third law, forces are equal and opposite → 1:1."
      },
      {
        "q": "Force experienced by 1 coulomb charge at a point is 5 N. Electric field intensity at that point is:",
        "o": [
          "5 N/C",
          "0.2 N/C",
          "25 N/C",
          "10 N/C"
        ],
        "a": "A",
        "e": "E = F/q = 5/1 = 5 N/C."
      },
      {
        "q": "Force on an electron placed in electric field 10⁴ N/C is:",
        "o": [
          "1.6 × 10⁻¹⁵ N",
          "1.6 × 10⁻²³ N",
          "1.6 × 10⁻¹⁹ N",
          "zero"
        ],
        "a": "A",
        "e": "F = eE = 1.6×10⁻¹⁹ × 10⁴ = 1.6×10⁻¹⁵ N."
      },
      {
        "q": "Acceleration of a proton in uniform electric field 10⁵ N/C is about:",
        "o": [
          "9.6 × 10¹² m/s²",
          "9.6 × 10⁸ m/s²",
          "1.6 × 10¹³ m/s²",
          "zero"
        ],
        "a": "A",
        "e": "a = qE/m = 1.6×10⁻¹⁹×10⁵ / 1.67×10⁻²⁷ ≈ 9.6×10¹² m/s²."
      },
      {
        "q": "Electric field at a distance 30 cm from a point charge 3 μC is:",
        "o": [
          "3 × 10⁵ N/C",
          "9 × 10⁵ N/C",
          "1 × 10⁵ N/C",
          "3 × 10³ N/C"
        ],
        "a": "A",
        "e": "E = 9×10⁹ × 3×10⁻⁶ / (0.3)² = 3×10⁵ N/C."
      },
      {
        "q": "Electric field due to an isolated point charge varies with distance r as:",
        "o": [
          "1/r",
          "1/r²",
          "1/r³",
          "r²"
        ],
        "a": "B",
        "e": "E = kq/r²."
      },
      {
        "q": "Coulomb force between two 1 C charges separated by 1 m in vacuum is:",
        "o": [
          "9 × 10⁹ N",
          "1 N",
          "9 × 10⁻⁹ N",
          "10⁹ N"
        ],
        "a": "A",
        "e": "F = kq₁q₂/r² = 9×10⁹ × 1 × 1 / 1² = 9×10⁹ N."
      },
      {
        "q": "Two charges +2 μC and −2 μC are 10 cm apart. Electric field at midpoint is:",
        "o": [
          "zero",
          "1.44 × 10⁷ N/C toward −2 μC",
          "7.2 × 10⁶ N/C toward +2 μC",
          "1.44 × 10⁵ N/C"
        ],
        "a": "B",
        "e": "Both fields add toward negative: E=2×9×10⁹×2×10⁻⁶/(0.05)²=1.44×10⁷ N/C."
      },
      {
        "q": "Electric field just outside a charged conductor surface with σ is:",
        "o": [
          "σ/2ε₀ tangential",
          "σ/ε₀ normal",
          "zero",
          "σ/4πε₀r²"
        ],
        "a": "B",
        "e": "E = σ/ε₀, normal to surface."
      },
      {
        "q": "Two charged conductors connected by a wire will transfer charge until:",
        "o": [
          "charges equal",
          "potentials equal",
          "radii equal",
          "fields equal"
        ],
        "a": "B",
        "e": "Charge flows until both have same potential."
      },
      {
        "q": "Surface charge density on a charged conductor is maximum at:",
        "o": [
          "flat surface",
          "sharp points/edges",
          "centre",
          "inside"
        ],
        "a": "B",
        "e": "At sharp points, σ is largest."
      },
      {
        "q": "A conducting sphere of radius R carries charge Q. Surface charge density is:",
        "o": [
          "Q/(4πR²)",
          "Q/(2πR²)",
          "Q/(4πε₀R²)",
          "Q/(πR²)"
        ],
        "a": "A",
        "e": "σ = Q/A = Q/(4πR²)."
      },
      {
        "q": "Force between two charges is F. If both charges and the separation are each doubled, force becomes:",
        "o": [
          "F/2",
          "F",
          "2F",
          "4F"
        ],
        "a": "B",
        "e": "F ∝ q₁q₂/r² → (2×2)/(2²)=1 → remains F."
      },
      {
        "q": "Coulomb's law fails at very small distances (nuclear dimensions) because:",
        "o": [
          "charge is quantized",
          "strong nuclear force dominates",
          "charges vanish",
          "electric field is zero"
        ],
        "a": "B",
        "e": "At ~10⁻¹⁵ m, strong nuclear force dominates over Coulomb force."
      },
      {
        "q": "Dielectric constant K of a medium in terms of forces is:",
        "o": [
          "F_medium/F_vacuum",
          "F_vacuum/F_medium",
          "F_vacuum × F_medium",
          "√F_medium"
        ],
        "a": "B",
        "e": "K = F_vacuum / F_medium."
      },
      {
        "q": "Force between two charges in vacuum is F. In a medium of dielectric constant 2, force is:",
        "o": [
          "2F",
          "F/2",
          "F/4",
          "4F"
        ],
        "a": "B",
        "e": "F' = F/K = F/2."
      },
      {
        "q": "Direction of electric field due to a positive charge is:",
        "o": [
          "towards the charge",
          "away from the charge",
          "perpendicular",
          "random"
        ],
        "a": "B",
        "e": "Field points radially away from positive charge."
      },
      {
        "q": "A test charge used to measure electric field should be:",
        "o": [
          "large",
          "small enough not to disturb source field",
          "negative only",
          "infinite"
        ],
        "a": "B",
        "e": "Test charge must be very small to avoid modifying the field."
      },
      {
        "q": "1 V/m is equal to:",
        "o": [
          "1 N/C",
          "1 N·m",
          "1 C/N",
          "1 J/C"
        ],
        "a": "A",
        "e": "Both are units of electric field: 1 V/m = 1 N/C."
      },
      {
        "q": "Why do electric field lines never intersect each other?",
        "o": [
          "They are parallel",
          "Direction of field would be two values at intersection",
          "They form loops",
          "They start from negative"
        ],
        "a": "B",
        "e": "Unique direction of E at a point prevents intersection."
      },
      {
        "q": "Dimension of permittivity of free space ε₀ is:",
        "o": [
          "[M⁻¹L⁻³T⁴A²]",
          "[ML³T⁻⁴A⁻²]",
          "[M⁻¹L⁻³T²A²]",
          "[MLT⁻²A⁻¹]"
        ],
        "a": "A",
        "e": "ε₀ dimension: [M⁻¹L⁻³T⁴A²]."
      },
      {
        "q": "SI unit of electric flux is:",
        "o": [
          "N·m²/C",
          "N/(C·m²)",
          "C/m²",
          "N·m/C"
        ],
        "a": "A",
        "e": "Φ unit = N·m²/C (or V·m)."
      },
      {
        "q": "Differential form of Gauss's law is:",
        "o": [
          "∇·E⃗ = ρ/ε₀",
          "∇×E⃗ = ρ/ε₀",
          "∇·E⃗ = ρ ε₀",
          "∇²E = 0"
        ],
        "a": "A",
        "e": "∇·E⃗ = ρ/ε₀."
      },
      {
        "q": "Equipotential surfaces of an isolated point charge are:",
        "o": [
          "planes",
          "concentric spheres",
          "cylinders",
          "ellipsoids"
        ],
        "a": "B",
        "e": "V constant at fixed r → concentric spheres."
      },
      {
        "q": "Electrostatic shielding is provided by:",
        "o": [
          "a Faraday cage (conducting enclosure)",
          "a dielectric slab",
          "a magnet",
          "an insulator"
        ],
        "a": "A",
        "e": "Inside a conductor enclosure, E = 0 → Faraday cage."
      },
      {
        "q": "Charge on a conductor distributes itself so as to:",
        "o": [
          "maximize electrostatic PE",
          "minimize electrostatic PE",
          "increase field inside",
          "create tangential field"
        ],
        "a": "B",
        "e": "Equilibrium corresponds to minimum electrostatic potential energy."
      },
      {
        "q": "Two identical conducting spheres with charges q₁ and q₂ are brought in contact and separated. Charge on each is:",
        "o": [
          "q₁+q₂",
          "(q₁+q₂)/2",
          "(q₁−q₂)/2",
          "q₁q₂"
        ],
        "a": "B",
        "e": "Identical spheres share total charge equally."
      },
      {
        "q": "If a charged conductor is connected to earth, its potential becomes:",
        "o": [
          "infinite",
          "zero",
          "negative",
          "unchanged"
        ],
        "a": "B",
        "e": "Earth acts as zero potential reservoir."
      },
      {
        "q": "Electric field at the surface of a conductor must be:",
        "o": [
          "tangential",
          "perpendicular (normal)",
          "at 45°",
          "zero always"
        ],
        "a": "B",
        "e": "Any tangential component would move surface charges; E is normal."
      },
      {
        "q": "Value of Coulomb's constant k = 1/(4πε₀) is approximately:",
        "o": [
          "9 × 10⁹ N·m²/C²",
          "8.85 × 10⁻¹² N·m²/C²",
          "1.6 × 10⁻¹⁹ N·m²/C²",
          "3 × 10⁸ N·m²/C²"
        ],
        "a": "A",
        "e": "k ≈ 9×10⁹ N·m²/C²."
      },
      {
        "q": "1 microcoulomb and 1 nanocoulomb respectively equal:",
        "o": [
          "10⁻⁶ C and 10⁻⁹ C",
          "10⁻³ C and 10⁻⁶ C",
          "10⁻⁹ C and 10⁻⁶ C",
          "10⁶ C and 10⁹ C"
        ],
        "a": "A",
        "e": "μC = 10⁻⁶ C; nC = 10⁻⁹ C."
      },
      {
        "q": "An electric dipole placed in a non-uniform electric field experiences:",
        "o": [
          "only torque",
          "net force and torque",
          "neither force nor torque",
          "only force"
        ],
        "a": "B",
        "e": "Non-uniform field → unequal forces → net force + torque."
      },
      {
        "q": "An electric dipole in a uniform electric field experiences:",
        "o": [
          "net force only",
          "net torque only",
          "both net force and torque",
          "neither"
        ],
        "a": "B",
        "e": "Uniform field: net force zero, torque τ=pE sinθ."
      },
      {
        "q": "Electric field of a dipole at large distance r falls off as:",
        "o": [
          "1/r",
          "1/r²",
          "1/r³",
          "1/r⁴"
        ],
        "a": "C",
        "e": "Dipole field ∝ 1/r³."
      },
      {
        "q": "Four charges +q, +q, −q, −q are placed alternately at corners of a square. Electric field at centre is:",
        "o": [
          "maximum",
          "zero",
          "kq/r²",
          "2kq/r²"
        ],
        "a": "B",
        "e": "By symmetry, all contributions cancel → 0."
      },
      {
        "q": "A circular area of radius R lies in a uniform field E, with normal making 60° with E. Flux through it is:",
        "o": [
          "EπR²",
          "EπR²/2",
          "EπR²√3/2",
          "zero"
        ],
        "a": "B",
        "e": "Φ = EA cos60° = EπR²/2."
      },
      {
        "q": "If electric field is parallel to a plane surface, flux through that surface is:",
        "o": [
          "maximum",
          "zero",
          "EA",
          "EA/2"
        ],
        "a": "B",
        "e": "θ = 90° → cosθ = 0 → flux zero."
      },
      {
        "q": "Electric flux is a:",
        "o": [
          "vector quantity",
          "scalar quantity",
          "tensor quantity",
          "pseudovector"
        ],
        "a": "B",
        "e": "Flux is a scalar (dot product)."
      },
      {
        "q": "SI unit of surface charge density is:",
        "o": [
          "C/m",
          "C/m²",
          "C/m³",
          "C·m"
        ],
        "a": "B",
        "e": "σ = Q/A → C/m²."
      },
      {
        "q": "SI unit of volume charge density is:",
        "o": [
          "C/m",
          "C/m²",
          "C/m³",
          "C·m³"
        ],
        "a": "C",
        "e": "ρ = Q/V → C/m³."
      },
      {
        "q": "SI unit of linear charge density is:",
        "o": [
          "C/m",
          "C/m²",
          "C/m³",
          "C·m"
        ],
        "a": "A",
        "e": "λ = Q/L → C/m."
      },
      {
        "q": "Volume charge density inside a conductor in electrostatic equilibrium is:",
        "o": [
          "maximum",
          "zero",
          "infinite",
          "negative"
        ],
        "a": "B",
        "e": "All excess charge resides on surface; inside ρ=0."
      },
      {
        "q": "Electric field lines in electrostatics start from and end at:",
        "o": [
          "negative to positive",
          "positive to negative",
          "positive to positive",
          "nowhere"
        ],
        "a": "B",
        "e": "Field lines start on + and terminate on −."
      },
      {
        "q": "Electric field lines are always perpendicular to:",
        "o": [
          "equipotential surfaces",
          "conducting surfaces only",
          "magnetic field",
          "current direction"
        ],
        "a": "A",
        "e": "E is normal to equipotential surfaces."
      },
      {
        "q": "A positive charge released from rest in uniform electric field moves:",
        "o": [
          "opposite to field",
          "along the field",
          "perpendicular to field",
          "in circle"
        ],
        "a": "B",
        "e": "F = qE in direction of E for positive charge."
      },
      {
        "q": "A negative charge released from rest in uniform electric field moves:",
        "o": [
          "along the field",
          "opposite to field",
          "perpendicular",
          "random"
        ],
        "a": "B",
        "e": "F = qE opposite to E for negative charge."
      },
      {
        "q": "Electric field at equatorial point of dipole is directed:",
        "o": [
          "along p⃗",
          "opposite to p⃗",
          "perpendicular to p⃗",
          "zero"
        ],
        "a": "B",
        "e": "E_equatorial antiparallel to dipole moment p⃗."
      },
      {
        "q": "Work done in rotating a dipole by 90° from stable equilibrium is:",
        "o": [
          "zero",
          "pE",
          "2pE",
          "pE/2"
        ],
        "a": "B",
        "e": "W = pE(1−cos90°) = pE."
      },
      {
        "q": "Dipole moment of charges +q and −q separated by 2a is:",
        "o": [
          "qa",
          "2qa",
          "q/2a",
          "4qa"
        ],
        "a": "B",
        "e": "p = q × (2a) = 2qa."
      },
      {
        "q": "Electric field at midpoint between dipole charges +q and −q separated by 2a is:",
        "o": [
          "zero",
          "2kq/a² from + to −",
          "kq/a² from − to +",
          "kp/a³"
        ],
        "a": "B",
        "e": "Both fields point from +q toward −q and add → 2kq/a²."
      },
      {
        "q": "Electric potential at midpoint between dipole charges +q and −q is:",
        "o": [
          "2kq/a",
          "kq/a",
          "zero",
          "kp/a²"
        ],
        "a": "C",
        "e": "V = kq/a + k(−q)/a = 0."
      },
      {
        "q": "Dimension of electric dipole moment is:",
        "o": [
          "[A L T]",
          "[A T L⁻¹]",
          "[A L² T]",
          "[M L T A]"
        ],
        "a": "A",
        "e": "p = charge × length → [A T][L] = [A L T]."
      },
      {
        "q": "A conductor has a cavity with no charge inside. Electric field inside cavity when conductor is charged is:",
        "o": [
          "σ/ε₀",
          "zero",
          "infinite",
          "same as outside"
        ],
        "a": "B",
        "e": "No charge in cavity → E_cavity = 0 regardless of outer charge."
      },
      {
        "q": "A charge +q is placed inside a cavity of a neutral conductor. Induced charges on inner and outer surfaces are:",
        "o": [
          "−q inner, +q outer",
          "+q inner, −q outer",
          "zero both",
          "−q both"
        ],
        "a": "A",
        "e": "Inner surface gets −q, outer surface gets +q."
      },
      {
        "q": "Coulomb's electrostatic force is:",
        "o": [
          "non-central and non-conservative",
          "central and conservative",
          "central and non-conservative",
          "non-central and conservative"
        ],
        "a": "B",
        "e": "Acts along line joining charges (central) and work is path-independent (conservative)."
      },
      {
        "q": "Three 1 μC charges are placed at corners of equilateral triangle side 10 cm. Force on one charge is about:",
        "o": [
          "0.9 N",
          "1.56 N",
          "2.7 N",
          "zero"
        ],
        "a": "B",
        "e": "F_pair = 9×10⁹×(10⁻⁶)²/(0.1)²=0.9 N; resultant at 60° → √3×0.9≈1.56 N."
      },
      {
        "q": "Four equal charges +q placed at corners of a square. Electric field at centre is:",
        "o": [
          "maximum",
          "zero",
          "kq/r²",
          "4kq/r²"
        ],
        "a": "B",
        "e": "Symmetric contributions cancel pairwise → E_centre = 0."
      },
      {
        "q": "A charge q is placed at a corner of a cube. Total flux through the cube is:",
        "o": [
          "q/ε₀",
          "q/8ε₀",
          "q/6ε₀",
          "q/24ε₀"
        ],
        "a": "B",
        "e": "Corner shared by 8 cubes; one cube gets q/(8ε₀)."
      },
      {
        "q": "If a closed surface encloses zero net charge, then electric field on the surface:",
        "o": [
          "must be zero everywhere",
          "need not be zero everywhere",
          "must be infinite",
          "must be uniform"
        ],
        "a": "B",
        "e": "Zero net charge → net flux 0, but E can be nonzero locally (e.g., dipole)."
      },
      {
        "q": "Electric field due to a point charge q at distance r inside a medium of dielectric constant K is:",
        "o": [
          "kq/r²",
          "kq/(K r²)",
          "K kq/r²",
          "kKq/r"
        ],
        "a": "B",
        "e": "E_medium = (1/4πε₀K)(q/r²)."
      },
      {
        "q": "Electric flux through a closed surface when a charge lies completely outside it is:",
        "o": [
          "q/ε₀",
          "zero",
          "infinite",
          "q/2ε₀"
        ],
        "a": "B",
        "e": "No charge enclosed → flux = 0."
      },
      {
        "q": "Electric field at distance 2 m from a point charge 4 μC is:",
        "o": [
          "9 × 10³ N/C",
          "9 × 10⁹ N/C",
          "3.6 × 10⁴ N/C",
          "9 × 10⁵ N/C"
        ],
        "a": "A",
        "e": "E = 9×10⁹ × 4×10⁻⁶ / 2² = 9×10³ N/C."
      }
    ]
  },
  "ch2": {
    "title": "Ch 2 – Electrostatic Potential & Capacitance",
    "questions": [
      {
        "q": "Electric potential at the centre of a uniformly charged ring of radius R and charge Q is:",
        "o": [
          "zero",
          "kQ/R",
          "kQ/R²",
          "kQ/2R"
        ],
        "a": "B",
        "e": "All elements equidistant R → V = kQ/R."
      },
      {
        "q": "Four equal charges +q are placed at corners of a square of side a. Potential at centre is:",
        "o": [
          "zero",
          "4kq/(a/√2)",
          "kq/a",
          "2kq/a"
        ],
        "a": "B",
        "e": "Each at distance a/√2 → V = 4kq/(a/√2)."
      },
      {
        "q": "Work done in moving a charge q along an equipotential surface is:",
        "o": [
          "qV",
          "zero",
          "qV/2",
          "infinite"
        ],
        "a": "B",
        "e": "ΔV = 0 → W = qΔV = 0."
      },
      {
        "q": "Potential at the midpoint between charges +Q and −Q separated by 2a is:",
        "o": [
          "kQ/a",
          "2kQ/a",
          "zero",
          "kQ/2a"
        ],
        "a": "C",
        "e": "V = kQ/a + k(−Q)/a = 0."
      },
      {
        "q": "Potential at an axial point (distance r >> a) of a dipole is:",
        "o": [
          "kp/r³",
          "kp/r²",
          "2kp/r²",
          "zero"
        ],
        "a": "B",
        "e": "V_axial = kp/r²."
      },
      {
        "q": "Potential on the equatorial line of a dipole at any point is:",
        "o": [
          "kp/r²",
          "2kp/r²",
          "kp/r³",
          "zero"
        ],
        "a": "D",
        "e": "Equatorial potential is always zero."
      },
      {
        "q": "Electric potential at a point due to two point charges q₁ and q₂ at distances r₁ and r₂ is:",
        "o": [
          "k(q₁+q₂)/(r₁+r₂)",
          "k(q₁/r₁ + q₂/r₂)",
          "kq₁q₂/(r₁r₂)",
          "k(q₁−q₂)/(r₁−r₂)"
        ],
        "a": "B",
        "e": "Scalar sum: V = kq₁/r₁ + kq₂/r₂."
      },
      {
        "q": "Electrostatic PE of a system of two charges q₁ and q₂ separated by r is:",
        "o": [
          "kq₁q₂/r",
          "kq₁q₂/r²",
          "zero",
          "k(q₁+q₂)/r"
        ],
        "a": "A",
        "e": "U = kq₁q₂/r."
      },
      {
        "q": "Three equal charges q at vertices of an equilateral triangle of side a. Total PE is:",
        "o": [
          "kq²/a",
          "2kq²/a",
          "3kq²/a",
          "zero"
        ],
        "a": "C",
        "e": "Three pairs → U = 3kq²/a."
      },
      {
        "q": "Potential at the centre of a uniformly charged spherical shell of radius R and charge Q is:",
        "o": [
          "zero",
          "kQ/R",
          "kQ/R²",
          "kQ/2R"
        ],
        "a": "B",
        "e": "Inside shell V is constant = kQ/R."
      },
      {
        "q": "Potential inside a uniformly charged non-conducting sphere at distance r<R from centre (total Q, radius R) is:",
        "o": [
          "kQ/r",
          "kQ(3R²−r²)/(2R³)",
          "kQ/R²",
          "zero"
        ],
        "a": "B",
        "e": "V = kQ(3R²−r²)/(2R³)."
      },
      {
        "q": "Potential outside a uniformly charged sphere of radius R and charge Q at distance r>R is:",
        "o": [
          "kQ/R",
          "kQ/r²",
          "kQ/r",
          "zero"
        ],
        "a": "C",
        "e": "Behaves like point charge: V = kQ/r."
      },
      {
        "q": "Potential at the surface of a charged sphere of radius R and charge Q is:",
        "o": [
          "kQ/R²",
          "kQ/r²",
          "kQ/R",
          "zero"
        ],
        "a": "C",
        "e": "V_surface = kQ/R."
      },
      {
        "q": "Work done in bringing a charge q from infinity to a point at potential V is:",
        "o": [
          "qV",
          "q/V",
          "V/q",
          "zero"
        ],
        "a": "A",
        "e": "W = qV."
      },
      {
        "q": "In a uniform electric field E along x-axis, potential gradient dV/dx equals:",
        "o": [
          "+E",
          "−E",
          "zero",
          "E²"
        ],
        "a": "B",
        "e": "E = −dV/dx → dV/dx = −E."
      },
      {
        "q": "Potential at the centre of a uniformly charged disc of radius R and surface charge density σ is:",
        "o": [
          "σR/2ε₀",
          "σR/ε₀",
          "σ/2ε₀",
          "σR²/2ε₀"
        ],
        "a": "A",
        "e": "V = σR/(2ε₀) at centre of disc."
      },
      {
        "q": "PE of an electric dipole in a uniform electric field is:",
        "o": [
          "pE cosθ",
          "−pE cosθ",
          "pE sinθ",
          "zero"
        ],
        "a": "B",
        "e": "U = −pE cosθ."
      },
      {
        "q": "Torque on an electric dipole of moment p in field E at angle θ is:",
        "o": [
          "pE sinθ",
          "pE cosθ",
          "pE tanθ",
          "zero"
        ],
        "a": "A",
        "e": "τ = pE sinθ."
      },
      {
        "q": "PE of a dipole in stable equilibrium (θ = 0°) is:",
        "o": [
          "+pE",
          "−pE",
          "zero",
          "2pE"
        ],
        "a": "B",
        "e": "U = −pE cos0° = −pE."
      },
      {
        "q": "PE of a dipole in unstable equilibrium (θ = 180°) is:",
        "o": [
          "−pE",
          "+pE",
          "zero",
          "pE/2"
        ],
        "a": "B",
        "e": "U = −pE cos180° = +pE."
      },
      {
        "q": "Work done to rotate a dipole from θ = 0° to θ = 180° is:",
        "o": [
          "pE",
          "2pE",
          "zero",
          "pE/2"
        ],
        "a": "B",
        "e": "W = pE(1 − cos180°) = 2pE."
      },
      {
        "q": "Force between plates of a parallel plate capacitor with charge Q and area A is:",
        "o": [
          "Q²/(2ε₀A)",
          "Q²/(ε₀A)",
          "Q/(ε₀A)",
          "zero"
        ],
        "a": "A",
        "e": "F = Q²/(2ε₀A)."
      },
      {
        "q": "Electric field between plates of a parallel plate capacitor is:",
        "o": [
          "V·d",
          "V/d",
          "Vd²",
          "d/V"
        ],
        "a": "B",
        "e": "E = V/d (uniform between plates)."
      },
      {
        "q": "Charge density on plates of a parallel plate capacitor is:",
        "o": [
          "σ = Q·A",
          "σ = Q/A",
          "σ = A/Q",
          "σ = Q·d"
        ],
        "a": "B",
        "e": "σ = Q/A."
      },
      {
        "q": "Charge on a capacitor is Q = CV. If V is doubled, Q becomes:",
        "o": [
          "Q/2",
          "Q",
          "2Q",
          "4Q"
        ],
        "a": "C",
        "e": "Q ∝ V at constant C."
      },
      {
        "q": "Capacitance of a parallel plate capacitor is C. If area is doubled and separation is also doubled, C becomes:",
        "o": [
          "C",
          "2C",
          "C/2",
          "4C"
        ],
        "a": "A",
        "e": "C ∝ A/d → (2)/(2) = 1 → remains C."
      },
      {
        "q": "A parallel plate capacitor with plate separation d has capacitance C. If a metal slab of thickness t is inserted, new capacitance is:",
        "o": [
          "C",
          "C·d/(d−t)",
          "C(d−t)/d",
          "C·t/d"
        ],
        "a": "B",
        "e": "C' = ε₀A/(d−t) = C·d/(d−t)."
      },
      {
        "q": "A dielectric slab of thickness t and dielectric constant K is inserted between plates. New capacitance is:",
        "o": [
          "C",
          "ε₀A/(d−t+t/K)",
          "C·K",
          "C/K"
        ],
        "a": "B",
        "e": "C' = ε₀A/(d−t+t/K)."
      },
      {
        "q": "Two capacitors 2 μF and 3 μF in series. Equivalent capacitance is:",
        "o": [
          "5 μF",
          "1.2 μF",
          "6 μF",
          "0.83 μF"
        ],
        "a": "B",
        "e": "1/C = 1/2 + 1/3 = 5/6 → C = 6/5 = 1.2 μF."
      },
      {
        "q": "Two capacitors 2 μF and 3 μF in parallel. Equivalent is:",
        "o": [
          "1.2 μF",
          "5 μF",
          "6 μF",
          "0.83 μF"
        ],
        "a": "B",
        "e": "C_p = 2+3 = 5 μF."
      },
      {
        "q": "Three equal capacitors C in series. Equivalent is:",
        "o": [
          "3C",
          "C/3",
          "C",
          "C/9"
        ],
        "a": "B",
        "e": "1/C_s = 3/C → C_s = C/3."
      },
      {
        "q": "Three equal capacitors C in parallel. Equivalent is:",
        "o": [
          "C/3",
          "C",
          "3C",
          "9C"
        ],
        "a": "C",
        "e": "C_p = 3C."
      },
      {
        "q": "Two capacitors C and 2C in series. Equivalent is:",
        "o": [
          "3C",
          "2C/3",
          "C/3",
          "C/2"
        ],
        "a": "B",
        "e": "1/C_s = 1/C + 1/2C = 3/2C → C_s = 2C/3."
      },
      {
        "q": "Two capacitors C and 2C in parallel. Equivalent is:",
        "o": [
          "2C/3",
          "3C",
          "C/3",
          "C"
        ],
        "a": "B",
        "e": "C_p = C + 2C = 3C."
      },
      {
        "q": "Energy stored in a capacitor can be expressed as:",
        "o": [
          "½CV²",
          "CV²",
          "2CV²",
          "CV"
        ],
        "a": "A",
        "e": "U = ½CV² (also ½QV = Q²/2C)."
      },
      {
        "q": "Energy density of an electric field in vacuum is:",
        "o": [
          "½ε₀E²",
          "ε₀E²",
          "½ε₀E",
          "2ε₀E²"
        ],
        "a": "A",
        "e": "u = ½ε₀E²."
      },
      {
        "q": "Energy density inside a dielectric medium of constant K is:",
        "o": [
          "½ε₀E²",
          "½Kε₀E²",
          "Kε₀E²",
          "2Kε₀E²"
        ],
        "a": "B",
        "e": "u = ½Kε₀E²."
      },
      {
        "q": "Energy stored in a capacitor can also be written as:",
        "o": [
          "Q²/(2C)",
          "Q²C",
          "Q/2C",
          "2QC"
        ],
        "a": "A",
        "e": "U = Q²/(2C)."
      },
      {
        "q": "Two charged capacitors connected in parallel share charge until:",
        "o": [
          "charges equal",
          "potentials equal",
          "energies equal",
          "radii equal"
        ],
        "a": "B",
        "e": "Equilibrium → same potential across both."
      },
      {
        "q": "When two capacitors are connected, energy is always:",
        "o": [
          "gained",
          "lost (as heat)",
          "unchanged",
          "infinite"
        ],
        "a": "B",
        "e": "Some energy is always lost as heat/radiation during redistribution."
      },
      {
        "q": "Work done by a battery in charging a capacitor C to voltage V is:",
        "o": [
          "½CV²",
          "CV²",
          "2CV²",
          "CV"
        ],
        "a": "B",
        "e": "Battery supplies W = CV²; half stored, half dissipated."
      },
      {
        "q": "Heat dissipated while charging a capacitor through a resistor is:",
        "o": [
          "½CV²",
          "CV²",
          "zero",
          "2CV²"
        ],
        "a": "A",
        "e": "Equal to energy stored: ½CV²."
      },
      {
        "q": "Capacitance of an isolated spherical conductor of radius R is:",
        "o": [
          "4πε₀R²",
          "4πε₀R",
          "4πε₀/R",
          "ε₀R"
        ],
        "a": "B",
        "e": "C = 4πε₀R."
      },
      {
        "q": "Capacitance per unit length of a cylindrical capacitor (inner a, outer b) is:",
        "o": [
          "2πε₀/ln(b/a)",
          "πε₀/ln(b/a)",
          "4πε₀/ln(b/a)",
          "2πε₀·ln(b/a)"
        ],
        "a": "A",
        "e": "C/L = 2πε₀/ln(b/a)."
      },
      {
        "q": "Capacitance of two concentric spherical shells (radii a, b with b>a) is:",
        "o": [
          "4πε₀ab/(b−a)",
          "4πε₀a²/(b−a)",
          "4πε₀(a+b)",
          "4πε₀/(b−a)"
        ],
        "a": "A",
        "e": "C = 4πε₀ab/(b−a)."
      },
      {
        "q": "Capacitance of Earth (radius 6400 km) is about:",
        "o": [
          "711 μF",
          "71 μF",
          "7 μF",
          "7.11 mF"
        ],
        "a": "A",
        "e": "C = 4πε₀R ≈ 711 μF."
      },
      {
        "q": "Dielectric constant K of a medium is defined as:",
        "o": [
          "C_medium/C_vacuum",
          "C_vacuum/C_medium",
          "C_medium + C_vacuum",
          "C_medium × C_vacuum"
        ],
        "a": "A",
        "e": "K = C_medium/C_vacuum = ε/ε₀."
      },
      {
        "q": "Maximum safe voltage across a capacitor with dielectric strength Emax and separation d is:",
        "o": [
          "Emax/d",
          "Emax·d",
          "Emax/d²",
          "d/Emax"
        ],
        "a": "B",
        "e": "V_max = Emax × d."
      },
      {
        "q": "A capacitor is charged and battery disconnected. A dielectric K is inserted. New potential is:",
        "o": [
          "V₀",
          "KV₀",
          "V₀/K",
          "V₀K²"
        ],
        "a": "C",
        "e": "Q fixed → V' = V₀/K."
      },
      {
        "q": "A capacitor stays connected to battery. Dielectric K inserted. New charge is:",
        "o": [
          "Q₀",
          "Q₀/K",
          "KQ₀",
          "Q₀K²"
        ],
        "a": "C",
        "e": "V fixed → Q' = KQ₀."
      },
      {
        "q": "A capacitor is disconnected from battery and dielectric inserted. New energy is:",
        "o": [
          "U₀",
          "KU₀",
          "U₀/K",
          "U₀K²"
        ],
        "a": "C",
        "e": "Q fixed → U' = U₀/K."
      },
      {
        "q": "A capacitor stays connected to battery while dielectric K is inserted. New energy is:",
        "o": [
          "U₀",
          "U₀/K",
          "KU₀",
          "2U₀"
        ],
        "a": "C",
        "e": "V fixed → U' = KU₀."
      },
      {
        "q": "Force between plates of a charged capacitor is F. If separation is halved (charge fixed), new force is:",
        "o": [
          "F/2",
          "F",
          "2F",
          "4F"
        ],
        "a": "B",
        "e": "F = Q²/(2ε₀A) independent of d."
      },
      {
        "q": "In series combination of capacitors, voltage across each is proportional to:",
        "o": [
          "C",
          "1/C",
          "C²",
          "√C"
        ],
        "a": "B",
        "e": "V ∝ 1/C since Q is same."
      },
      {
        "q": "In series combination of capacitors, charge on each is:",
        "o": [
          "different",
          "same",
          "zero",
          "proportional to C"
        ],
        "a": "B",
        "e": "Series → same charge."
      },
      {
        "q": "In parallel combination of capacitors, charge on each is proportional to:",
        "o": [
          "1/C",
          "C",
          "C²",
          "√C"
        ],
        "a": "B",
        "e": "V same → Q ∝ C."
      },
      {
        "q": "Capacitance of parallel plates with partially filled dielectric of area A/2 (K, remaining air) is:",
        "o": [
          "ε₀A/d",
          "(K+1)ε₀A/(2d)",
          "Kε₀A/d",
          "ε₀A/(Kd)"
        ],
        "a": "B",
        "e": "Two halves in parallel: C = (K+1)ε₀A/(2d)."
      },
      {
        "q": "Two capacitors C and 2C charged to potentials V and 2V respectively are connected. Final common potential is:",
        "o": [
          "V",
          "5V/3",
          "3V/2",
          "2V"
        ],
        "a": "B",
        "e": "V_f = (CV + 2C·2V)/(C+2C) = 5V/3."
      },
      {
        "q": "Energy density of electric field at a point where E = 10⁴ N/C in air (ε₀ = 8.85×10⁻¹²):",
        "o": [
          "4.4 × 10⁻⁴ J/m³",
          "8.85 × 10⁻⁴ J/m³",
          "4.4 × 10⁻⁸ J/m³",
          "1.77 × 10⁻³ J/m³"
        ],
        "a": "A",
        "e": "u = ½ε₀E² = ½×8.85×10⁻¹² × 10⁸ ≈ 4.4×10⁻⁴ J/m³."
      },
      {
        "q": "Two identical capacitors C are charged to V and −V, then connected. Final energy is:",
        "o": [
          "CV²",
          "½CV²",
          "zero",
          "2CV²"
        ],
        "a": "C",
        "e": "Charges cancel → Q=0, V=0, all energy dissipated."
      },
      {
        "q": "Equipotential surfaces around a point charge are:",
        "o": [
          "planes",
          "concentric spheres",
          "cylinders",
          "ellipsoids"
        ],
        "a": "B",
        "e": "V constant at fixed r → concentric spheres."
      },
      {
        "q": "Equipotential surface of a uniform electric field consists of:",
        "o": [
          "spheres",
          "planes perpendicular to E",
          "cylinders along E",
          "hemispheres"
        ],
        "a": "B",
        "e": "V decreases along E; equipotential planes are ⊥ to E."
      },
      {
        "q": "Potential at infinity is taken as:",
        "o": [
          "infinite",
          "zero",
          "kQ/R",
          "undefined"
        ],
        "a": "B",
        "e": "Reference: V(∞) = 0."
      },
      {
        "q": "Potential at a point due to a dipole at angle θ with dipole axis is:",
        "o": [
          "kp cosθ/r²",
          "kp sinθ/r²",
          "kp/r²",
          "zero"
        ],
        "a": "A",
        "e": "V = kp cosθ/r²."
      },
      {
        "q": "Four equal positive charges +q at corners of a square. Potential at centre is:",
        "o": [
          "zero",
          "4kq/(a/√2)",
          "kq/a",
          "2kq/a"
        ],
        "a": "B",
        "e": "Each at distance a/√2 → V = 4kq/(a/√2) = 4√2 kq/a."
      },
      {
        "q": "Four charges +q, +q, −q, −q at corners of a square. Potential at centre is:",
        "o": [
          "zero",
          "2kq/(a/√2)",
          "4kq/(a/√2)",
          "kq/a"
        ],
        "a": "A",
        "e": "+q and −q pairs cancel → V_centre = 0."
      },
      {
        "q": "Four equal charges +q at corners of a square. E at centre is:",
        "o": [
          "maximum",
          "zero",
          "kq/r²",
          "4kq/r²"
        ],
        "a": "B",
        "e": "By symmetry, all contributions cancel → E = 0."
      },
      {
        "q": "Two identical conducting spheres with charges Q and 2Q are touched and separated. Charge on each is:",
        "o": [
          "Q",
          "1.5Q",
          "3Q",
          "2Q"
        ],
        "a": "B",
        "e": "Total 3Q shared equally → 1.5Q each."
      },
      {
        "q": "PE of two concentric spherical shells with charges Q₁ (inner) and Q₂ (outer, radius R):",
        "o": [
          "kQ₁Q₂/R",
          "kQ₁Q₂/2R",
          "zero",
          "2kQ₁Q₂/R"
        ],
        "a": "A",
        "e": "U = kQ₁Q₂/R (when Q₂ on outer, Q₁ on inner)."
      },
      {
        "q": "A capacitor is kept connected to battery. Moving plates further apart (d doubled) means:",
        "o": [
          "C doubles, Q doubles",
          "C halves, Q halves",
          "C halves, Q same",
          "C doubles, Q same"
        ],
        "a": "B",
        "e": "C ∝ 1/d → C/2. V same → Q = CV → Q/2."
      },
      {
        "q": "A capacitor is charged and disconnected. Moving plates further apart means:",
        "o": [
          "V doubles, Q same",
          "V same, Q halves",
          "V halves, Q same",
          "V doubles, Q doubles"
        ],
        "a": "A",
        "e": "Q fixed → C ∝ 1/d halves → V = Q/C doubles."
      },
      {
        "q": "Dimensional formula of capacitance is:",
        "o": [
          "[M⁻¹L⁻²T⁴A²]",
          "[ML²T⁻²A⁻²]",
          "[M⁻¹L⁻³T⁴A²]",
          "[ML²T⁻⁴A²]"
        ],
        "a": "A",
        "e": "C = Q/V → [M⁻¹L⁻²T⁴A²]."
      },
      {
        "q": "Parallel plate capacitor: A = 1 m², d = 1 mm, V = 100 V. Charge is about:",
        "o": [
          "8.85 × 10⁻⁷ C",
          "8.85 × 10⁻⁶ C",
          "8.85 × 10⁻⁹ C",
          "8.85 × 10⁻⁴ C"
        ],
        "a": "A",
        "e": "C = ε₀A/d = 8.85×10⁻⁹ F → Q = CV = 8.85×10⁻⁷ C."
      },
      {
        "q": "Two charged spheres of radii r and R connected by wire. Common potential depends on:",
        "o": [
          "r only",
          "R only",
          "total charge and (r+R)",
          "none"
        ],
        "a": "C",
        "e": "C_total = 4πε₀(r+R); V = Q_total/C_total."
      },
      {
        "q": "A capacitor is disconnected from battery; a dielectric is inserted. Charge on plate:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes zero"
        ],
        "a": "C",
        "e": "Disconnected → Q unchanged."
      },
      {
        "q": "Two capacitors 2 μF, 4 μF in series across 100 V. Charge on each:",
        "o": [
          "200 μC",
          "133 μC",
          "400 μC",
          "100 μC"
        ],
        "a": "B",
        "e": "C_s = 4/3 μF → Q = 133 μC."
      },
      {
        "q": "Energy of 100 μF capacitor at 200 V is:",
        "o": [
          "1 J",
          "2 J",
          "4 J",
          "0.5 J"
        ],
        "a": "B",
        "e": "U = ½CV² = ½ × 100×10⁻⁶ × 4×10⁴ = 2 J."
      },
      {
        "q": "Work to charge a 10 μF capacitor from 100 V to 200 V is:",
        "o": [
          "0.05 J",
          "0.10 J",
          "0.15 J",
          "0.20 J"
        ],
        "a": "C",
        "e": "W = ½C(V₂²−V₁²) = ½×10×10⁻⁶×(4−1)×10⁴ = 0.15 J."
      },
      {
        "q": "Three 3 μF caps in series → in parallel. Ratio C_parallel/C_series is:",
        "o": [
          "1",
          "3",
          "9",
          "27"
        ],
        "a": "C",
        "e": "Parallel 9 μF; series 1 μF → ratio 9."
      },
      {
        "q": "Capacitance of Earth (R = 6400 km) is about:",
        "o": [
          "711 μF",
          "71 μF",
          "7 μF",
          "7 mF"
        ],
        "a": "A",
        "e": "C = 4πε₀R ≈ 711 μF."
      },
      {
        "q": "Potential due to combination of +q and −q charges at perpendicular bisector:",
        "o": [
          "kq/r + kq/r",
          "zero",
          "2kq/r",
          "kq/2r"
        ],
        "a": "B",
        "e": "Equal & opposite → V = 0 on perpendicular bisector."
      },
      {
        "q": "E at midpoint between +Q and +Q separated by d:",
        "o": [
          "2kQ/d²",
          "zero",
          "kQ/d²",
          "4kQ/d²"
        ],
        "a": "B",
        "e": "Equal & opposite at midpoint → E = 0."
      },
      {
        "q": "PE of two interacting dipoles at distance r (collinear, aligned):",
        "o": [
          "∝1/r",
          "∝1/r²",
          "∝1/r³",
          "∝1/r⁴"
        ],
        "a": "C",
        "e": "U ∝ 1/r³ for dipole-dipole."
      },
      {
        "q": "Work done in rotating a dipole from θ = 0° to θ = 60° is:",
        "o": [
          "pE/2",
          "pE",
          "2pE",
          "zero"
        ],
        "a": "A",
        "e": "W = pE(1−cos60°) = pE/2."
      },
      {
        "q": "Two capacitors 3 μF and 6 μF in parallel, charged to 100 V, total energy:",
        "o": [
          "0.045 J",
          "0.045 mJ",
          "0.045 J × 2",
          "45 J"
        ],
        "a": "A",
        "e": "C_p = 9 μF → U = ½×9×10⁻⁶×10⁴ = 0.045 J."
      },
      {
        "q": "Capacitance of parallel plate with A = 0.02 m², d = 2 mm is:",
        "o": [
          "8.85 × 10⁻¹¹ F",
          "8.85 × 10⁻¹² F",
          "8.85 × 10⁻⁹ F",
          "8.85 × 10⁻¹⁰ F"
        ],
        "a": "A",
        "e": "C = ε₀A/d = 8.85×10⁻¹² × 0.02 / 0.002 = 8.85×10⁻¹¹ F."
      },
      {
        "q": "A 2 μF capacitor charged to 100 V, then connected to uncharged 3 μF. Final potential:",
        "o": [
          "40 V",
          "50 V",
          "60 V",
          "100 V"
        ],
        "a": "A",
        "e": "Q = 200 μC; C_total = 5 μF → V = 40 V."
      },
      {
        "q": "Energy lost when 2 μF (100 V) is connected to 3 μF (uncharged):",
        "o": [
          "0.004 J",
          "0.006 J",
          "0.01 J",
          "0.002 J"
        ],
        "a": "A",
        "e": "U_i = 0.01 J; U_f = ½×5×10⁻⁶×1600 = 0.004 J. Loss = 0.01−0.004 = 0.006 J — actually 0.006 J lost."
      },
      {
        "q": "If a dielectric K is placed between plates of a capacitor, the electric field (V fixed) inside:",
        "o": [
          "increases K times",
          "decreases K times",
          "remains same",
          "zero"
        ],
        "a": "C",
        "e": "V fixed → E = V/d unchanged; D increases."
      },
      {
        "q": "If a dielectric K is inserted with Q fixed, the electric field inside:",
        "o": [
          "increases",
          "decreases by K",
          "remains same",
          "zero"
        ],
        "a": "B",
        "e": "E' = E₀/K (Q fixed)."
      },
      {
        "q": "Ratio of charge on inner to outer surfaces of concentric shells forming spherical capacitor:",
        "o": [
          "1:1",
          "1:2",
          "2:1",
          "1:4"
        ],
        "a": "A",
        "e": "Equal and opposite charges on the two shells."
      },
      {
        "q": "A capacitor stores energy U. If the charge on it is doubled, energy becomes:",
        "o": [
          "U",
          "2U",
          "4U",
          "U/4"
        ],
        "a": "C",
        "e": "U = Q²/2C → Q doubled → U becomes 4U."
      },
      {
        "q": "Capacitor of C is charged to V. If V is doubled, energy becomes:",
        "o": [
          "U",
          "2U",
          "4U",
          "U/2"
        ],
        "a": "C",
        "e": "U = ½CV² → V doubled → 4U."
      },
      {
        "q": "Two identical capacitors charged to V each are connected in parallel. Total energy:",
        "o": [
          "½CV²",
          "CV²",
          "2CV²",
          "4CV²"
        ],
        "a": "B",
        "e": "Each ½CV² → total CV²."
      },
      {
        "q": "The energy of a capacitor divided by its charge gives:",
        "o": [
          "V/2",
          "V",
          "2V",
          "V²"
        ],
        "a": "A",
        "e": "U/Q = (½QV)/Q = V/2."
      },
      {
        "q": "The ratio U/Q² for a capacitor equals:",
        "o": [
          "1/C",
          "1/(2C)",
          "C",
          "2C"
        ],
        "a": "B",
        "e": "U = Q²/2C → U/Q² = 1/(2C)."
      },
      {
        "q": "In a circuit, work done by a battery charging capacitor C to V through R is:",
        "o": [
          "½CV²",
          "CV²",
          "2CV²",
          "zero"
        ],
        "a": "B",
        "e": "Battery supplies CV²; ½CV² stored + ½CV² dissipated."
      },
      {
        "q": "A 1 μF capacitor is charged to 100 V. Number of electrons transferred to it is about:",
        "o": [
          "6.25 × 10¹⁴",
          "6.25 × 10¹²",
          "6.25 × 10¹⁶",
          "6.25 × 10¹⁰"
        ],
        "a": "A",
        "e": "Q = 100 μC = 10⁻⁴ C → n = 10⁻⁴/1.6×10⁻¹⁹ ≈ 6.25×10¹⁴."
      },
      {
        "q": "The unit of electric field in terms of potential and distance is:",
        "o": [
          "V·m",
          "V/m",
          "V·m²",
          "V/m²"
        ],
        "a": "B",
        "e": "E = V/d → V/m."
      },
      {
        "q": "When a capacitor is connected across a DC source for a long time:",
        "o": [
          "current is maximum",
          "current is zero (fully charged)",
          "current is infinite",
          "capacitor explodes"
        ],
        "a": "B",
        "e": "After full charge, no current flows in DC circuit."
      }
    ]
  },
  "ch3": {
    "title": "Ch 3 – Current Electricity",
    "questions": [
      {
        "q": "Three resistors 2 Ω, 3 Ω, 6 Ω are connected in parallel. Equivalent resistance is:",
        "o": [
          "1 Ω",
          "2 Ω",
          "11 Ω",
          "6 Ω"
        ],
        "a": "A",
        "e": "1/R = 1/2 + 1/3 + 1/6 = 1 → R = 1 Ω."
      },
      {
        "q": "A wire of resistance R is stretched to double its length. New resistance is:",
        "o": [
          "R/2",
          "2R",
          "4R",
          "R/4"
        ],
        "a": "C",
        "e": "R ∝ l² (volume constant) → length double → R becomes 4R."
      },
      {
        "q": "A wire of resistance R is uniformly compressed to half its length. New resistance:",
        "o": [
          "R/4",
          "R/2",
          "2R",
          "4R"
        ],
        "a": "A",
        "e": "R ∝ l² → half length → R becomes R/4."
      },
      {
        "q": "A wire is drawn so that its diameter is halved. New resistance (original R):",
        "o": [
          "4R",
          "8R",
          "16R",
          "R/16"
        ],
        "a": "C",
        "e": "r→r/2, l→4l → R ∝ l/r² → 16R."
      },
      {
        "q": "Two resistors R₁ and R₂ in parallel. Equivalent is:",
        "o": [
          "R₁+R₂",
          "R₁R₂/(R₁+R₂)",
          "(R₁+R₂)/2",
          "R₁−R₂"
        ],
        "a": "B",
        "e": "R_p = R₁R₂/(R₁+R₂)."
      },
      {
        "q": "A cell of emf 2 V and internal resistance 1 Ω drives current through 1 Ω. Current:",
        "o": [
          "0.5 A",
          "1 A",
          "2 A",
          "4 A"
        ],
        "a": "B",
        "e": "I = E/(R+r) = 2/2 = 1 A."
      },
      {
        "q": "A cell of emf 1.5 V and internal resistance 0.5 Ω has terminal voltage:",
        "o": [
          "1.5 V always",
          "1.5 V when current is zero",
          "0 V always",
          "0.5 V always"
        ],
        "a": "B",
        "e": "Terminal V = E when I = 0 (open circuit)."
      },
      {
        "q": "n identical cells each of emf E and internal resistance r are in series. Net emf and resistance are:",
        "o": [
          "E, r",
          "nE, nr",
          "nE, r/n",
          "E/n, nr"
        ],
        "a": "B",
        "e": "Series → nE, nr."
      },
      {
        "q": "n identical cells each of emf E and internal resistance r are in parallel. Net emf:",
        "o": [
          "nE",
          "E",
          "E/n",
          "n²E"
        ],
        "a": "B",
        "e": "Parallel → emf = E; internal r = r/n."
      },
      {
        "q": "For maximum current through external R from a cell (emf E, internal r):",
        "o": [
          "R = r",
          "R >> r",
          "R = 0",
          "R = 2r"
        ],
        "a": "C",
        "e": "I = E/(R+r), max when R → 0."
      },
      {
        "q": "For maximum power delivered to external R, condition is:",
        "o": [
          "R = r",
          "R = 0",
          "R = 2r",
          "R >> r"
        ],
        "a": "A",
        "e": "Max power transfer when R = r; P_max = E²/(4r)."
      },
      {
        "q": "Efficiency of a cell delivering max power to external R is:",
        "o": [
          "100%",
          "50%",
          "25%",
          "75%"
        ],
        "a": "B",
        "e": "At R = r, half power lost internally → 50% efficiency."
      },
      {
        "q": "1 kWh equals:",
        "o": [
          "3.6 × 10⁶ J",
          "3.6 × 10³ J",
          "3.6 × 10⁹ J",
          "3.6 J"
        ],
        "a": "A",
        "e": "1 kWh = 1000×3600 = 3.6 × 10⁶ J."
      },
      {
        "q": "A 100 W bulb operates at 220 V. Its resistance is:",
        "o": [
          "484 Ω",
          "220 Ω",
          "100 Ω",
          "44 Ω"
        ],
        "a": "A",
        "e": "R = V²/P = 220²/100 = 484 Ω."
      },
      {
        "q": "Two bulbs 100 W (220 V) and 60 W (220 V) connected in series across 220 V. Which glows brighter?",
        "o": [
          "100 W bulb",
          "60 W bulb",
          "Both equally",
          "None"
        ],
        "a": "B",
        "e": "In series, P ∝ R; 60 W has higher R → brighter."
      },
      {
        "q": "Three bulbs 25 W, 60 W, 100 W (same rated V) in parallel across rated V. Which glows brightest?",
        "o": [
          "25 W",
          "60 W",
          "100 W",
          "All equal"
        ],
        "a": "C",
        "e": "In parallel, P ∝ 1/R; 100 W has lowest R → brightest."
      },
      {
        "q": "Two resistors in series dissipate P₁ and P₂. Ratio P₁:P₂ is:",
        "o": [
          "R₁:R₂",
          "R₂:R₁",
          "1:1",
          "√R₁:√R₂"
        ],
        "a": "A",
        "e": "Same current → P = I²R → ratio = R₁:R₂."
      },
      {
        "q": "Two resistors in parallel dissipate P₁ and P₂. Ratio P₁:P₂ is:",
        "o": [
          "R₁:R₂",
          "R₂:R₁",
          "1:1",
          "R₁²:R₂²"
        ],
        "a": "B",
        "e": "Same V → P = V²/R → ratio = R₂:R₁."
      },
      {
        "q": "Resistance of a conductor depends on:",
        "o": [
          "only current",
          "length, area and material",
          "only voltage",
          "only temperature"
        ],
        "a": "B",
        "e": "R = ρl/A."
      },
      {
        "q": "Temperature coefficient of resistance of metals is:",
        "o": [
          "negative",
          "positive",
          "zero",
          "infinite"
        ],
        "a": "B",
        "e": "For metals, R increases with T → positive α."
      },
      {
        "q": "At 0 K, resistance of a superconductor is:",
        "o": [
          "infinite",
          "maximum",
          "zero",
          "finite"
        ],
        "a": "C",
        "e": "Superconductors have zero resistance below critical temperature."
      },
      {
        "q": "Fuse wire is made of:",
        "o": [
          "copper",
          "tin-lead alloy with high resistivity & low mp",
          "iron",
          "tungsten"
        ],
        "a": "B",
        "e": "Fuse wire: high resistivity, low melting point (tin-lead alloy)."
      },
      {
        "q": "A 60 W bulb at 240 V draws current:",
        "o": [
          "0.25 A",
          "0.5 A",
          "0.4 A",
          "4 A"
        ],
        "a": "A",
        "e": "I = P/V = 60/240 = 0.25 A."
      },
      {
        "q": "Resistance of filament of a bulb at operating temperature compared to cold is:",
        "o": [
          "same",
          "lower",
          "higher",
          "zero"
        ],
        "a": "C",
        "e": "Metallic filament → hot R is much higher."
      },
      {
        "q": "In a household wiring, appliances are connected in:",
        "o": [
          "series",
          "parallel",
          "mixed",
          "random"
        ],
        "a": "B",
        "e": "Parallel → same voltage across each, independent operation."
      },
      {
        "q": "In house wiring, the earth wire is:",
        "o": [
          "same as live",
          "green-coloured safety wire at zero potential",
          "always red",
          "carries current always"
        ],
        "a": "B",
        "e": "Green/yellow earth wire connects to body to protect from shock."
      },
      {
        "q": "Drift velocity of electrons in a metal is of order:",
        "o": [
          "10⁶ m/s",
          "10⁻⁴ m/s",
          "10⁸ m/s",
          "10² m/s"
        ],
        "a": "B",
        "e": "Typical drift velocity ≈ 10⁻⁴ m/s."
      },
      {
        "q": "Current density is a:",
        "o": [
          "scalar",
          "vector",
          "tensor",
          "pseudovector"
        ],
        "a": "B",
        "e": "J⃗ = I/A along the direction of current."
      },
      {
        "q": "A copper wire carrying current I is bent into a circle. Current density at any cross-section:",
        "o": [
          "remains I/A",
          "becomes zero",
          "infinite",
          "decreases"
        ],
        "a": "A",
        "e": "Same cross-section area → same J = I/A."
      },
      {
        "q": "Relation between current I and drift velocity vd is:",
        "o": [
          "I = neAvd",
          "I = neAvd²",
          "I = nA/vd",
          "I = nvd/(eA)"
        ],
        "a": "A",
        "e": "I = neAvd."
      },
      {
        "q": "If the temperature of a conductor increases, relaxation time τ:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "zero"
        ],
        "a": "B",
        "e": "More collisions → τ decreases."
      },
      {
        "q": "Resistivity ρ is related to relaxation time τ by:",
        "o": [
          "ρ = m/(ne²τ)",
          "ρ = ne²τ/m",
          "ρ = neτ/m",
          "ρ = mτ/(ne²)"
        ],
        "a": "A",
        "e": "ρ = m/(ne²τ)."
      },
      {
        "q": "Conductivity σ = 1/ρ in terms of mobility μ:",
        "o": [
          "σ = neμ",
          "σ = ne/μ",
          "σ = ne²μ",
          "σ = nμ/e"
        ],
        "a": "A",
        "e": "σ = neμ where μ = eτ/m."
      },
      {
        "q": "When a metallic wire is heated, its resistance:",
        "o": [
          "decreases",
          "increases",
          "remains same",
          "becomes zero"
        ],
        "a": "B",
        "e": "Metals → positive temperature coefficient → R increases."
      },
      {
        "q": "Kirchhoff's junction rule is based on:",
        "o": [
          "conservation of energy",
          "conservation of charge",
          "conservation of momentum",
          "conservation of mass"
        ],
        "a": "B",
        "e": "ΣI = 0 at a junction → charge conservation."
      },
      {
        "q": "Kirchhoff's loop rule is based on:",
        "o": [
          "conservation of charge",
          "conservation of energy",
          "conservation of momentum",
          "conservation of mass"
        ],
        "a": "B",
        "e": "ΣΔV = 0 around closed loop → energy conservation."
      },
      {
        "q": "In a balanced Wheatstone bridge (P/Q = R/S), galvanometer current is:",
        "o": [
          "maximum",
          "zero",
          "half of total",
          "infinite"
        ],
        "a": "B",
        "e": "Balanced bridge → no current through galvanometer."
      },
      {
        "q": "Wheatstone bridge is best for measuring:",
        "o": [
          "very high resistance",
          "medium resistance (~1 Ω to 1 MΩ)",
          "very low only",
          "capacitance"
        ],
        "a": "B",
        "e": "Accurate for moderate resistance range; both extreme ranges need other methods."
      },
      {
        "q": "A metre bridge is based on the principle of:",
        "o": [
          "Ohm's law",
          "Wheatstone bridge",
          "Faraday's law",
          "Ampere's law"
        ],
        "a": "B",
        "e": "Meter bridge is a practical Wheatstone bridge."
      },
      {
        "q": "In a metre bridge experiment, balance point is at 40 cm from left with R = 6 Ω in left gap. S is:",
        "o": [
          "4 Ω",
          "9 Ω",
          "6 Ω",
          "3 Ω"
        ],
        "a": "B",
        "e": "R/S = 40/60 → S = 6×60/40 = 9 Ω."
      },
      {
        "q": "End corrections in a metre bridge account for:",
        "o": [
          "temperature",
          "resistance of connecting wires and contacts",
          "internal resistance of cell",
          "EMF of cell"
        ],
        "a": "B",
        "e": "End corrections account for end resistance / contact resistance."
      },
      {
        "q": "Potentiometer measures emf of a cell accurately because:",
        "o": [
          "it draws no current at balance",
          "it draws large current",
          "it uses high voltage",
          "it uses AC"
        ],
        "a": "A",
        "e": "At balance point, no current drawn from cell → true EMF."
      },
      {
        "q": "Sensitivity of potentiometer increases with:",
        "o": [
          "decreasing length",
          "increasing length and decreasing current",
          "increasing current",
          "decreasing resistance"
        ],
        "a": "B",
        "e": "Sensitivity ∝ length; also ∝ 1/current."
      },
      {
        "q": "The potential gradient of a potentiometer wire of length 10 m and potential difference 2 V is:",
        "o": [
          "0.2 V/m",
          "2 V/m",
          "20 V/m",
          "0.02 V/m"
        ],
        "a": "A",
        "e": "k = V/L = 2/10 = 0.2 V/m."
      },
      {
        "q": "In a potentiometer, two cells of emf E₁ and E₂ give balance lengths l₁ and l₂. Then:",
        "o": [
          "E₁/E₂ = l₁/l₂",
          "E₁/E₂ = l₂/l₁",
          "E₁/E₂ = (l₁/l₂)²",
          "E₁/E₂ = l₁l₂"
        ],
        "a": "A",
        "e": "E ∝ l at balance: E₁/E₂ = l₁/l₂."
      },
      {
        "q": "A potentiometer is preferred to a voltmeter because:",
        "o": [
          "voltmeter is bulkier",
          "voltmeter draws current from circuit",
          "potentiometer uses AC",
          "potentiometer is cheaper"
        ],
        "a": "B",
        "e": "Voltmeter draws some current → measures terminal voltage not true EMF."
      },
      {
        "q": "A wire of resistivity ρ is cut into n equal parts. Resistivity of each part:",
        "o": [
          "ρ/n",
          "nρ",
          "ρ",
          "ρ/n²"
        ],
        "a": "C",
        "e": "Resistivity is a material property — unchanged."
      },
      {
        "q": "A wire of resistance R is cut into n equal parts and connected in parallel. Equivalent is:",
        "o": [
          "nR",
          "R/n",
          "R/n²",
          "n²R"
        ],
        "a": "C",
        "e": "Each R/n; n in parallel → R/n²."
      },
      {
        "q": "A cell of emf 12 V and internal resistance 2 Ω delivers current 0.5 A. Terminal voltage is:",
        "o": [
          "12 V",
          "11 V",
          "10 V",
          "13 V"
        ],
        "a": "B",
        "e": "V = E − Ir = 12 − 1 = 11 V."
      },
      {
        "q": "A battery of 10 V is connected to a 5 Ω resistor. Power dissipated is:",
        "o": [
          "2 W",
          "20 W",
          "50 W",
          "100 W"
        ],
        "a": "B",
        "e": "P = V²/R = 100/5 = 20 W."
      },
      {
        "q": "An electric heater rated 1000 W at 250 V. Its resistance is:",
        "o": [
          "62.5 Ω",
          "250 Ω",
          "1000 Ω",
          "125 Ω"
        ],
        "a": "A",
        "e": "R = V²/P = 62500/1000 = 62.5 Ω."
      },
      {
        "q": "How much energy does a 100 W bulb consume in 10 hours?",
        "o": [
          "1 kWh",
          "10 kWh",
          "100 kWh",
          "0.1 kWh"
        ],
        "a": "A",
        "e": "E = 100×10 = 1000 Wh = 1 kWh."
      },
      {
        "q": "A 1 kW heater runs 2 hrs/day for 30 days. Energy consumed:",
        "o": [
          "60 kWh",
          "30 kWh",
          "120 kWh",
          "15 kWh"
        ],
        "a": "A",
        "e": "E = 1×2×30 = 60 kWh."
      },
      {
        "q": "A 100 W bulb and 60 W bulb in parallel across 220 V. Ratio of currents:",
        "o": [
          "5:3",
          "3:5",
          "1:1",
          "25:9"
        ],
        "a": "A",
        "e": "I = P/V → I₁:I₂ = 100:60 = 5:3."
      },
      {
        "q": "The unit of resistivity is:",
        "o": [
          "Ω",
          "Ω·m",
          "Ω/m",
          "Ω·m²"
        ],
        "a": "B",
        "e": "ρ = RA/L → Ω·m."
      },
      {
        "q": "Conductance is measured in:",
        "o": [
          "ohm",
          "mho (siemens)",
          "farad",
          "henry"
        ],
        "a": "B",
        "e": "G = 1/R → mho (S)."
      },
      {
        "q": "If resistivity of a metal is 10⁻⁸ Ω·m and length 1 m, area 10⁻⁶ m², resistance is:",
        "o": [
          "10⁻² Ω",
          "10⁻³ Ω",
          "10⁻¹ Ω",
          "10 Ω"
        ],
        "a": "A",
        "e": "R = ρl/A = 10⁻⁸ × 1 / 10⁻⁶ = 10⁻² Ω."
      },
      {
        "q": "Resistivity of a semiconductor with rise in temperature:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes infinite"
        ],
        "a": "B",
        "e": "Semiconductors → negative temperature coefficient."
      },
      {
        "q": "Manganin is used to make standard resistors because:",
        "o": [
          "low resistivity, low α",
          "high resistivity, low α",
          "high α",
          "low mp"
        ],
        "a": "B",
        "e": "Manganin: high ρ and very low temperature coefficient."
      },
      {
        "q": "Carbon resistors are used for:",
        "o": [
          "high-power circuits",
          "low-power circuits",
          "transformers",
          "motors"
        ],
        "a": "B",
        "e": "Carbon resistors are cheap, small, low-wattage."
      },
      {
        "q": "Two identical cells of emf E, internal r in parallel drive R. Current:",
        "o": [
          "E/(R+r)",
          "E/(R+r/2)",
          "E/(R+2r)",
          "2E/(R+r)"
        ],
        "a": "B",
        "e": "Parallel → emf E, r/2 → I = E/(R+r/2)."
      },
      {
        "q": "Two identical cells in series drive R. Current:",
        "o": [
          "E/(R+r)",
          "E/(R+2r)",
          "2E/(R+2r)",
          "2E/(R+r)"
        ],
        "a": "C",
        "e": "Series → emf 2E, r_total 2r → I = 2E/(R+2r)."
      },
      {
        "q": "Mixed grouping of cells is used when:",
        "o": [
          "cells have different EMFs",
          "external R is very large/small",
          "cells have no internal resistance",
          "only one cell"
        ],
        "a": "B",
        "e": "Mixed grouping optimizes for extreme external resistances."
      },
      {
        "q": "The condition for maximum current from mixed grouping of cells (m rows of n cells each):",
        "o": [
          "R = mr/n",
          "R = nr/m",
          "R = mnr",
          "R = r/mn"
        ],
        "a": "A",
        "e": "R = (m/n)r gives max current."
      },
      {
        "q": "The relation between V, E and internal drop: V = E − Ir. If I increases, V:",
        "o": [
          "increases",
          "decreases",
          "constant",
          "infinite"
        ],
        "a": "B",
        "e": "More current → more internal drop → lower terminal V."
      },
      {
        "q": "A battery of emf 6 V, internal 1 Ω is short-circuited. Current:",
        "o": [
          "6 A",
          "5 A",
          "1 A",
          "0.5 A"
        ],
        "a": "A",
        "e": "I_sc = E/r = 6/1 = 6 A."
      },
      {
        "q": "A current of 2 A flows through a 5 Ω resistor for 1 min. Heat produced:",
        "o": [
          "600 J",
          "1200 J",
          "300 J",
          "2400 J"
        ],
        "a": "B",
        "e": "H = I²Rt = 4×5×60 = 1200 J."
      },
      {
        "q": "A heater of resistance 50 Ω operates at 100 V for 10 s. Heat produced:",
        "o": [
          "2000 J",
          "1000 J",
          "5000 J",
          "500 J"
        ],
        "a": "A",
        "e": "H = V²t/R = 10000×10/50 = 2000 J."
      },
      {
        "q": "The resistance of a wire is R. Its length is doubled and area halved. New resistance:",
        "o": [
          "R",
          "2R",
          "4R",
          "8R"
        ],
        "a": "C",
        "e": "R ∝ l/A → (2)/(1/2) → 4R."
      },
      {
        "q": "For a metallic wire, if the voltage across is doubled, the current:",
        "o": [
          "doubles",
          "halves",
          "remains same",
          "quadruples"
        ],
        "a": "A",
        "e": "I = V/R, R constant → I doubles."
      },
      {
        "q": "Two identical resistors R in series across V. Power dissipated is:",
        "o": [
          "V²/(4R)",
          "V²/(2R)",
          "V²/R",
          "2V²/R"
        ],
        "a": "B",
        "e": "R_eq = 2R → P = V²/(2R)."
      },
      {
        "q": "Two identical resistors R in parallel across V. Power dissipated is:",
        "o": [
          "V²/R",
          "V²/(2R)",
          "2V²/R",
          "V²/(4R)"
        ],
        "a": "C",
        "e": "R_eq = R/2 → P = 2V²/R."
      },
      {
        "q": "The resistance of a wire at 0°C is 10 Ω; at 50°C if α = 0.004 /°C:",
        "o": [
          "10 Ω",
          "12 Ω",
          "14 Ω",
          "8 Ω"
        ],
        "a": "B",
        "e": "R = R₀(1 + αΔT) = 10(1 + 0.2) = 12 Ω."
      },
      {
        "q": "In a typical house wiring, the neutral wire is:",
        "o": [
          "red",
          "blue or black",
          "green",
          "yellow"
        ],
        "a": "B",
        "e": "Blue/black is neutral; red live; green/yellow earth."
      },
      {
        "q": "A fuse of rating 5 A in a 220 V line can safely handle power up to:",
        "o": [
          "1100 W",
          "220 W",
          "4400 W",
          "500 W"
        ],
        "a": "A",
        "e": "P = VI = 220×5 = 1100 W."
      },
      {
        "q": "Resistance of a bulb is R at V. If the bulb is operated at V/2, its power:",
        "o": [
          "same",
          "half",
          "one-fourth",
          "double"
        ],
        "a": "C",
        "e": "P = V²/R → V halved → P becomes P/4."
      },
      {
        "q": "An electric iron rated 500 W at 200 V runs at 100 V. Actual power:",
        "o": [
          "500 W",
          "250 W",
          "125 W",
          "1000 W"
        ],
        "a": "C",
        "e": "P ∝ V² → V halved → P = 500/4 = 125 W."
      },
      {
        "q": "The current drawn by a 2 kW geyser at 220 V is about:",
        "o": [
          "9 A",
          "2 A",
          "22 A",
          "0.9 A"
        ],
        "a": "A",
        "e": "I = P/V = 2000/220 ≈ 9 A."
      },
      {
        "q": "Two resistors 4 Ω and 6 Ω in series across 20 V. Current:",
        "o": [
          "2 A",
          "4 A",
          "1 A",
          "0.5 A"
        ],
        "a": "A",
        "e": "R = 10 Ω → I = 2 A."
      },
      {
        "q": "Two resistors 4 Ω and 6 Ω in parallel across 12 V. Total current:",
        "o": [
          "5 A",
          "2 A",
          "3 A",
          "10 A"
        ],
        "a": "A",
        "e": "R_p = 2.4 Ω → I = 12/2.4 = 5 A."
      },
      {
        "q": "A resistance of 2 Ω has tolerance 10%. Range of resistance:",
        "o": [
          "1.8 to 2.2 Ω",
          "1.9 to 2.1 Ω",
          "1.0 to 3.0 Ω",
          "2.0 to 2.2 Ω"
        ],
        "a": "A",
        "e": "±10% of 2 = ±0.2 → 1.8 to 2.2 Ω."
      },
      {
        "q": "A carbon resistor with bands brown, black, red, gold has value:",
        "o": [
          "1 kΩ ± 5%",
          "100 Ω ± 5%",
          "10 kΩ ± 5%",
          "1 MΩ ± 5%"
        ],
        "a": "A",
        "e": "Brown=1, Black=0, Red=×10² → 1000 Ω ± 5% = 1 kΩ ± 5%."
      },
      {
        "q": "A resistor with colour bands orange, orange, orange has value:",
        "o": [
          "33 kΩ",
          "3.3 kΩ",
          "330 Ω",
          "33 Ω"
        ],
        "a": "A",
        "e": "Orange=3, Orange=3, Orange=×10³ → 33 kΩ."
      },
      {
        "q": "The maximum current that can flow through a 10 Ω resistor without exceeding 2 W is:",
        "o": [
          "√0.2 A",
          "√20 A",
          "0.2 A",
          "2 A"
        ],
        "a": "A",
        "e": "P = I²R → I = √(P/R) = √0.2 A."
      },
      {
        "q": "Terminal voltage of a cell is greater than emf when:",
        "o": [
          "current flows normally",
          "cell is being charged (current driven backwards)",
          "internal resistance is zero",
          "always"
        ],
        "a": "B",
        "e": "During charging, V = E + Ir > E."
      },
      {
        "q": "Resistance of a 1000 W heater at 100 V is:",
        "o": [
          "10 Ω",
          "100 Ω",
          "1 Ω",
          "1000 Ω"
        ],
        "a": "A",
        "e": "R = V²/P = 10000/1000 = 10 Ω."
      },
      {
        "q": "The current in a conductor increases 10% when voltage increases by:",
        "o": [
          "10%",
          "100%",
          "20%",
          "5%"
        ],
        "a": "A",
        "e": "I ∝ V → 10% increase in V → 10% in I."
      },
      {
        "q": "If R = 4 Ω and current 2 A, the voltage across is:",
        "o": [
          "2 V",
          "4 V",
          "8 V",
          "16 V"
        ],
        "a": "C",
        "e": "V = IR = 8 V."
      },
      {
        "q": "A cell of emf 2 V, internal 0.5 Ω connected to 1.5 Ω. Terminal V:",
        "o": [
          "1 V",
          "1.5 V",
          "2 V",
          "1.2 V"
        ],
        "a": "B",
        "e": "I = 2/2 = 1 A → V = E − Ir = 2 − 0.5 = 1.5 V."
      },
      {
        "q": "The equivalent resistance of three 6 Ω resistors in parallel is:",
        "o": [
          "18 Ω",
          "2 Ω",
          "6 Ω",
          "3 Ω"
        ],
        "a": "B",
        "e": "6/3 = 2 Ω."
      },
      {
        "q": "The equivalent resistance of three 6 Ω resistors in series is:",
        "o": [
          "2 Ω",
          "6 Ω",
          "18 Ω",
          "3 Ω"
        ],
        "a": "C",
        "e": "6+6+6 = 18 Ω."
      },
      {
        "q": "A 10 A current passes through a 0.5 Ω wire for 4 s. Heat produced:",
        "o": [
          "100 J",
          "200 J",
          "400 J",
          "800 J"
        ],
        "a": "B",
        "e": "H = I²Rt = 100×0.5×4 = 200 J."
      },
      {
        "q": "A 1 Ω resistor is in parallel with a 1 Ω resistor, and this combination is in series with 1 Ω. Total R:",
        "o": [
          "3 Ω",
          "1.5 Ω",
          "1 Ω",
          "2 Ω"
        ],
        "a": "B",
        "e": "1||1 = 0.5 → +1 = 1.5 Ω."
      },
      {
        "q": "A 2 Ω and 3 Ω resistor in parallel are in series with 4 Ω. Total R:",
        "o": [
          "6 Ω",
          "5.2 Ω",
          "1.2 Ω",
          "7 Ω"
        ],
        "a": "B",
        "e": "2||3 = 1.2 → +4 = 5.2 Ω."
      },
      {
        "q": "If the resistance of a wire is doubled by stretching, its resistivity:",
        "o": [
          "doubles",
          "halves",
          "unchanged",
          "four times"
        ],
        "a": "C",
        "e": "Resistivity depends on material only, unchanged."
      },
      {
        "q": "If a 40 W bulb and 100 W bulb are in series, voltage across which is higher?",
        "o": [
          "40 W bulb",
          "100 W bulb",
          "Both equal",
          "Zero"
        ],
        "a": "A",
        "e": "Series: V ∝ R; 40 W bulb has larger R → larger V."
      },
      {
        "q": "A 60 W bulb rated at 220 V is operated at 110 V. Actual power:",
        "o": [
          "60 W",
          "30 W",
          "15 W",
          "120 W"
        ],
        "a": "C",
        "e": "P ∝ V² → V halved → P = 60/4 = 15 W."
      },
      {
        "q": "The resistance of a copper wire is 5 Ω at 20°C. Its resistance at 0°C (α = 0.004/°C):",
        "o": [
          "4.6 Ω",
          "5.4 Ω",
          "5.0 Ω",
          "4.0 Ω"
        ],
        "a": "A",
        "e": "R₀ = R/(1 + αΔT) = 5/(1 + 0.08) ≈ 4.63 Ω."
      },
      {
        "q": "A cell of emf 1.5 V, internal 0.5 Ω with 1.5 Ω external. Current:",
        "o": [
          "0.75 A",
          "1 A",
          "0.5 A",
          "1.5 A"
        ],
        "a": "A",
        "e": "I = E/(R+r) = 0.75 A."
      },
      {
        "q": "Equivalent of (3Ω+3Ω series) in parallel with 3Ω:",
        "o": [
          "2 Ω",
          "3 Ω",
          "4.5 Ω",
          "6 Ω"
        ],
        "a": "A",
        "e": "6||3 = 2 Ω."
      }
    ]
  },
  "ch4": {
    "title": "Ch 4 – Moving Charges & Magnetism",
    "questions": [
      {
        "q": "Magnetic force on a moving charge is zero when angle between velocity and magnetic field is:",
        "o": [
          "0° or 180°",
          "90°",
          "45°",
          "60°"
        ],
        "a": "A",
        "e": "F = qvB sinθ = 0 when θ = 0° or 180°."
      },
      {
        "q": "A charged particle enters a uniform magnetic field perpendicular to it. Its path is:",
        "o": [
          "Straight line",
          "Circle",
          "Parabola",
          "Helix"
        ],
        "a": "B",
        "e": "v ⊥ B → magnetic force provides centripetal force → circle."
      },
      {
        "q": "A proton and an α-particle enter same magnetic field perpendicularly with same velocity. Ratio of radii is:",
        "o": [
          "1 : 2",
          "1 : 4",
          "2 : 1",
          "1 : 1"
        ],
        "a": "A",
        "e": "r = mv/qB → r_p/r_α = (m/e)/(4m/2e) = 1/2."
      },
      {
        "q": "If kinetic energy of a charged particle moving perpendicular to magnetic field is doubled, radius of path becomes:",
        "o": [
          "same",
          "√2 times",
          "2 times",
          "4 times"
        ],
        "a": "B",
        "e": "r ∝ √K → radius becomes √2 times."
      },
      {
        "q": "If momentum of a charged particle in magnetic field is doubled, radius of circular path:",
        "o": [
          "halves",
          "same",
          "doubles",
          "four times"
        ],
        "a": "C",
        "e": "r = p/qB → p doubled → r doubled."
      },
      {
        "q": "Time period of revolution of a charged particle in uniform magnetic field depends on:",
        "o": [
          "speed",
          "radius",
          "q/m and B",
          "mass only"
        ],
        "a": "C",
        "e": "T = 2πm/qB → depends on q/m and B."
      },
      {
        "q": "Cyclotron frequency of a charged particle is:",
        "o": [
          "qB/2πm",
          "2πm/qB",
          "qB/m",
          "mv/qB"
        ],
        "a": "A",
        "e": "f = qB/(2πm)."
      },
      {
        "q": "A cyclotron cannot accelerate:",
        "o": [
          "proton",
          "α-particle",
          "electron",
          "neutron"
        ],
        "a": "D",
        "e": "Neutron is neutral → cannot be accelerated by electric field."
      },
      {
        "q": "In a velocity selector, charged particle goes undeflected when:",
        "o": [
          "v = E/B",
          "v = EB",
          "v = B/E",
          "v = E²/B"
        ],
        "a": "A",
        "e": "Electric force balances magnetic force: qE = qvB → v = E/B."
      },
      {
        "q": "An electron accelerated through potential V enters perpendicular magnetic field B. Radius of path is:",
        "o": [
          "√(2mV/eB²)",
          "√(2meV)/B",
          "√(2mV)/eB",
          "mV/eB"
        ],
        "a": "A",
        "e": "r = √(2mV/eB²)."
      },
      {
        "q": "Magnetic force does no work on a moving charged particle because:",
        "o": [
          "force is zero",
          "force is always perpendicular to velocity",
          "charge is small",
          "field is uniform"
        ],
        "a": "B",
        "e": "F ⊥ v → W = F·v = 0."
      },
      {
        "q": "Kinetic energy of a charged particle moving in a uniform magnetic field:",
        "o": [
          "increases",
          "decreases",
          "remains constant",
          "becomes zero"
        ],
        "a": "C",
        "e": "Magnetic force does no work → KE constant."
      },
      {
        "q": "Direction of magnetic force on a positive charge moving in magnetic field is given by:",
        "o": [
          "Fleming's left hand rule",
          "Fleming's right hand rule",
          "Lenz's law",
          "Ohm's law"
        ],
        "a": "A",
        "e": "Fleming's left hand rule gives force direction on moving charge/current."
      },
      {
        "q": "For a negative charge moving in magnetic field, magnetic force direction is:",
        "o": [
          "same as positive charge",
          "opposite to positive charge",
          "perpendicular to both only",
          "zero"
        ],
        "a": "B",
        "e": "F = q(v × B); negative q reverses direction."
      },
      {
        "q": "A charged particle moving parallel to magnetic field experiences force:",
        "o": [
          "maximum",
          "zero",
          "qvB",
          "qvB/2"
        ],
        "a": "B",
        "e": "v ∥ B → sinθ = 0 → F = 0."
      },
      {
        "q": "A charge at rest in a magnetic field experiences force:",
        "o": [
          "qvB",
          "zero",
          "qE",
          "infinite"
        ],
        "a": "B",
        "e": "v = 0 → F = 0."
      },
      {
        "q": "Magnetic force on a moving charge is maximum when velocity is:",
        "o": [
          "parallel to B",
          "antiparallel to B",
          "perpendicular to B",
          "at 30° to B"
        ],
        "a": "C",
        "e": "F = qvB sinθ; max at θ = 90°."
      },
      {
        "q": "SI unit of specific charge q/m is:",
        "o": [
          "C/kg",
          "kg/C",
          "C·kg",
          "N/C"
        ],
        "a": "A",
        "e": "Specific charge unit = C/kg."
      },
      {
        "q": "Magnetic rigidity of a charged particle is given by:",
        "o": [
          "p/qB",
          "qB/p",
          "pB/q",
          "q/pB"
        ],
        "a": "A",
        "e": "Rigidity = p/qB (radius of path)."
      },
      {
        "q": "Ratio of q/m for α-particle to proton is:",
        "o": [
          "1 : 2",
          "2 : 1",
          "1 : 4",
          "4 : 1"
        ],
        "a": "A",
        "e": "α: q/m = 2e/4m = e/2m; proton: e/m → ratio 1:2."
      },
      {
        "q": "Magnetic field due to an infinitely long straight wire carrying current I at distance r is:",
        "o": [
          "μ₀I/(2πr)",
          "μ₀I/(4πr)",
          "μ₀I/(2r)",
          "μ₀I r/(2π)"
        ],
        "a": "A",
        "e": "B = μ₀I/(2πr)."
      },
      {
        "q": "Magnetic field at the centre of a circular loop of radius R carrying current I is:",
        "o": [
          "μ₀I/(2R)",
          "μ₀I/(4πR)",
          "μ₀I/(2πR)",
          "μ₀I R/2"
        ],
        "a": "A",
        "e": "B = μ₀I/(2R)."
      },
      {
        "q": "Magnetic field on the axis of a circular loop of radius R, current I, at distance x from centre is:",
        "o": [
          "μ₀IR²/(2(R²+x²)^(3/2))",
          "μ₀I/(2R)",
          "μ₀I/(2πx)",
          "μ₀IR/(2x²)"
        ],
        "a": "A",
        "e": "B_axis = μ₀IR²/[2(R²+x²)^(3/2)]."
      },
      {
        "q": "Magnetic field at a point near one end of a semi-infinite straight wire at perpendicular distance r is:",
        "o": [
          "μ₀I/(4πr)",
          "μ₀I/(2πr)",
          "μ₀I/(πr)",
          "zero"
        ],
        "a": "A",
        "e": "Semi-infinite wire: B = μ₀I/(4πr)."
      },
      {
        "q": "Magnetic field at the centre of a circular arc of radius R subtending angle θ (radian) is:",
        "o": [
          "μ₀Iθ/(4πR)",
          "μ₀I/(2R)",
          "μ₀Iθ/(2R)",
          "μ₀I/(4πRθ)"
        ],
        "a": "A",
        "e": "B = μ₀Iθ/(4πR)."
      },
      {
        "q": "Magnetic field at the centre of a semicircular current loop of radius R is:",
        "o": [
          "μ₀I/(4R)",
          "μ₀I/(2R)",
          "μ₀I/(2πR)",
          "zero"
        ],
        "a": "A",
        "e": "Half of full loop → μ₀I/(4R)."
      },
      {
        "q": "A point lies on the axis of a straight current carrying wire. Magnetic field at that point is:",
        "o": [
          "maximum",
          "zero",
          "μ₀I/2πr",
          "infinite"
        ],
        "a": "B",
        "e": "dl ∥ r → dl × r = 0 → B = 0."
      },
      {
        "q": "According to Biot-Savart law, magnetic field dB is proportional to:",
        "o": [
          "dl/r",
          "dl/r²",
          "dl²/r",
          "r/dl²"
        ],
        "a": "B",
        "e": "dB ∝ I dl sinθ / r²."
      },
      {
        "q": "Direction of magnetic field around a straight current carrying wire is given by:",
        "o": [
          "Right hand thumb rule",
          "Fleming's left hand rule",
          "Lenz's law",
          "Ampere's law"
        ],
        "a": "A",
        "e": "Right hand thumb rule gives B direction around straight wire."
      },
      {
        "q": "Value of permeability of free space μ₀ is:",
        "o": [
          "4π × 10⁻⁷ T·m/A",
          "8.85 × 10⁻¹² F/m",
          "9 × 10⁹ N·m²/C²",
          "1.6 × 10⁻¹⁹ C"
        ],
        "a": "A",
        "e": "μ₀ = 4π × 10⁻⁷ T·m/A."
      },
      {
        "q": "Magnetic field inside a toroid of N turns, radius r, current I is:",
        "o": [
          "μ₀NI/(2πr)",
          "μ₀NI/(2r)",
          "μ₀I/(2πr)",
          "μ₀NI r"
        ],
        "a": "A",
        "e": "B = μ₀NI/(2πr)."
      },
      {
        "q": "Magnetic field inside a long solenoid with n turns per unit length is:",
        "o": [
          "μ₀nI",
          "μ₀nI/2",
          "μ₀I/(2πn)",
          "μ₀n²I"
        ],
        "a": "A",
        "e": "B = μ₀nI."
      },
      {
        "q": "Magnetic field at the end of a long solenoid is:",
        "o": [
          "μ₀nI",
          "μ₀nI/2",
          "2μ₀nI",
          "zero"
        ],
        "a": "B",
        "e": "At end → half of central value = μ₀nI/2."
      },
      {
        "q": "Force per unit length between two long parallel wires carrying currents I₁ and I₂ separated by d is:",
        "o": [
          "μ₀I₁I₂/(2πd)",
          "μ₀I₁I₂/(4πd)",
          "μ₀(I₁+I₂)/(2πd)",
          "μ₀I₁I₂ d/2π"
        ],
        "a": "A",
        "e": "F/L = μ₀I₁I₂/(2πd)."
      },
      {
        "q": "Two parallel wires carrying currents in same direction:",
        "o": [
          "attract each other",
          "repel each other",
          "no force",
          "rotate"
        ],
        "a": "A",
        "e": "Same direction currents → attractive force."
      },
      {
        "q": "Two parallel wires carrying currents in opposite directions:",
        "o": [
          "attract",
          "repel",
          "no force",
          "both attract and repel"
        ],
        "a": "B",
        "e": "Opposite currents → repulsive force."
      },
      {
        "q": "The ampere is defined on the basis of:",
        "o": [
          "force between two parallel current carrying wires",
          "charge on electron",
          "Ohm's law",
          "Faraday's law"
        ],
        "a": "A",
        "e": "1 A defined from force per metre between two long parallel wires."
      },
      {
        "q": "Two long parallel wires carry equal currents in opposite directions. Magnetic field at midpoint is:",
        "o": [
          "zero",
          "μ₀I/(πd)",
          "μ₀I/(2πd)",
          "2μ₀I/d"
        ],
        "a": "B",
        "e": "Fields add: B = 2 × μ₀I/(2π(d/2)) = μ₀I/(πd)."
      },
      {
        "q": "Two long parallel wires carry equal currents in same direction. Magnetic field at midpoint is:",
        "o": [
          "zero",
          "μ₀I/(πd)",
          "μ₀I/(2πd)",
          "2μ₀I/d"
        ],
        "a": "A",
        "e": "Equal and opposite fields cancel → B = 0."
      },
      {
        "q": "Magnetic field at the centre of a circular current loop is directed:",
        "o": [
          "along plane of loop",
          "perpendicular to plane of loop",
          "radially outward",
          "along radius"
        ],
        "a": "B",
        "e": "B is normal to the plane of loop."
      },
      {
        "q": "Magnetic field lines around a straight current carrying wire are:",
        "o": [
          "straight lines parallel to wire",
          "concentric circles",
          "radial lines",
          "elliptical"
        ],
        "a": "B",
        "e": "B lines are concentric circles around wire."
      },
      {
        "q": "Magnetic field due to a current element at a point along the line of element is:",
        "o": [
          "maximum",
          "zero",
          "μ₀I/2πr",
          "infinite"
        ],
        "a": "B",
        "e": "dl ∥ r → sinθ = 0 → dB = 0."
      },
      {
        "q": "For a circular loop, if radius is increased keeping current same, magnetic field at centre:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes infinite"
        ],
        "a": "B",
        "e": "B = μ₀I/2R → R increases → B decreases."
      },
      {
        "q": "If current in a circular loop is doubled, magnetic field at centre:",
        "o": [
          "halves",
          "same",
          "doubles",
          "four times"
        ],
        "a": "C",
        "e": "B ∝ I → doubled."
      },
      {
        "q": "If radius of a circular current loop is halved, magnetic field at centre:",
        "o": [
          "halves",
          "same",
          "doubles",
          "four times"
        ],
        "a": "C",
        "e": "B ∝ 1/R → halved radius → doubled B."
      },
      {
        "q": "1 tesla is equal to:",
        "o": [
          "1 N/(A·m)",
          "1 N·A/m",
          "1 A/(N·m)",
          "1 Wb·m"
        ],
        "a": "A",
        "e": "1 T = 1 N/(A·m)."
      },
      {
        "q": "1 gauss is equal to:",
        "o": [
          "10⁻⁴ T",
          "10⁴ T",
          "10⁻² T",
          "1 T"
        ],
        "a": "A",
        "e": "1 gauss = 10⁻⁴ tesla."
      },
      {
        "q": "Ampere's circuital law is:",
        "o": [
          "∮B⃗·dl⃗ = μ₀I_enclosed",
          "∮E⃗·dl⃗ = q/ε₀",
          "∮B⃗·dA⃗ = 0",
          "∮B⃗·dl⃗ = μ₀I/r"
        ],
        "a": "A",
        "e": "∮B·dl = μ₀I_enclosed."
      },
      {
        "q": "Ampere's circuital law is valid for:",
        "o": [
          "only circular paths",
          "any closed path",
          "only straight paths",
          "only solenoid"
        ],
        "a": "B",
        "e": "Valid for any closed path."
      },
      {
        "q": "Magnetic field inside a hollow current carrying cylindrical conductor (no current inside cavity) is:",
        "o": [
          "zero",
          "μ₀I/2πr",
          "μ₀Ir/2πR²",
          "infinite"
        ],
        "a": "A",
        "e": "No enclosed current inside → B = 0."
      },
      {
        "q": "Magnetic field outside a long cylindrical conductor carrying uniform current I at distance r>R is:",
        "o": [
          "μ₀I/(2πr)",
          "μ₀Ir/(2πR²)",
          "μ₀I/(2R)",
          "zero"
        ],
        "a": "A",
        "e": "Outside behaves like line current: B = μ₀I/(2πr)."
      },
      {
        "q": "Magnetic field inside a solid cylindrical conductor of radius R carrying uniform current I at r<R is:",
        "o": [
          "μ₀I/(2πr)",
          "μ₀Ir/(2πR²)",
          "μ₀I/(2R)",
          "zero"
        ],
        "a": "B",
        "e": "B = μ₀Ir/(2πR²)."
      },
      {
        "q": "Inside a long solenoid, magnetic field is:",
        "o": [
          "zero",
          "uniform",
          "maximum at ends",
          "radial"
        ],
        "a": "B",
        "e": "Uniform and parallel to axis inside long solenoid."
      },
      {
        "q": "Magnetic field outside an ideal toroid is:",
        "o": [
          "zero",
          "μ₀NI/2πr",
          "μ₀nI",
          "infinite"
        ],
        "a": "A",
        "e": "Outside toroid, enclosed current = 0 → B = 0."
      },
      {
        "q": "Ampere's circuital law is most useful when current distribution has:",
        "o": [
          "no symmetry",
          "high symmetry",
          "random shape",
          "only point charges"
        ],
        "a": "B",
        "e": "Useful for symmetric current distributions."
      },
      {
        "q": "For a closed loop enclosing no current, ∮B⃗·dl⃗ is:",
        "o": [
          "μ₀I",
          "zero",
          "infinite",
          "negative"
        ],
        "a": "B",
        "e": "No enclosed current → line integral zero."
      },
      {
        "q": "Force on a straight conductor of length L carrying current I in magnetic field B at angle θ is:",
        "o": [
          "BIL sinθ",
          "BIL cosθ",
          "BIL tanθ",
          "BIL"
        ],
        "a": "A",
        "e": "F = BIL sinθ."
      },
      {
        "q": "Force on a current carrying conductor is maximum when it is:",
        "o": [
          "parallel to B",
          "perpendicular to B",
          "at 45° to B",
          "antiparallel"
        ],
        "a": "B",
        "e": "F = BIL sinθ max at θ = 90°."
      },
      {
        "q": "Force on a current carrying conductor parallel to magnetic field is:",
        "o": [
          "BIL",
          "zero",
          "BIL/2",
          "2BIL"
        ],
        "a": "B",
        "e": "θ = 0 → sinθ = 0 → F = 0."
      },
      {
        "q": "Force on a semicircular wire of radius R carrying current I in uniform magnetic field B (plane perpendicular to B) is:",
        "o": [
          "BIR",
          "2BIR",
          "πBIR",
          "zero"
        ],
        "a": "B",
        "e": "Effective length = diameter = 2R → F = 2BIR."
      },
      {
        "q": "Net force on a closed current loop placed in uniform magnetic field is:",
        "o": [
          "zero",
          "BIL",
          "2BIL",
          "infinite"
        ],
        "a": "A",
        "e": "Vector sum of forces on closed loop = 0 in uniform B."
      },
      {
        "q": "Torque on a rectangular current loop of N turns, area A, current I in field B at angle θ is:",
        "o": [
          "NIAB sinθ",
          "NIAB cosθ",
          "NIAB tanθ",
          "NIAB"
        ],
        "a": "A",
        "e": "τ = NIAB sinθ."
      },
      {
        "q": "Torque on a current loop is maximum when angle between normal and magnetic field is:",
        "o": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "a": "C",
        "e": "τ = NIAB sinθ max at θ = 90°."
      },
      {
        "q": "SI unit of magnetic dipole moment is:",
        "o": [
          "A·m²",
          "A/m",
          "T·m",
          "N/A"
        ],
        "a": "A",
        "e": "Magnetic moment unit = A·m²."
      },
      {
        "q": "Moving coil galvanometer works on the principle of:",
        "o": [
          "torque on current loop in magnetic field",
          "electromagnetic induction",
          "Hall effect",
          "thermoelectric effect"
        ],
        "a": "A",
        "e": "Galvanometer → torque on current carrying coil."
      },
      {
        "q": "In a moving coil galvanometer, restoring torque is proportional to:",
        "o": [
          "current",
          "deflection θ",
          "magnetic field",
          "area"
        ],
        "a": "B",
        "e": "Restoring torque ∝ θ (spring)."
      },
      {
        "q": "Current sensitivity of a moving coil galvanometer is:",
        "o": [
          "NAB/k",
          "k/NAB",
          "NABk",
          "N/kAB"
        ],
        "a": "A",
        "e": "θ/I = NAB/k."
      },
      {
        "q": "A galvanometer is converted into a voltmeter by connecting:",
        "o": [
          "low resistance in series",
          "high resistance in series",
          "low resistance in parallel",
          "high resistance in parallel"
        ],
        "a": "B",
        "e": "High resistance in series → voltmeter."
      },
      {
        "q": "A galvanometer is converted into an ammeter by connecting:",
        "o": [
          "low resistance in series",
          "low resistance in parallel",
          "high resistance in series",
          "high resistance in parallel"
        ],
        "a": "B",
        "e": "Low resistance shunt in parallel → ammeter."
      },
      {
        "q": "Shunt resistance S for converting galvanometer (G, Ig) to ammeter range I is:",
        "o": [
          "IgG/(I−Ig)",
          "G(I−Ig)/Ig",
          "IgG/(I+Ig)",
          "G/I"
        ],
        "a": "A",
        "e": "S = IgG/(I−Ig)."
      },
      {
        "q": "Series resistance R for converting galvanometer (G, Vg) to voltmeter range V is:",
        "o": [
          "G(V/Vg−1)",
          "G(Vg/V−1)",
          "GV/Vg",
          "G/(V−Vg)"
        ],
        "a": "A",
        "e": "R = G(V/Vg − 1)."
      },
      {
        "q": "Resistance of an ideal voltmeter is:",
        "o": [
          "zero",
          "finite",
          "infinite",
          "negative"
        ],
        "a": "C",
        "e": "Ideal voltmeter → infinite resistance."
      },
      {
        "q": "The scale of a moving coil galvanometer is uniform because:",
        "o": [
          "torque ∝ θ",
          "torque ∝ I",
          "torque ∝ I²",
          "torque ∝ B²"
        ],
        "a": "B",
        "e": "Torque ∝ I and restoring torque ∝ θ → θ ∝ I (linear)."
      },
      {
        "q": "Radial magnetic field in a moving coil galvanometer is used to:",
        "o": [
          "make torque independent of coil orientation",
          "decrease sensitivity",
          "increase resistance",
          "stop current"
        ],
        "a": "A",
        "e": "Radial field makes torque always maximum and independent of angle."
      },
      {
        "q": "Soft iron core in a moving coil galvanometer is used to:",
        "o": [
          "decrease magnetic field",
          "increase magnetic field and make it radial",
          "increase resistance",
          "decrease torque"
        ],
        "a": "B",
        "e": "Soft iron core strengthens field and makes it radial."
      },
      {
        "q": "Damping in a moving coil galvanometer is provided by:",
        "o": [
          "air friction only",
          "eddy currents in metal frame",
          "spring",
          "magnet"
        ],
        "a": "B",
        "e": "Eddy currents in metal frame damp oscillations."
      },
      {
        "q": "Hall voltage across a conductor of thickness t, current I in magnetic field B is:",
        "o": [
          "IB/(net)",
          "I/(neBt)",
          "neIB/t",
          "IBt/(ne)"
        ],
        "a": "A",
        "e": "V_H = IB/(n e t)."
      },
      {
        "q": "Sign of Hall voltage helps to determine:",
        "o": [
          "type of charge carriers",
          "mass of electron",
          "resistance of wire",
          "current direction only"
        ],
        "a": "A",
        "e": "Hall sign → electrons or holes."
      },
      {
        "q": "Hall effect is used to measure:",
        "o": [
          "carrier concentration",
          "temperature only",
          "EMF of cell",
          "capacitance"
        ],
        "a": "A",
        "e": "Used to determine n and mobility."
      },
      {
        "q": "For positive charge carriers, Hall voltage polarity is:",
        "o": [
          "same as for electrons",
          "opposite to that for electrons",
          "always zero",
          "infinite"
        ],
        "a": "B",
        "e": "Positive carriers give opposite Hall sign."
      },
      {
        "q": "Magnetic dipole moment of a revolving electron is:",
        "o": [
          "evr/2",
          "evr",
          "2evr",
          "ev/r"
        ],
        "a": "A",
        "e": "μ = evr/2."
      },
      {
        "q": "Bohr magneton is equal to:",
        "o": [
          "eh/(4πm)",
          "eh/(2πm)",
          "eh/m",
          "e/(4πmh)"
        ],
        "a": "A",
        "e": "μ_B = eh/(4πm)."
      },
      {
        "q": "Torque on a magnetic dipole of moment M⃗ in magnetic field B⃗ is:",
        "o": [
          "M⃗ × B⃗",
          "M⃗ · B⃗",
          "MB",
          "M/B"
        ],
        "a": "A",
        "e": "τ = M⃗ × B⃗."
      },
      {
        "q": "Potential energy of a magnetic dipole in uniform magnetic field is:",
        "o": [
          "+M·B",
          "−M·B",
          "MB²",
          "zero"
        ],
        "a": "B",
        "e": "U = −M⃗ · B⃗."
      },
      {
        "q": "Work done in rotating a magnetic dipole from θ = 0° to θ = 180° in uniform field B is:",
        "o": [
          "MB",
          "2MB",
          "zero",
          "MB/2"
        ],
        "a": "B",
        "e": "W = MB(1−cos180°) = 2MB."
      },
      {
        "q": "For a distant point, a current loop behaves as:",
        "o": [
          "electric dipole",
          "magnetic dipole",
          "monopole",
          "capacitor"
        ],
        "a": "B",
        "e": "Current loop → magnetic dipole field at large distance."
      },
      {
        "q": "Voltage sensitivity of a moving coil galvanometer is:",
        "o": [
          "NAB/(kG)",
          "NABG/k",
          "kG/NAB",
          "NABkG"
        ],
        "a": "A",
        "e": "Voltage sensitivity = NAB/(kG)."
      },
      {
        "q": "A galvanometer has G = 50 Ω and Ig = 1 mA. To convert it into 10 A ammeter, shunt resistance is about:",
        "o": [
          "0.005 Ω",
          "0.5 Ω",
          "5 Ω",
          "50 Ω"
        ],
        "a": "A",
        "e": "S = IgG/(I−Ig) ≈ 10⁻³×50/10 = 0.005 Ω."
      },
      {
        "q": "A galvanometer has G = 50 Ω and Ig = 1 mA. To convert it into 10 V voltmeter, series resistance is about:",
        "o": [
          "9950 Ω",
          "9500 Ω",
          "5000 Ω",
          "10000 Ω"
        ],
        "a": "A",
        "e": "R = G(V/Vg −1), Vg=IgG=0.05V → R≈50(200−1)=9950 Ω."
      },
      {
        "q": "Maximum kinetic energy of a charged particle in a cyclotron of radius R is:",
        "o": [
          "q²B²R²/(2m)",
          "qBR/m",
          "qB²R²/(2m)",
          "q²B²R²/m"
        ],
        "a": "A",
        "e": "K_max = q²B²R²/(2m)."
      },
      {
        "q": "Ratio of cyclotron frequencies of α-particle and proton is:",
        "o": [
          "1 : 2",
          "2 : 1",
          "1 : 4",
          "4 : 1"
        ],
        "a": "A",
        "e": "f ∝ q/m → α/proton = 1/2."
      },
      {
        "q": "Ratio of radii of α-particle and proton with same kinetic energy in same magnetic field is:",
        "o": [
          "1 : 1",
          "1 : 2",
          "2 : 1",
          "1 : 4"
        ],
        "a": "A",
        "e": "r = √(2mK)/qB → α/proton = √4/2 = 1."
      },
      {
        "q": "Magnetic field at centre of a circular arc of 3/4 of a circle of radius R is:",
        "o": [
          "3μ₀I/(8R)",
          "μ₀I/(2R)",
          "3μ₀I/(4R)",
          "μ₀I/(8R)"
        ],
        "a": "A",
        "e": "θ = 3π/2 → B = μ₀Iθ/(4πR) = 3μ₀I/(8R)."
      },
      {
        "q": "An electron moves at 30° to magnetic field B. Magnetic force on it is:",
        "o": [
          "evB",
          "evB/2",
          "evB√3/2",
          "zero"
        ],
        "a": "B",
        "e": "F = evB sin30° = evB/2."
      },
      {
        "q": "Pitch of helical path of a charged particle in magnetic field is:",
        "o": [
          "v cosθ × T",
          "v sinθ × T",
          "v × T",
          "vT/sinθ"
        ],
        "a": "A",
        "e": "Pitch = velocity component along B × time period = v cosθ T."
      },
      {
        "q": "Magnetic field lines:",
        "o": [
          "start at north pole and end at south pole only",
          "form closed loops",
          "intersect each other",
          "are always straight"
        ],
        "a": "B",
        "e": "Magnetic field lines form closed continuous loops."
      },
      {
        "q": "Magnetic monopole:",
        "o": [
          "exists in nature",
          "does not exist",
          "exists in magnets",
          "exists in electrons"
        ],
        "a": "B",
        "e": "Isolated magnetic monopoles do not exist."
      },
      {
        "q": "A current loop placed in a non-uniform magnetic field experiences:",
        "o": [
          "only torque",
          "net force and torque",
          "neither force nor torque",
          "only force"
        ],
        "a": "B",
        "e": "Non-uniform B → unequal forces → net force + torque."
      },
      {
        "q": "A moving coil galvanometer converted to ammeter has resistance:",
        "o": [
          "increased",
          "decreased",
          "same",
          "infinite"
        ],
        "a": "B",
        "e": "Shunt in parallel decreases effective resistance."
      },
      {
        "q": "Charged particle at 60° to B. Force:",
        "o": [
          "qvB",
          "qvB/2",
          "qvB√3/2",
          "zero"
        ],
        "a": "C",
        "e": "F = qvB sin60°."
      }
    ]
  },
  "ch5": {
    "title": "Ch 5 – Magnetism & Matter",
    "questions": [
      {
        "q": "Magnetic field lines always form:",
        "o": [
          "open curves",
          "closed continuous loops",
          "straight lines",
          "radial lines"
        ],
        "a": "B",
        "e": "Magnetic field lines form closed loops (no monopoles)."
      },
      {
        "q": "Isolated magnetic monopoles:",
        "o": [
          "exist in nature",
          "do not exist",
          "exist in bar magnets",
          "exist in electrons"
        ],
        "a": "B",
        "e": "Magnetic monopoles do not exist; poles always occur in pairs."
      },
      {
        "q": "A bar magnet is cut into two equal halves perpendicular to its length. Each part is:",
        "o": [
          "a monopole",
          "a new dipole with reduced moment",
          "non-magnetic",
          "demagnetised"
        ],
        "a": "B",
        "e": "Each half becomes an independent dipole with smaller moment."
      },
      {
        "q": "A bar magnet is cut into n equal parts along its length. Moment of each piece:",
        "o": [
          "M",
          "M/n",
          "nM",
          "M/n²"
        ],
        "a": "B",
        "e": "Parallel cut → moment of each piece M/n."
      },
      {
        "q": "A bar magnet is cut into n equal parts transverse to its length. Moment of each piece:",
        "o": [
          "M",
          "M/n",
          "nM",
          "M/n²"
        ],
        "a": "B",
        "e": "Transverse cut → each piece has moment M/n."
      },
      {
        "q": "Magnetic moment of a bar magnet depends on:",
        "o": [
          "pole strength and length only",
          "mass and volume",
          "color",
          "temperature only"
        ],
        "a": "A",
        "e": "M = m × 2l (pole strength × magnetic length)."
      },
      {
        "q": "Magnetic length of a magnet is related to its geometrical length L by:",
        "o": [
          "L_m = L",
          "L_m = 5L/6",
          "L_m = 6L/5",
          "L_m = L/2"
        ],
        "a": "B",
        "e": "Magnetic length ≈ 5/6 of geometrical length."
      },
      {
        "q": "SI unit of magnetic pole strength is:",
        "o": [
          "A·m",
          "A/m",
          "A·m²",
          "T"
        ],
        "a": "A",
        "e": "Pole strength → A·m."
      },
      {
        "q": "Magnetic field due to a short bar magnet on its axial line at distance r is:",
        "o": [
          "μ₀(2M)/(4πr³)",
          "μ₀M/(4πr³)",
          "μ₀M/(4πr²)",
          "μ₀M/(2πr)"
        ],
        "a": "A",
        "e": "B_axial = μ₀·2M/(4πr³)."
      },
      {
        "q": "Magnetic field due to a short bar magnet on its equatorial line at distance r is:",
        "o": [
          "μ₀(2M)/(4πr³)",
          "μ₀M/(4πr³)",
          "μ₀M/(4πr²)",
          "zero"
        ],
        "a": "B",
        "e": "B_eq = μ₀M/(4πr³)."
      },
      {
        "q": "Ratio of axial to equatorial field of a short bar magnet at the same distance:",
        "o": [
          "1:1",
          "1:2",
          "2:1",
          "4:1"
        ],
        "a": "C",
        "e": "B_axial : B_eq = 2 : 1."
      },
      {
        "q": "Magnetic field at a point on the axial line of a bar magnet is directed:",
        "o": [
          "along M",
          "opposite to M",
          "perpendicular to M",
          "zero"
        ],
        "a": "A",
        "e": "On axial line, B is along magnetic moment."
      },
      {
        "q": "Magnetic field at a point on equatorial line of bar magnet is directed:",
        "o": [
          "along M",
          "opposite to M",
          "perpendicular to M",
          "zero"
        ],
        "a": "B",
        "e": "On equatorial line, B is opposite to magnetic moment."
      },
      {
        "q": "Torque on a bar magnet of moment M placed in field B at angle θ with field is:",
        "o": [
          "MB sinθ",
          "MB cosθ",
          "MB tanθ",
          "zero"
        ],
        "a": "A",
        "e": "τ = MB sinθ."
      },
      {
        "q": "Torque on a magnet is maximum when angle between M and B is:",
        "o": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "a": "C",
        "e": "τ = MB sinθ max at 90°."
      },
      {
        "q": "Potential energy of a bar magnet in uniform field is minimum when:",
        "o": [
          "M aligned with B",
          "M opposite to B",
          "M perpendicular to B",
          "never"
        ],
        "a": "A",
        "e": "U = −MB cosθ; min (−MB) at θ = 0°."
      },
      {
        "q": "Work done in rotating a magnet from θ = 0° to θ = 90° is:",
        "o": [
          "MB",
          "2MB",
          "zero",
          "MB/2"
        ],
        "a": "A",
        "e": "W = MB(1−cos90°) = MB."
      },
      {
        "q": "Work done in rotating a magnet from θ = 0° to θ = 180° is:",
        "o": [
          "MB",
          "2MB",
          "zero",
          "MB/2"
        ],
        "a": "B",
        "e": "W = MB(1−cos180°) = 2MB."
      },
      {
        "q": "Time period of oscillation of a magnet in horizontal field B_H is:",
        "o": [
          "2π√(I/MB_H)",
          "2π√(MB_H/I)",
          "2π√(I/M)",
          "2π√(MB_H)"
        ],
        "a": "A",
        "e": "T = 2π√(I/MB_H)."
      },
      {
        "q": "If moment of inertia of a suspended magnet is doubled keeping other factors same, time period becomes:",
        "o": [
          "same",
          "√2 times",
          "2 times",
          "half"
        ],
        "a": "B",
        "e": "T ∝ √I → T becomes √2 T."
      },
      {
        "q": "If magnetic moment of a magnet is quadrupled, its time period of oscillation:",
        "o": [
          "halves",
          "doubles",
          "4 times",
          "same"
        ],
        "a": "A",
        "e": "T ∝ 1/√M → 4× M → T/2."
      },
      {
        "q": "Vibration magnetometer is used to compare:",
        "o": [
          "magnetic moments of two magnets",
          "electrical resistances",
          "capacitances",
          "masses"
        ],
        "a": "A",
        "e": "Vibration magnetometer compares M of two magnets."
      },
      {
        "q": "Two magnets with moments M₁ and M₂ have same moment of inertia and same field B_H. Ratio of time periods T₁/T₂:",
        "o": [
          "√(M₁/M₂)",
          "√(M₂/M₁)",
          "M₁/M₂",
          "M₂/M₁"
        ],
        "a": "B",
        "e": "T ∝ 1/√M → T₁/T₂ = √(M₂/M₁)."
      },
      {
        "q": "Tangent law relates B (external field) and B_H as:",
        "o": [
          "B = B_H tanθ",
          "B = B_H cosθ",
          "B = B_H sinθ",
          "B = B_H cotθ"
        ],
        "a": "A",
        "e": "Tangent law: B = B_H tanθ."
      },
      {
        "q": "Magnetic potential due to a magnetic pole of strength m at distance r is:",
        "o": [
          "μ₀m/(4πr)",
          "μ₀m/(4πr²)",
          "μ₀m/(4πr³)",
          "zero"
        ],
        "a": "A",
        "e": "V_m = μ₀m/(4πr)."
      },
      {
        "q": "Magnetic potential due to a dipole at point on equatorial line is:",
        "o": [
          "zero",
          "μ₀M/(4πr²)",
          "μ₀M/(4πr³)",
          "2μ₀M/(4πr²)"
        ],
        "a": "A",
        "e": "Equatorial magnetic potential is zero."
      },
      {
        "q": "Magnetic potential on the axis of a short dipole is:",
        "o": [
          "μ₀M/(4πr²)",
          "μ₀M/(4πr³)",
          "2μ₀M/(4πr²)",
          "zero"
        ],
        "a": "A",
        "e": "V_axial = μ₀M/(4πr²)."
      },
      {
        "q": "Neutral point is a point where:",
        "o": [
          "magnet's field adds to earth's B_H",
          "magnet's field cancels earth's B_H",
          "field is maximum",
          "field is zero due to magnet only"
        ],
        "a": "B",
        "e": "At neutral point, magnet's field exactly cancels B_H."
      },
      {
        "q": "Number of neutral points on equatorial line of a bar magnet placed with N pointing North:",
        "o": [
          "zero",
          "one",
          "two",
          "infinite"
        ],
        "a": "C",
        "e": "Two neutral points, symmetrically on either side of magnet."
      },
      {
        "q": "A magnet is placed with its N-pole pointing geographic North. Neutral points lie:",
        "o": [
          "on axial line",
          "on equatorial line",
          "at both poles",
          "inside magnet"
        ],
        "a": "B",
        "e": "Neutral points on equatorial line when N → North."
      },
      {
        "q": "A magnet is placed with its N-pole pointing geographic South. Neutral points lie:",
        "o": [
          "on equatorial line",
          "on axial line",
          "at poles",
          "inside magnet"
        ],
        "a": "B",
        "e": "Neutral points on axial line (N→South, so axial)."
      },
      {
        "q": "Magnetic length is the distance between:",
        "o": [
          "two geometric ends",
          "the two effective poles",
          "centre and pole",
          "two neutral points"
        ],
        "a": "B",
        "e": "Magnetic length = distance between effective poles."
      },
      {
        "q": "Gauss A position corresponds to:",
        "o": [
          "broadside-on position",
          "end-on position",
          "centre of magnet",
          "neutral point"
        ],
        "a": "B",
        "e": "Gauss A position = end-on (axial) position."
      },
      {
        "q": "Gauss B position corresponds to:",
        "o": [
          "end-on position",
          "broadside-on (equatorial) position",
          "pole",
          "neutral point"
        ],
        "a": "B",
        "e": "Gauss B position = broadside-on (equatorial)."
      },
      {
        "q": "At end-on position, magnet field is:",
        "o": [
          "along M",
          "opposite to M",
          "perpendicular to M",
          "zero"
        ],
        "a": "A",
        "e": "End-on (axial): B along magnetic moment."
      },
      {
        "q": "At broadside-on position, magnet field is:",
        "o": [
          "along M",
          "opposite to M",
          "perpendicular to M",
          "zero"
        ],
        "a": "B",
        "e": "Broadside-on (equatorial): B opposite to M."
      },
      {
        "q": "A bar magnet is placed inside a uniform magnetic field. Net force on it is:",
        "o": [
          "zero",
          "MB",
          "2MB",
          "qE"
        ],
        "a": "A",
        "e": "Uniform field → net force zero, torque τ=MB sinθ."
      },
      {
        "q": "A bar magnet placed in a non-uniform magnetic field experiences:",
        "o": [
          "only torque",
          "net force and torque",
          "neither",
          "only force"
        ],
        "a": "B",
        "e": "Non-uniform field → unequal forces → net force + torque."
      },
      {
        "q": "A magnet of moment M is broken into two equal halves along its axis. The moments of parts are:",
        "o": [
          "M, M",
          "M/2, M/2",
          "2M, 2M",
          "0, 0"
        ],
        "a": "B",
        "e": "Parallel cut → each piece has M/2."
      },
      {
        "q": "A bar magnet has length 10 cm and pole strength 20 A·m. Its magnetic moment is:",
        "o": [
          "2 A·m²",
          "20 A·m²",
          "200 A·m²",
          "0.2 A·m²"
        ],
        "a": "A",
        "e": "M = m × 2l ≈ 20 × 0.1 = 2 A·m²."
      },
      {
        "q": "Earth's magnetic field at surface is of order:",
        "o": [
          "10⁻⁵ T",
          "10⁻¹⁰ T",
          "1 T",
          "10² T"
        ],
        "a": "A",
        "e": "Earth's field ≈ 10⁻⁵ T (0.5 gauss)."
      },
      {
        "q": "Angle between geographic meridian and magnetic meridian is called:",
        "o": [
          "dip",
          "declination",
          "horizontal component",
          "inclination"
        ],
        "a": "B",
        "e": "Declination (angle between the two meridians)."
      },
      {
        "q": "Angle made by earth's total magnetic field with horizontal is:",
        "o": [
          "declination",
          "angle of dip",
          "azimuth",
          "magnetic moment"
        ],
        "a": "B",
        "e": "Angle of dip (inclination)."
      },
      {
        "q": "At magnetic equator, angle of dip is:",
        "o": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "a": "A",
        "e": "At magnetic equator, B is horizontal → δ = 0°."
      },
      {
        "q": "At magnetic poles, angle of dip is:",
        "o": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "a": "C",
        "e": "At poles, B is vertical → δ = 90°."
      },
      {
        "q": "Relation between B, B_H and dip δ is:",
        "o": [
          "B_H = B cosδ",
          "B_H = B sinδ",
          "B_H = B tanδ",
          "B_H = B/cosδ"
        ],
        "a": "A",
        "e": "B_H = B cosδ."
      },
      {
        "q": "Relation between B, B_V and dip δ is:",
        "o": [
          "B_V = B cosδ",
          "B_V = B sinδ",
          "B_V = B tanδ",
          "B_V = B/cosδ"
        ],
        "a": "B",
        "e": "B_V = B sinδ."
      },
      {
        "q": "Relation between B, B_H and B_V is:",
        "o": [
          "B² = B_H² + B_V²",
          "B = B_H + B_V",
          "B² = B_H² − B_V²",
          "B = B_H − B_V"
        ],
        "a": "A",
        "e": "B² = B_H² + B_V²."
      },
      {
        "q": "If B_H = B_V at a place, angle of dip there is:",
        "o": [
          "0°",
          "30°",
          "45°",
          "90°"
        ],
        "a": "C",
        "e": "tanδ = B_V/B_H = 1 → δ = 45°."
      },
      {
        "q": "At a place where dip is 60° and B_H is 3 × 10⁻⁵ T, total field B is:",
        "o": [
          "3 × 10⁻⁵ T",
          "6 × 10⁻⁵ T",
          "3√2 × 10⁻⁵ T",
          "2 × 10⁻⁵ T"
        ],
        "a": "B",
        "e": "B = B_H/cos60° = 3×10⁻⁵/0.5 = 6×10⁻⁵ T."
      },
      {
        "q": "At a place, B_H = 0.4 G, B_V = 0.3 G. Total field B is:",
        "o": [
          "0.5 G",
          "0.7 G",
          "0.1 G",
          "0.25 G"
        ],
        "a": "A",
        "e": "B = √(0.4² + 0.3²) = 0.5 G."
      },
      {
        "q": "Earth's horizontal component is zero at:",
        "o": [
          "equator",
          "magnetic poles",
          "mid-latitude",
          "tropics"
        ],
        "a": "B",
        "e": "At poles, field is vertical → B_H = 0."
      },
      {
        "q": "Earth's vertical component is zero at:",
        "o": [
          "magnetic poles",
          "magnetic equator",
          "mid-latitude",
          "north pole"
        ],
        "a": "B",
        "e": "At magnetic equator, field is horizontal → B_V = 0."
      },
      {
        "q": "The elements of earth's magnetism are:",
        "o": [
          "declination, dip, B_H",
          "B_H, B_V, B",
          "B, M, τ",
          "only dip"
        ],
        "a": "A",
        "e": "Three elements: declination, dip, horizontal component."
      },
      {
        "q": "Magnetic susceptibility χ is defined as:",
        "o": [
          "M/H",
          "H/M",
          "μ/H",
          "H/μ"
        ],
        "a": "A",
        "e": "χ = M/H (intensity of magnetisation / magnetising field)."
      },
      {
        "q": "SI unit of magnetic susceptibility is:",
        "o": [
          "no unit (dimensionless)",
          "A/m",
          "T",
          "H"
        ],
        "a": "A",
        "e": "χ is dimensionless."
      },
      {
        "q": "Susceptibility of a diamagnetic material is:",
        "o": [
          "small negative",
          "small positive",
          "large positive",
          "infinite"
        ],
        "a": "A",
        "e": "Diamagnetic: χ small negative."
      },
      {
        "q": "Susceptibility of a paramagnetic material is:",
        "o": [
          "small negative",
          "small positive",
          "large positive",
          "zero"
        ],
        "a": "B",
        "e": "Paramagnetic: χ small positive."
      },
      {
        "q": "Susceptibility of a ferromagnetic material is:",
        "o": [
          "small negative",
          "small positive",
          "large positive",
          "zero"
        ],
        "a": "C",
        "e": "Ferromagnetic: χ large positive."
      },
      {
        "q": "Relative permeability of diamagnetic material is:",
        "o": [
          "slightly less than 1",
          "slightly more than 1",
          "very large",
          "zero"
        ],
        "a": "A",
        "e": "Diamagnetic: μr slightly < 1."
      },
      {
        "q": "Relative permeability of paramagnetic material is:",
        "o": [
          "slightly less than 1",
          "slightly more than 1",
          "very large",
          "zero"
        ],
        "a": "B",
        "e": "Paramagnetic: μr slightly > 1."
      },
      {
        "q": "Relative permeability of ferromagnetic material is:",
        "o": [
          "slightly less than 1",
          "slightly more than 1",
          "very large (>>1)",
          "zero"
        ],
        "a": "C",
        "e": "Ferromagnetic: μr >> 1."
      },
      {
        "q": "Diamagnetic substances are:",
        "o": [
          "weakly attracted by magnet",
          "weakly repelled by magnet",
          "strongly attracted",
          "strongly repelled"
        ],
        "a": "B",
        "e": "Diamagnetic → weakly repelled."
      },
      {
        "q": "Paramagnetic substances are:",
        "o": [
          "weakly repelled",
          "weakly attracted",
          "strongly attracted",
          "neutral"
        ],
        "a": "B",
        "e": "Paramagnetic → weakly attracted."
      },
      {
        "q": "Ferromagnetic substances are:",
        "o": [
          "weakly repelled",
          "weakly attracted",
          "strongly attracted",
          "neutral"
        ],
        "a": "C",
        "e": "Ferromagnetic → strongly attracted."
      },
      {
        "q": "Which of the following is diamagnetic?",
        "o": [
          "Water",
          "Aluminium",
          "Iron",
          "Nickel"
        ],
        "a": "A",
        "e": "Water is diamagnetic."
      },
      {
        "q": "Which of the following is paramagnetic?",
        "o": [
          "Copper",
          "Aluminium",
          "Iron",
          "Nickel"
        ],
        "a": "B",
        "e": "Aluminium is paramagnetic."
      },
      {
        "q": "Which of the following is ferromagnetic?",
        "o": [
          "Copper",
          "Water",
          "Cobalt",
          "Bismuth"
        ],
        "a": "C",
        "e": "Cobalt is ferromagnetic."
      },
      {
        "q": "Magnetic susceptibility of a diamagnetic material does not depend on:",
        "o": [
          "temperature",
          "field strength",
          "field direction",
          "shape"
        ],
        "a": "A",
        "e": "χ_dia is almost temperature-independent."
      },
      {
        "q": "Curie's law for paramagnetic material states χ ∝",
        "o": [
          "T",
          "1/T",
          "T²",
          "1/T²"
        ],
        "a": "B",
        "e": "χ = C/T (Curie's law)."
      },
      {
        "q": "Curie temperature is the temperature above which:",
        "o": [
          "ferromagnetic becomes paramagnetic",
          "paramagnetic becomes diamagnetic",
          "diamagnetic becomes paramagnetic",
          "substance becomes superconductor"
        ],
        "a": "A",
        "e": "Above Curie temp, ferromagnetic → paramagnetic."
      },
      {
        "q": "At Curie temperature, susceptibility of a ferromagnetic material:",
        "o": [
          "becomes infinite",
          "drops sharply",
          "remains constant",
          "is zero"
        ],
        "a": "B",
        "e": "At Curie point, ferromagnetism disappears; χ drops sharply."
      },
      {
        "q": "Hysteresis loop area represents:",
        "o": [
          "energy lost per cycle per unit volume",
          "magnetic moment",
          "resistivity",
          "susceptibility"
        ],
        "a": "A",
        "e": "Area of hysteresis loop = energy dissipated per cycle per unit volume."
      },
      {
        "q": "Retentivity of a material is indicated by:",
        "o": [
          "residual magnetism when H = 0",
          "maximum H",
          "slope of loop",
          "area of loop"
        ],
        "a": "A",
        "e": "Retentivity = residual magnetisation when external field is removed."
      },
      {
        "q": "Coercivity of a material is:",
        "o": [
          "residual magnetism",
          "reverse field needed to demagnetise",
          "slope of loop",
          "area of loop"
        ],
        "a": "B",
        "e": "Coercivity = reverse H to reduce M to zero."
      },
      {
        "q": "For permanent magnets, we want:",
        "o": [
          "high retentivity and high coercivity",
          "low retentivity and low coercivity",
          "high retentivity, low coercivity",
          "low retentivity, high coercivity"
        ],
        "a": "A",
        "e": "Permanent magnet: high retentivity + high coercivity."
      },
      {
        "q": "For electromagnets (soft iron cores), we want:",
        "o": [
          "high retentivity, high coercivity",
          "low retentivity, low coercivity",
          "high retentivity, low coercivity",
          "low retentivity, high coercivity"
        ],
        "a": "B",
        "e": "Soft iron: low retentivity, low coercivity."
      },
      {
        "q": "Which material is best for electromagnet cores?",
        "o": [
          "Steel",
          "Soft iron",
          "Alnico",
          "Cobalt"
        ],
        "a": "B",
        "e": "Soft iron: low coercivity → easy magnetisation."
      },
      {
        "q": "Which material is best for permanent magnets?",
        "o": [
          "Soft iron",
          "Steel or Alnico",
          "Pure iron",
          "Nickel only"
        ],
        "a": "B",
        "e": "Steel/Alnico: high coercivity and retentivity."
      },
      {
        "q": "Magnetic domains exist in:",
        "o": [
          "diamagnetic materials",
          "paramagnetic materials",
          "ferromagnetic materials",
          "all materials"
        ],
        "a": "C",
        "e": "Ferromagnetic materials have domains."
      },
      {
        "q": "In an unmagnetised ferromagnetic material, domains are:",
        "o": [
          "all aligned",
          "randomly oriented",
          "opposite",
          "zero"
        ],
        "a": "B",
        "e": "Randomly oriented → net magnetisation zero."
      },
      {
        "q": "When a ferromagnetic material is magnetised, domains:",
        "o": [
          "align in direction of external field",
          "randomise",
          "disappear",
          "reverse permanently"
        ],
        "a": "A",
        "e": "Domains align with applied field → net magnetisation."
      },
      {
        "q": "On heating a ferromagnetic material above its Curie point, domains:",
        "o": [
          "grow larger",
          "break up and material becomes paramagnetic",
          "align strongly",
          "reverse"
        ],
        "a": "B",
        "e": "Thermal agitation breaks domain order → paramagnetic."
      },
      {
        "q": "Magnetic moment of a magnet is M. If it is bent into a semicircle, its new moment:",
        "o": [
          "M",
          "2M/π",
          "πM",
          "M/2"
        ],
        "a": "B",
        "e": "Effective chord length 2R; new M = 2M/π."
      },
      {
        "q": "If a magnet is bent into a full circle, its magnetic moment is:",
        "o": [
          "M",
          "M/2",
          "2M",
          "zero"
        ],
        "a": "D",
        "e": "Complete circle → poles coincide → M = 0."
      },
      {
        "q": "Magnetic field due to a solenoid is similar to that of:",
        "o": [
          "a bar magnet",
          "a point charge",
          "an electric dipole",
          "a straight wire"
        ],
        "a": "A",
        "e": "Solenoid field resembles bar magnet field."
      },
      {
        "q": "The N-pole of a freely suspended bar magnet points towards:",
        "o": [
          "geographic North",
          "geographic South",
          "east",
          "west"
        ],
        "a": "A",
        "e": "Earth's geographic north behaves like magnetic south pole; magnet's N points geographic north."
      },
      {
        "q": "The S-pole of a magnet placed on earth's surface points towards:",
        "o": [
          "geographic North",
          "geographic South",
          "east",
          "west"
        ],
        "a": "B",
        "e": "S-pole points geographic south."
      },
      {
        "q": "Earth's geographic North pole behaves like a:",
        "o": [
          "magnetic north pole",
          "magnetic south pole",
          "magnetic monopole",
          "non-magnetic region"
        ],
        "a": "B",
        "e": "Geographic north acts as magnetic south pole."
      },
      {
        "q": "A magnet of moment M is placed in field B at angle θ = 60° from B. Torque is:",
        "o": [
          "MB/2",
          "MB√3/2",
          "MB",
          "zero"
        ],
        "a": "B",
        "e": "τ = MB sin60° = MB√3/2."
      },
      {
        "q": "A magnet of moment 2 A·m² is placed in field 5 T at 30°. Torque:",
        "o": [
          "5 N·m",
          "10 N·m",
          "2 N·m",
          "20 N·m"
        ],
        "a": "A",
        "e": "τ = MB sin30° = 2×5×0.5 = 5 N·m."
      },
      {
        "q": "Two magnets of moments M and 2M are placed end-to-end along the same axis. Resultant moment:",
        "o": [
          "M",
          "2M",
          "3M",
          "M/3"
        ],
        "a": "C",
        "e": "End-to-end → moments add → 3M."
      },
      {
        "q": "Two magnets of moments M and 2M placed antiparallel along same axis. Resultant moment:",
        "o": [
          "M",
          "2M",
          "3M",
          "M/3"
        ],
        "a": "A",
        "e": "Antiparallel → difference → M."
      },
      {
        "q": "Magnetic moment of a uniformly magnetised cylinder is:",
        "o": [
          "magnetisation × volume",
          "magnetisation/volume",
          "magnetisation × area",
          "magnetisation × length"
        ],
        "a": "A",
        "e": "M = intensity × volume."
      },
      {
        "q": "Intensity of magnetisation is defined as:",
        "o": [
          "magnetic moment per unit volume",
          "magnetic moment per unit area",
          "pole strength per unit length",
          "field per unit charge"
        ],
        "a": "A",
        "e": "M_intensity = M/V → A/m."
      },
      {
        "q": "Unit of intensity of magnetisation is:",
        "o": [
          "A/m",
          "A·m",
          "A·m²",
          "T"
        ],
        "a": "A",
        "e": "Intensity of magnetisation → A/m."
      },
      {
        "q": "Magnetic flux density B is related to H and M (intensity) by:",
        "o": [
          "B = μ₀(H + M)",
          "B = μ₀H",
          "B = μ₀M",
          "B = H/μ₀"
        ],
        "a": "A",
        "e": "B = μ₀(H + M)."
      },
      {
        "q": "Relation between μ, μ₀ and χ is:",
        "o": [
          "μ = μ₀(1 + χ)",
          "μ = μ₀(1 − χ)",
          "μ = μ₀ + χ",
          "μ = μ₀/χ"
        ],
        "a": "A",
        "e": "μ = μ₀(1 + χ) = μr μ₀."
      },
      {
        "q": "χ = −0.0001. Material is:",
        "o": [
          "paramagnetic",
          "diamagnetic",
          "ferromagnetic",
          "non-magnetic"
        ],
        "a": "B",
        "e": "Small negative χ → diamagnetic."
      },
      {
        "q": "Magnetic moment M, pole strength m. Magnetic length 2l =",
        "o": [
          "M/m",
          "m/M",
          "Mm",
          "M−m"
        ],
        "a": "A",
        "e": "2l = M/m."
      }
    ]
  },
  "ch6": {
    "title": "Ch 6 – Electromagnetic Induction",
    "questions": [
      {
        "q": "Faraday's law of electromagnetic induction states that induced emf equals:",
        "o": [
          "dΦ/dt",
          "−dΦ/dt",
          "−N dΦ/dt",
          "NΦ/t"
        ],
        "a": "C",
        "e": "e = −N dΦ/dt (for N-turn coil)."
      },
      {
        "q": "A straight conductor of length l moves with velocity v perpendicular to magnetic field B. Induced emf is:",
        "o": [
          "Blv",
          "Blv sinθ",
          "Blv cosθ",
          "Blv²"
        ],
        "a": "A",
        "e": "e = Blv (when l, v, B mutually perpendicular)."
      },
      {
        "q": "A rod of length l rotates about one end with angular velocity ω in a perpendicular field B. EMF induced between ends is:",
        "o": [
          "Blω",
          "½Bl²ω",
          "Bl²ω",
          "¼Bl²ω"
        ],
        "a": "B",
        "e": "e = ½Bl²ω."
      },
      {
        "q": "A rod of length l rotates about its centre in perpendicular field B. EMF between ends is:",
        "o": [
          "Bl²ω",
          "½Bl²ω",
          "zero",
          "2Bl²ω"
        ],
        "a": "C",
        "e": "Both halves give equal & opposite emf → net zero between ends."
      },
      {
        "q": "A coil of N turns, area A rotates with angular velocity ω in uniform field B. Peak emf is:",
        "o": [
          "NBAω",
          "NBA",
          "NBA/ω",
          "N²BAω"
        ],
        "a": "A",
        "e": "e_max = NBAω."
      },
      {
        "q": "EMF induced in a rotating coil (N, A, B, ω) is given by:",
        "o": [
          "NBAω sinωt",
          "NBAω cosωt",
          "NBAω² sinωt",
          "NBA/t"
        ],
        "a": "A",
        "e": "e = NBAω sinωt (sinusoidal)."
      },
      {
        "q": "Direction of induced current in a generator is given by:",
        "o": [
          "Fleming's right hand rule",
          "Fleming's left hand rule",
          "Lenz's law",
          "Ohm's law"
        ],
        "a": "A",
        "e": "Fleming's right hand rule for generators."
      },
      {
        "q": "Induced charge in a circuit due to change in flux ΔΦ is:",
        "o": [
          "ΔΦ·R",
          "ΔΦ/R",
          "ΔΦ·R²",
          "R/ΔΦ"
        ],
        "a": "B",
        "e": "q = ΔΦ/R (depends only on flux change, not rate)."
      },
      {
        "q": "Induced charge in a coil depends on:",
        "o": [
          "rate of change of flux",
          "time taken",
          "change in flux and resistance",
          "only resistance"
        ],
        "a": "C",
        "e": "q = ΔΦ/R; independent of time taken."
      },
      {
        "q": "A magnet is dropped through a vertical copper tube. Its acceleration is:",
        "o": [
          "g",
          "greater than g",
          "less than g",
          "zero"
        ],
        "a": "C",
        "e": "Eddy currents oppose motion (Lenz's law) → acceleration < g."
      },
      {
        "q": "A coil with N turns, area A is placed in a field B changing at rate dB/dt. EMF induced is:",
        "o": [
          "NA dB/dt",
          "−NA dB/dt",
          "−N dB/dt",
          "−NA B/t"
        ],
        "a": "B",
        "e": "e = −NA dB/dt (negative by Lenz's law)."
      },
      {
        "q": "If the flux through a coil is constant, the induced emf is:",
        "o": [
          "infinite",
          "zero",
          "maximum",
          "constant nonzero"
        ],
        "a": "B",
        "e": "e = −dΦ/dt = 0 when Φ is constant."
      },
      {
        "q": "In a conductor moving through magnetic field, the free electrons experience:",
        "o": [
          "gravitational force",
          "Lorentz force",
          "magnetic monopole force",
          "no force"
        ],
        "a": "B",
        "e": "Lorentz force causes charge separation → motional emf."
      },
      {
        "q": "A copper ring is dropped over a magnet with N-pole up. The ring:",
        "o": [
          "is attracted",
          "is repelled",
          "is unaffected",
          "rotates"
        ],
        "a": "B",
        "e": "Lenz's law → induced current opposes approach → repels."
      },
      {
        "q": "Two coils close together have mutual inductance M. Changing current in one induces:",
        "o": [
          "current only",
          "emf only",
          "both emf and current",
          "nothing"
        ],
        "a": "C",
        "e": "EMF in second coil drives current if circuit closed."
      },
      {
        "q": "SI unit of mutual inductance is:",
        "o": [
          "ohm",
          "henry",
          "farad",
          "weber"
        ],
        "a": "B",
        "e": "Mutual inductance → henry (H)."
      },
      {
        "q": "Mutual inductance between two coils depends on:",
        "o": [
          "geometry, orientation and medium",
          "only resistance",
          "only time",
          "only EMF"
        ],
        "a": "A",
        "e": "Depends on relative position, turns, area, medium."
      },
      {
        "q": "Two long coaxial solenoids of length l, area A, N₁ and N₂ turns. Mutual inductance is:",
        "o": [
          "μ₀N₁N₂A/l",
          "μ₀N₁N₂/(Al)",
          "μ₀N₁N₂l/A",
          "μ₀N₁N₂A l"
        ],
        "a": "A",
        "e": "M = μ₀N₁N₂A/l."
      },
      {
        "q": "Self-inductance of a long solenoid (N turns, length l, area A) is:",
        "o": [
          "μ₀N²A/l",
          "μ₀NA/l",
          "μ₀N²/(Al)",
          "μ₀N²Al"
        ],
        "a": "A",
        "e": "L = μ₀N²A/l = μ₀n²Al."
      },
      {
        "q": "If number of turns of a solenoid is doubled (length same), its self-inductance becomes:",
        "o": [
          "same",
          "2 times",
          "4 times",
          "half"
        ],
        "a": "C",
        "e": "L ∝ N² → doubled → 4L."
      },
      {
        "q": "If length of a solenoid is doubled keeping N same, its self-inductance becomes:",
        "o": [
          "same",
          "half",
          "double",
          "four times"
        ],
        "a": "B",
        "e": "L ∝ 1/l → halved."
      },
      {
        "q": "If a soft iron core (μr >> 1) is inserted in a solenoid, its inductance:",
        "o": [
          "decreases",
          "increases",
          "remains same",
          "becomes zero"
        ],
        "a": "B",
        "e": "L ∝ μ → multiplied by μr."
      },
      {
        "q": "Energy stored in an inductor L carrying current I is:",
        "o": [
          "LI",
          "½LI²",
          "LI²",
          "2LI²"
        ],
        "a": "B",
        "e": "U = ½LI²."
      },
      {
        "q": "Energy density of magnetic field B is:",
        "o": [
          "B²/2μ₀",
          "B/2μ₀",
          "2μ₀/B²",
          "μ₀B²/2"
        ],
        "a": "A",
        "e": "u = B²/(2μ₀)."
      },
      {
        "q": "Energy stored in a 2 H inductor carrying 3 A current is:",
        "o": [
          "3 J",
          "6 J",
          "9 J",
          "18 J"
        ],
        "a": "C",
        "e": "U = ½ × 2 × 3² = 9 J."
      },
      {
        "q": "Energy stored in a 1 H inductor carrying 1 A is:",
        "o": [
          "0.5 J",
          "1 J",
          "2 J",
          "0.25 J"
        ],
        "a": "A",
        "e": "U = ½ × 1 × 1 = 0.5 J."
      },
      {
        "q": "If current in an inductor is doubled, energy stored becomes:",
        "o": [
          "2 times",
          "4 times",
          "same",
          "half"
        ],
        "a": "B",
        "e": "U ∝ I² → 4U."
      },
      {
        "q": "Self-induced emf in an inductor L when current changes at rate dI/dt is:",
        "o": [
          "L dI/dt",
          "−L dI/dt",
          "L/(dI/dt)",
          "L² dI/dt"
        ],
        "a": "B",
        "e": "e = −L dI/dt."
      },
      {
        "q": "An inductor of 2 H has current changing at 3 A/s. Induced emf:",
        "o": [
          "6 V",
          "1.5 V",
          "0.67 V",
          "12 V"
        ],
        "a": "A",
        "e": "|e| = L dI/dt = 6 V."
      },
      {
        "q": "In a steady DC circuit, an inductor behaves as:",
        "o": [
          "open circuit",
          "short (wire)",
          "resistor",
          "capacitor"
        ],
        "a": "B",
        "e": "For constant current, dI/dt = 0 → e = 0 → behaves as wire."
      },
      {
        "q": "If current in an inductive circuit is abruptly stopped, we get:",
        "o": [
          "no effect",
          "a large induced emf (spark)",
          "zero emf",
          "only heat"
        ],
        "a": "B",
        "e": "Large dI/dt → large e = −L dI/dt → spark."
      },
      {
        "q": "Time constant of an L-R circuit is:",
        "o": [
          "L/R",
          "R/L",
          "LR",
          "L·R²"
        ],
        "a": "A",
        "e": "τ = L/R."
      },
      {
        "q": "Growth of current in an L-R circuit is given by:",
        "o": [
          "I = (E/R)(1 − e^(−Rt/L))",
          "I = (E/R)e^(−Rt/L)",
          "I = Ee^(−Rt/L)",
          "I = ER(1 − e^(−t/L))"
        ],
        "a": "A",
        "e": "I = (E/R)(1 − e^(−Rt/L))."
      },
      {
        "q": "Decay of current in an L-R circuit is given by:",
        "o": [
          "I₀(1 − e^(−Rt/L))",
          "I₀e^(−Rt/L)",
          "I₀E/R",
          "I₀e^(−t/L)"
        ],
        "a": "B",
        "e": "I = I₀ e^(−Rt/L)."
      },
      {
        "q": "Time constant of a 2 H, 4 Ω circuit is:",
        "o": [
          "0.5 s",
          "2 s",
          "8 s",
          "0.25 s"
        ],
        "a": "A",
        "e": "τ = L/R = 2/4 = 0.5 s."
      },
      {
        "q": "In an L-R circuit with L = 2 H, R = 4 Ω, E = 10 V, steady-state current:",
        "o": [
          "5 A",
          "2.5 A",
          "20 A",
          "1 A"
        ],
        "a": "B",
        "e": "I = E/R = 10/4 = 2.5 A."
      },
      {
        "q": "Inductance in electrical circuits is analogous to:",
        "o": [
          "mass/inertia in mechanics",
          "velocity",
          "force",
          "displacement"
        ],
        "a": "A",
        "e": "L opposes change in current like mass opposes change in velocity."
      },
      {
        "q": "Capacitance relates to voltage as inductance relates to:",
        "o": [
          "voltage",
          "current",
          "charge",
          "power"
        ],
        "a": "B",
        "e": "C stores charge/voltage; L stores flux/current."
      },
      {
        "q": "Mutual inductance is maximum when coils are:",
        "o": [
          "far apart and perpendicular",
          "coaxial and close together",
          "parallel and far",
          "perpendicular only"
        ],
        "a": "B",
        "e": "Coaxial and adjacent → max coupling."
      },
      {
        "q": "Coupling coefficient k is related to M by:",
        "o": [
          "M = k√(L₁L₂)",
          "M = kL₁L₂",
          "M = k/(√(L₁L₂))",
          "M = k²√(L₁L₂)"
        ],
        "a": "A",
        "e": "M = k√(L₁L₂)."
      },
      {
        "q": "For perfectly coupled coils (no flux leakage), k =",
        "o": [
          "0",
          "0.5",
          "1",
          "∞"
        ],
        "a": "C",
        "e": "Perfect coupling → k = 1."
      },
      {
        "q": "Two coils with L₁ = 2 H, L₂ = 8 H and k = 0.5. Mutual inductance M is:",
        "o": [
          "2 H",
          "4 H",
          "8 H",
          "1 H"
        ],
        "a": "A",
        "e": "M = 0.5 × √(2×8) = 0.5 × 4 = 2 H."
      },
      {
        "q": "Energy stored in two coupled coils carrying currents I₁, I₂:",
        "o": [
          "½L₁I₁² + ½L₂I₂²",
          "½L₁I₁² + ½L₂I₂² + MI₁I₂",
          "MI₁I₂",
          "L₁I₁ + L₂I₂"
        ],
        "a": "B",
        "e": "U = ½L₁I₁² + ½L₂I₂² + MI₁I₂."
      },
      {
        "q": "Eddy currents are induced in:",
        "o": [
          "thin wires only",
          "bulk conductors when flux changes",
          "insulators",
          "vacuum"
        ],
        "a": "B",
        "e": "Eddy currents in bulk conductors exposed to changing flux."
      },
      {
        "q": "Which of the following uses eddy currents?",
        "o": [
          "Transformer core",
          "Induction furnace",
          "Radio",
          "Battery"
        ],
        "a": "B",
        "e": "Induction furnace uses eddy currents for heating."
      },
      {
        "q": "Eddy currents in transformer core are reduced by:",
        "o": [
          "using thick solid core",
          "laminating the core",
          "using copper",
          "using rubber"
        ],
        "a": "B",
        "e": "Laminated core increases resistance path → reduces eddy currents."
      },
      {
        "q": "The main cause of energy loss in a transformer core (other than copper) is:",
        "o": [
          "eddy currents and hysteresis",
          "resistance of load",
          "frequency change",
          "phase shift"
        ],
        "a": "A",
        "e": "Eddy + hysteresis losses in core."
      },
      {
        "q": "Transformer works on the principle of:",
        "o": [
          "self-induction",
          "mutual induction",
          "Ohm's law",
          "Lenz's law"
        ],
        "a": "B",
        "e": "Transformer → mutual induction between primary & secondary."
      },
      {
        "q": "In a step-down transformer:",
        "o": [
          "N_s > N_p, V_s > V_p",
          "N_s < N_p, V_s < V_p",
          "N_s = N_p, V_s = V_p",
          "N_s < N_p, V_s > V_p"
        ],
        "a": "B",
        "e": "Step-down → fewer secondary turns → lower secondary voltage."
      },
      {
        "q": "In a step-up transformer:",
        "o": [
          "N_s < N_p",
          "N_s > N_p",
          "N_s = N_p",
          "N_s = 0"
        ],
        "a": "B",
        "e": "Step-up → more secondary turns."
      },
      {
        "q": "Transformer ratio V_s/V_p equals:",
        "o": [
          "N_s/N_p",
          "N_p/N_s",
          "I_s/I_p",
          "I_p·I_s"
        ],
        "a": "A",
        "e": "V_s/V_p = N_s/N_p."
      },
      {
        "q": "For an ideal transformer:",
        "o": [
          "V_sI_s = V_pI_p",
          "V_s/I_s = V_p/I_p",
          "V_sI_s > V_pI_p",
          "V_s = V_p always"
        ],
        "a": "A",
        "e": "Power is conserved in ideal transformer."
      },
      {
        "q": "Copper loss in transformer is due to:",
        "o": [
          "eddy currents in core",
          "resistance of windings (I²R)",
          "hysteresis",
          "leakage flux"
        ],
        "a": "B",
        "e": "Copper loss = I²R in winding wires."
      },
      {
        "q": "Hysteresis loss in transformer is reduced by:",
        "o": [
          "using copper wire",
          "using silicon steel core",
          "thick lamination",
          "oil cooling"
        ],
        "a": "B",
        "e": "Silicon steel has narrow hysteresis loop."
      },
      {
        "q": "Transformer works on:",
        "o": [
          "DC only",
          "AC only",
          "both AC and DC",
          "neither"
        ],
        "a": "B",
        "e": "Needs changing flux → only AC."
      },
      {
        "q": "If a transformer is connected to DC, it may:",
        "o": [
          "work normally",
          "burn out due to overheating",
          "give DC output",
          "act as rectifier"
        ],
        "a": "B",
        "e": "No back emf on steady DC → excessive current → burn."
      },
      {
        "q": "In a transformer, the frequency of output:",
        "o": [
          "increases",
          "decreases",
          "remains same as input",
          "becomes zero"
        ],
        "a": "C",
        "e": "Transformer does not change frequency."
      },
      {
        "q": "An AC generator converts:",
        "o": [
          "electrical to mechanical",
          "mechanical to electrical",
          "chemical to electrical",
          "heat to electrical"
        ],
        "a": "B",
        "e": "Generator: mechanical → electrical."
      },
      {
        "q": "Essential parts of an AC generator are:",
        "o": [
          "armature and magnetic field",
          "capacitor and resistor",
          "battery and switch",
          "diode and transformer"
        ],
        "a": "A",
        "e": "Armature (coil) + magnetic field are essential."
      },
      {
        "q": "Frequency of AC from a generator with N poles rotating at n rev/s is:",
        "o": [
          "Nn",
          "nN/2",
          "2Nn",
          "N/n"
        ],
        "a": "B",
        "e": "f = nN/2."
      },
      {
        "q": "EMF generated by an AC generator is:",
        "o": [
          "constant DC",
          "pulsating DC",
          "sinusoidal AC",
          "triangular"
        ],
        "a": "C",
        "e": "Rotating coil in uniform B → sinusoidal emf."
      },
      {
        "q": "Standard AC frequency in India:",
        "o": [
          "60 Hz",
          "50 Hz",
          "100 Hz",
          "25 Hz"
        ],
        "a": "B",
        "e": "50 Hz."
      },
      {
        "q": "Back emf in an electric motor is due to:",
        "o": [
          "self-induction only",
          "motional emf opposing applied voltage",
          "mutual induction",
          "eddy currents"
        ],
        "a": "B",
        "e": "Back emf = motional emf opposing applied voltage."
      },
      {
        "q": "Choke coil in a tube light has:",
        "o": [
          "high inductance, low resistance",
          "low inductance, high resistance",
          "zero inductance",
          "infinite resistance"
        ],
        "a": "A",
        "e": "Choke: high L, low R → limits current without power loss."
      },
      {
        "q": "In an AC circuit, a pure inductor dissipates:",
        "o": [
          "maximum power",
          "zero average power",
          "half power",
          "infinite power"
        ],
        "a": "B",
        "e": "Pure L → current lags by 90° → zero average power."
      },
      {
        "q": "In an AC circuit, an inductor's current:",
        "o": [
          "leads voltage by 90°",
          "lags voltage by 90°",
          "in phase with voltage",
          "opposite to voltage"
        ],
        "a": "B",
        "e": "Inductive current lags voltage by 90°."
      },
      {
        "q": "A square loop of side a is pulled out of a uniform field B at velocity v. Induced emf is:",
        "o": [
          "Bav",
          "Ba²v",
          "Bv/a",
          "Bav²"
        ],
        "a": "A",
        "e": "e = Bav (only one side cutting flux)."
      },
      {
        "q": "A wire is pulled out of a field with constant velocity. If it stops moving, induced emf:",
        "o": [
          "increases",
          "decreases",
          "becomes zero",
          "remains same"
        ],
        "a": "C",
        "e": "No motion → no flux change → e = 0."
      },
      {
        "q": "Faraday's law in terms of flux linkage NΦ is:",
        "o": [
          "e = −d(NΦ)/dt",
          "e = −NΦ/t",
          "e = NΦ",
          "e = d(NΦ)/dt"
        ],
        "a": "A",
        "e": "e = −d(flux linkage)/dt."
      },
      {
        "q": "If flux linkage through a coil is constant:",
        "o": [
          "induced emf is zero",
          "induced emf is max",
          "induced current is max",
          "emf oscillates"
        ],
        "a": "A",
        "e": "d(NΦ)/dt = 0 → e = 0."
      },
      {
        "q": "Lenz's law is consistent with conservation of:",
        "o": [
          "charge",
          "momentum",
          "energy",
          "mass"
        ],
        "a": "C",
        "e": "Lenz's law follows energy conservation (PYQ says same)."
      },
      {
        "q": "Two inductors L₁ and L₂ in series (no mutual inductance). Equivalent L:",
        "o": [
          "L₁ + L₂",
          "L₁L₂/(L₁+L₂)",
          "L₁ − L₂",
          "√(L₁L₂)"
        ],
        "a": "A",
        "e": "Series → L₁ + L₂."
      },
      {
        "q": "Two inductors L₁ and L₂ in parallel (no mutual). Equivalent L:",
        "o": [
          "L₁ + L₂",
          "L₁L₂/(L₁+L₂)",
          "L₁ − L₂",
          "√(L₁L₂)"
        ],
        "a": "B",
        "e": "Parallel → L₁L₂/(L₁+L₂)."
      },
      {
        "q": "Two 4 H inductors in parallel (no mutual). Equivalent:",
        "o": [
          "8 H",
          "4 H",
          "2 H",
          "1 H"
        ],
        "a": "C",
        "e": "4||4 = 2 H."
      },
      {
        "q": "Two 3 H inductors in series. Equivalent:",
        "o": [
          "1.5 H",
          "3 H",
          "6 H",
          "9 H"
        ],
        "a": "C",
        "e": "3 + 3 = 6 H."
      },
      {
        "q": "A coil is wound on a soft iron core. Inductance compared to air core:",
        "o": [
          "lower",
          "same",
          "much higher",
          "zero"
        ],
        "a": "C",
        "e": "μ_iron >> μ₀ → L much higher."
      },
      {
        "q": "Induced emf in a coil is independent of:",
        "o": [
          "number of turns",
          "resistance of coil",
          "rate of flux change",
          "area of coil"
        ],
        "a": "B",
        "e": "e = −N dΦ/dt → independent of resistance."
      },
      {
        "q": "Induced current in a closed coil depends on:",
        "o": [
          "flux change only",
          "rate of change of flux and resistance",
          "turns only",
          "area only"
        ],
        "a": "B",
        "e": "I = e/R = (N dΦ/dt)/R."
      },
      {
        "q": "An inductor of 1 H carrying current 2 A stores energy:",
        "o": [
          "1 J",
          "2 J",
          "4 J",
          "0.5 J"
        ],
        "a": "B",
        "e": "U = ½ × 1 × 4 = 2 J."
      },
      {
        "q": "A wire of resistance R forms a circle of area A in changing field B. If radius is doubled (R changes), induced emf:",
        "o": [
          "doubles",
          "4 times",
          "halved",
          "same"
        ],
        "a": "B",
        "e": "e ∝ A ∝ r² → doubled r → 4e."
      },
      {
        "q": "If a magnet is moved quickly into a coil, emf induced is:",
        "o": [
          "smaller",
          "larger",
          "zero",
          "same as slowly"
        ],
        "a": "B",
        "e": "Faster → larger dΦ/dt → larger emf."
      },
      {
        "q": "Which of the following is a unit of magnetic flux linkage?",
        "o": [
          "N·m/A",
          "weber-turn",
          "T·m",
          "J/C"
        ],
        "a": "B",
        "e": "Flux linkage → weber-turn (Wb-turn)."
      },
      {
        "q": "The SI unit of inductance in terms of other units:",
        "o": [
          "Wb/A",
          "Wb·A",
          "A/Wb",
          "T/A"
        ],
        "a": "A",
        "e": "L = Φ/I → Wb/A = henry."
      },
      {
        "q": "In a transformer, if V_p = 220 V, N_p = 1000, N_s = 500. V_s =",
        "o": [
          "110 V",
          "220 V",
          "440 V",
          "500 V"
        ],
        "a": "A",
        "e": "V_s = 220 × (500/1000) = 110 V."
      },
      {
        "q": "If V_p = 220 V and V_s = 440 V, N_p = 1000. Then N_s =",
        "o": [
          "500",
          "1000",
          "2000",
          "4000"
        ],
        "a": "C",
        "e": "N_s = 1000 × (440/220) = 2000."
      },
      {
        "q": "A transformer has power 100 W at V_p = 200 V. Primary current:",
        "o": [
          "0.5 A",
          "2 A",
          "20 A",
          "0.2 A"
        ],
        "a": "A",
        "e": "I_p = P/V_p = 100/200 = 0.5 A."
      },
      {
        "q": "Efficiency of a transformer can be:",
        "o": [
          "greater than 100%",
          "up to 100%",
          "greater than 200%",
          "always 100%"
        ],
        "a": "B",
        "e": "Cannot exceed 100%; typical 95–99%."
      },
      {
        "q": "Eddy currents in a moving coil galvanometer provide:",
        "o": [
          "torque",
          "damping",
          "resistance",
          "emf"
        ],
        "a": "B",
        "e": "Eddy currents damp the coil oscillations."
      },
      {
        "q": "A disc of radius R rotates with angular velocity ω in field B perpendicular to disc. EMF between centre and edge:",
        "o": [
          "BωR²",
          "½BωR²",
          "¼BωR²",
          "Bω/R²"
        ],
        "a": "B",
        "e": "e = ½BωR² (Faraday disc)."
      },
      {
        "q": "If a wire loop's area is reduced while in a fixed B, flux:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes zero"
        ],
        "a": "B",
        "e": "Φ = BA → smaller A → smaller flux."
      },
      {
        "q": "When N-pole of magnet approaches a closed coil, near face becomes:",
        "o": [
          "S-pole",
          "N-pole",
          "neutral",
          "depends on wire"
        ],
        "a": "B",
        "e": "Lenz's law: coil repels by becoming N-pole."
      },
      {
        "q": "When N-pole of magnet recedes from a closed coil, near face becomes:",
        "o": [
          "N-pole",
          "S-pole",
          "neutral",
          "zero field"
        ],
        "a": "B",
        "e": "Coil attracts → S-pole faces receding N."
      },
      {
        "q": "A copper disc rotates between poles of a magnet. Work done against friction appears as:",
        "o": [
          "magnetic energy",
          "heat (eddy currents)",
          "light",
          "sound only"
        ],
        "a": "B",
        "e": "Eddy currents → heating → energy loss."
      },
      {
        "q": "An inductor acts like a resistor R for AC when:",
        "o": [
          "ω = 0",
          "ωL = R",
          "ω = R/L²",
          "ωL >> R"
        ],
        "a": "B",
        "e": "Inductive reactance equals R when ωL = R."
      },
      {
        "q": "The phenomenon of production of induced emf by changing current in the same coil is:",
        "o": [
          "mutual induction",
          "self-induction",
          "eddy current",
          "motional emf"
        ],
        "a": "B",
        "e": "Self-induction."
      },
      {
        "q": "If an iron core is inserted between two coils, mutual inductance:",
        "o": [
          "decreases",
          "increases significantly",
          "remains same",
          "zero"
        ],
        "a": "B",
        "e": "μ_iron >> μ₀ → M increases significantly."
      },
      {
        "q": "Induced emf in a moving rod (l, v, B) makes the rod act as:",
        "o": [
          "capacitor",
          "battery (emf source)",
          "resistor",
          "inductor"
        ],
        "a": "B",
        "e": "Motional emf → rod acts as a battery."
      },
      {
        "q": "A rod of length 1 m moves at 10 m/s in 0.5 T perpendicular field. EMF:",
        "o": [
          "0.5 V",
          "5 V",
          "10 V",
          "0.05 V"
        ],
        "a": "B",
        "e": "e = Blv = 0.5 × 1 × 10 = 5 V."
      },
      {
        "q": "If the speed of a rotating coil in a generator is doubled, peak emf:",
        "o": [
          "same",
          "halved",
          "doubled",
          "quadrupled"
        ],
        "a": "C",
        "e": "e_max = NBAω → ω doubled → emf doubled."
      },
      {
        "q": "If the number of turns in a generator is doubled, peak emf:",
        "o": [
          "same",
          "doubled",
          "quadrupled",
          "halved"
        ],
        "a": "B",
        "e": "e_max ∝ N → doubled."
      }
    ]
  },
  "ch7": {
    "title": "Ch 7 – Alternating Current",
    "questions": [
      {
        "q": "Form factor of a sinusoidal alternating current is:",
        "o": [
          "1",
          "1.11",
          "1.414",
          "0.637"
        ],
        "a": "B",
        "e": "Form factor = rms/avg = 1.11 for sine."
      },
      {
        "q": "Peak factor of a sinusoidal AC is:",
        "o": [
          "1",
          "1.11",
          "1.414",
          "0.707"
        ],
        "a": "C",
        "e": "Peak factor = I₀/I_rms = √2."
      },
      {
        "q": "Average value of I = I₀ sin ωt over half cycle is:",
        "o": [
          "I₀",
          "2I₀/π",
          "I₀/√2",
          "zero"
        ],
        "a": "B",
        "e": "2I₀/π ≈ 0.637 I₀."
      },
      {
        "q": "Average value of sinusoidal AC over a complete cycle is:",
        "o": [
          "I₀",
          "2I₀/π",
          "I₀/√2",
          "zero"
        ],
        "a": "D",
        "e": "Positive and negative halves cancel → zero."
      },
      {
        "q": "In a purely resistive AC circuit, phase between V and I is:",
        "o": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "a": "A",
        "e": "In phase for pure resistor."
      },
      {
        "q": "In a pure inductor, current:",
        "o": [
          "leads voltage by 90°",
          "lags voltage by 90°",
          "in phase",
          "opposite"
        ],
        "a": "B",
        "e": "Inductive current lags by 90°."
      },
      {
        "q": "In a pure capacitor, current:",
        "o": [
          "lags by 90°",
          "leads by 90°",
          "in phase",
          "opposite"
        ],
        "a": "B",
        "e": "Capacitive current leads by 90°."
      },
      {
        "q": "Power factor of a pure resistive circuit is:",
        "o": [
          "0",
          "1",
          "0.5",
          "∞"
        ],
        "a": "B",
        "e": "cosφ = 1."
      },
      {
        "q": "Power factor of pure inductor is:",
        "o": [
          "1",
          "0",
          "0.5",
          "∞"
        ],
        "a": "B",
        "e": "cos90° = 0."
      },
      {
        "q": "Power factor of pure capacitor is:",
        "o": [
          "1",
          "0.5",
          "0",
          "∞"
        ],
        "a": "C",
        "e": "cos90° = 0."
      },
      {
        "q": "Frequency of domestic AC in India is:",
        "o": [
          "25 Hz",
          "50 Hz",
          "60 Hz",
          "100 Hz"
        ],
        "a": "B",
        "e": "50 Hz."
      },
      {
        "q": "Standard domestic AC supply:",
        "o": [
          "220 V, 50 Hz",
          "110 V, 60 Hz",
          "220 V, 60 Hz",
          "500 V, 50 Hz"
        ],
        "a": "A",
        "e": "220 V, 50 Hz (rms)."
      },
      {
        "q": "Q-factor of a series LCR circuit is:",
        "o": [
          "(1/R)√(L/C)",
          "R√(L/C)",
          "√(LC)/R",
          "R/(ωL)"
        ],
        "a": "A",
        "e": "Q = (1/R)√(L/C)."
      },
      {
        "q": "At resonance in a series LCR circuit:",
        "o": [
          "Z is maximum",
          "Z is minimum = R",
          "Z = ∞",
          "Z = 0"
        ],
        "a": "B",
        "e": "At resonance X_L = X_C → Z = R."
      },
      {
        "q": "At resonance in series LCR, current is:",
        "o": [
          "zero",
          "minimum",
          "maximum",
          "infinite"
        ],
        "a": "C",
        "e": "I = V/R → max."
      },
      {
        "q": "At resonance, power factor is:",
        "o": [
          "0",
          "0.5",
          "1",
          "∞"
        ],
        "a": "C",
        "e": "φ = 0 → cosφ = 1."
      },
      {
        "q": "Bandwidth of a series resonant circuit is:",
        "o": [
          "R/L",
          "L/R",
          "R·L",
          "√LC"
        ],
        "a": "A",
        "e": "Δω = R/L."
      },
      {
        "q": "At resonance, the LC series circuit impedance equals:",
        "o": [
          "R",
          "ωL",
          "ωC",
          "zero"
        ],
        "a": "A",
        "e": "Z = R."
      },
      {
        "q": "Power consumed at resonance in series LCR:",
        "o": [
          "zero",
          "V_rms²/R",
          "V_rms·R",
          "infinite"
        ],
        "a": "B",
        "e": "P = V_rms²/R."
      },
      {
        "q": "A choke coil is used to:",
        "o": [
          "increase current",
          "reduce AC current without power loss",
          "reduce voltage to zero",
          "change frequency"
        ],
        "a": "B",
        "e": "Choke reduces AC without energy loss."
      },
      {
        "q": "Transformer works on the principle of:",
        "o": [
          "self induction",
          "mutual induction",
          "Ohm's law",
          "motor effect"
        ],
        "a": "B",
        "e": "Mutual induction."
      },
      {
        "q": "A transformer can work with:",
        "o": [
          "DC only",
          "AC only",
          "both AC and DC",
          "neither"
        ],
        "a": "B",
        "e": "AC only (needs changing flux)."
      },
      {
        "q": "In ideal transformer, V_p/V_s equals:",
        "o": [
          "N_p/N_s",
          "N_s/N_p",
          "I_s/I_p",
          "I_p/I_s"
        ],
        "a": "A",
        "e": "V_p/V_s = N_p/N_s."
      },
      {
        "q": "In ideal transformer, power output equals:",
        "o": [
          "power input",
          "zero",
          "twice input",
          "half input"
        ],
        "a": "A",
        "e": "P_s = P_p (100% efficient)."
      },
      {
        "q": "Energy losses in transformer include:",
        "o": [
          "copper loss only",
          "eddy current only",
          "hysteresis only",
          "all of these"
        ],
        "a": "D",
        "e": "Copper + eddy + hysteresis + leakage."
      },
      {
        "q": "Eddy current losses are minimized by:",
        "o": [
          "thick solid core",
          "laminating the core",
          "silver wires",
          "oil"
        ],
        "a": "B",
        "e": "Lamination → reduced eddy currents."
      },
      {
        "q": "Hysteresis loss is reduced by:",
        "o": [
          "silicon steel core",
          "copper windings",
          "thick laminations",
          "oil cooling"
        ],
        "a": "A",
        "e": "Silicon steel → narrow hysteresis loop."
      },
      {
        "q": "Copper loss in transformer is due to:",
        "o": [
          "resistance of windings",
          "eddy currents",
          "hysteresis",
          "leakage"
        ],
        "a": "A",
        "e": "I²R in windings."
      },
      {
        "q": "An AC generator converts:",
        "o": [
          "electrical → mechanical",
          "mechanical → electrical",
          "chemical → electrical",
          "thermal → electrical"
        ],
        "a": "B",
        "e": "Mechanical → electrical."
      },
      {
        "q": "Working principle of AC generator is:",
        "o": [
          "electromagnetic induction",
          "self induction",
          "heating effect",
          "magnetic effect"
        ],
        "a": "A",
        "e": "EMI."
      },
      {
        "q": "Frequency of AC generator with P poles at N rpm:",
        "o": [
          "PN/120",
          "PN/60",
          "N/P",
          "PN"
        ],
        "a": "A",
        "e": "f = PN/120."
      },
      {
        "q": "In AC generator, slip rings are used to:",
        "o": [
          "rectify output",
          "collect current from rotating coil",
          "increase voltage",
          "change frequency"
        ],
        "a": "B",
        "e": "Slip rings take current out of rotating coil."
      },
      {
        "q": "In DC generator, split-ring arrangement is called:",
        "o": [
          "slip rings",
          "commutator",
          "rectifier",
          "transformer"
        ],
        "a": "B",
        "e": "Commutator → DC output."
      },
      {
        "q": "Peak emf of AC generator (N, A, B, ω):",
        "o": [
          "NBAω",
          "NBA/ω",
          "NBA",
          "N²BAω"
        ],
        "a": "A",
        "e": "e₀ = NBAω."
      },
      {
        "q": "RMS emf of AC generator (peak e₀):",
        "o": [
          "e₀",
          "e₀/√2",
          "√2 e₀",
          "e₀/2"
        ],
        "a": "B",
        "e": "e_rms = e₀/√2."
      },
      {
        "q": "An electric motor converts:",
        "o": [
          "mechanical → electrical",
          "electrical → mechanical",
          "chemical → electrical",
          "light → electrical"
        ],
        "a": "B",
        "e": "Electrical → mechanical."
      },
      {
        "q": "Back emf in an electric motor:",
        "o": [
          "assists applied voltage",
          "opposes applied voltage",
          "is always zero",
          "changes frequency"
        ],
        "a": "B",
        "e": "Back emf opposes applied voltage."
      },
      {
        "q": "As frequency of AC increases, inductive reactance:",
        "o": [
          "decreases",
          "increases",
          "remains same",
          "becomes zero"
        ],
        "a": "B",
        "e": "X_L ∝ f."
      },
      {
        "q": "As frequency of AC increases, capacitive reactance:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "zero"
        ],
        "a": "B",
        "e": "X_C ∝ 1/f."
      },
      {
        "q": "L and C in series at resonance act as:",
        "o": [
          "open circuit",
          "short circuit",
          "pure resistor",
          "pure inductor"
        ],
        "a": "B",
        "e": "X_L = X_C → cancel → short."
      },
      {
        "q": "In a parallel resonant circuit, total current is:",
        "o": [
          "maximum",
          "minimum",
          "zero",
          "infinite"
        ],
        "a": "B",
        "e": "Parallel resonance → Z max → I min."
      },
      {
        "q": "Quality factor represents:",
        "o": [
          "lossiness",
          "sharpness of resonance",
          "impedance",
          "power"
        ],
        "a": "B",
        "e": "Q-factor = sharpness."
      },
      {
        "q": "Average power in a pure inductor AC circuit is:",
        "o": [
          "zero",
          "V_rms I_rms",
          "V_rms I_rms cos90°",
          "negative"
        ],
        "a": "A",
        "e": "P_avg = 0 (φ = 90°)."
      },
      {
        "q": "Average power in a pure capacitor AC circuit is:",
        "o": [
          "zero",
          "V_rms I_rms",
          "V_rms²/C",
          "infinite"
        ],
        "a": "A",
        "e": "P_avg = 0."
      },
      {
        "q": "A 100 W bulb at 220 V draws rms current:",
        "o": [
          "0.45 A",
          "2.2 A",
          "0.22 A",
          "4.5 A"
        ],
        "a": "A",
        "e": "I_rms = 100/220 ≈ 0.45 A."
      },
      {
        "q": "Resistance of a 100 W, 220 V bulb:",
        "o": [
          "484 Ω",
          "220 Ω",
          "100 Ω",
          "44 Ω"
        ],
        "a": "A",
        "e": "R = V²/P = 484 Ω."
      },
      {
        "q": "In an R-L series circuit, current:",
        "o": [
          "leads voltage",
          "lags voltage",
          "in phase",
          "opposite"
        ],
        "a": "B",
        "e": "Current lags voltage."
      },
      {
        "q": "In an R-C series circuit, current:",
        "o": [
          "leads voltage",
          "lags voltage",
          "in phase",
          "opposite"
        ],
        "a": "A",
        "e": "Current leads voltage."
      },
      {
        "q": "Impedance triangle in R-C circuit has:",
        "o": [
          "Z as hypotenuse",
          "R as hypotenuse",
          "X_C as hypotenuse",
          "I as hypotenuse"
        ],
        "a": "A",
        "e": "Z = √(R² + X_C²)."
      },
      {
        "q": "Admittance of an AC circuit is:",
        "o": [
          "Z",
          "1/Z",
          "Z²",
          "R"
        ],
        "a": "B",
        "e": "Y = 1/Z."
      },
      {
        "q": "Phasor diagram in pure resistive circuit shows V and I:",
        "o": [
          "perpendicular",
          "opposite",
          "in same direction",
          "at 45°"
        ],
        "a": "C",
        "e": "In phase."
      },
      {
        "q": "Frequency of oscillation in an L-C circuit is:",
        "o": [
          "1/(2π√(LC))",
          "2π√(LC)",
          "1/(2π√(L/C))",
          "√(LC)/(2π)"
        ],
        "a": "A",
        "e": "f = 1/(2π√(LC))."
      },
      {
        "q": "In L-C oscillation, energy alternates between:",
        "o": [
          "electrical and magnetic",
          "kinetic and potential",
          "heat and light",
          "none"
        ],
        "a": "A",
        "e": "E ↔ B energy."
      },
      {
        "q": "Wattless current is a current that:",
        "o": [
          "consumes power",
          "does not consume power",
          "produces heat only",
          "increases voltage"
        ],
        "a": "B",
        "e": "Wattless component → no net power."
      },
      {
        "q": "Average value of cos ωt over full cycle is:",
        "o": [
          "1",
          "0",
          "2",
          "−1"
        ],
        "a": "B",
        "e": "Zero."
      },
      {
        "q": "AC through a capacitor appears to flow because:",
        "o": [
          "charge flows through dielectric",
          "charge on plates keeps changing",
          "wire is hollow",
          "current is DC"
        ],
        "a": "B",
        "e": "Charging/discharging gives current."
      },
      {
        "q": "AC through inductor is opposed by:",
        "o": [
          "resistance",
          "self-induced emf",
          "capacitance",
          "gravity"
        ],
        "a": "B",
        "e": "Self-induced emf."
      },
      {
        "q": "For DC, inductive reactance is:",
        "o": [
          "infinite",
          "zero",
          "ωL",
          "1/ωL"
        ],
        "a": "B",
        "e": "ω=0 → X_L=0."
      },
      {
        "q": "For DC, capacitive reactance is:",
        "o": [
          "zero",
          "infinite",
          "ωC",
          "1/ωC"
        ],
        "a": "B",
        "e": "X_C → ∞."
      },
      {
        "q": "Transmission of electrical energy at high voltage because:",
        "o": [
          "safer",
          "reduces I²R loss",
          "cheaper",
          "transformers need it"
        ],
        "a": "B",
        "e": "High V → low I → low I²R loss."
      },
      {
        "q": "Turns ratio =",
        "o": [
          "N_s/N_p",
          "N_p/N_s",
          "V_p·V_s",
          "I_p·I_s"
        ],
        "a": "A",
        "e": "N_s/N_p."
      },
      {
        "q": "High efficiency of transformers because:",
        "o": [
          "no moving parts",
          "no iron core",
          "large windings",
          "AC supply"
        ],
        "a": "A",
        "e": "No mechanical loss."
      },
      {
        "q": "In a series resonant circuit at resonance, voltages across L and C are:",
        "o": [
          "equal and in phase",
          "equal and out of phase",
          "zero",
          "infinite"
        ],
        "a": "B",
        "e": "Equal magnitude, opposite phase."
      },
      {
        "q": "Voltage magnification at resonance is given by:",
        "o": [
          "Q",
          "1/Q",
          "R/Z",
          "Z/R"
        ],
        "a": "A",
        "e": "Q-factor."
      },
      {
        "q": "Q-factor in terms of bandwidth is:",
        "o": [
          "ω₀/Δω",
          "Δω/ω₀",
          "ω₀ × Δω",
          "1/(ω₀Δω)"
        ],
        "a": "A",
        "e": "Q = ω₀/Δω."
      },
      {
        "q": "RMS value of AC voltage 220 V, its peak value is:",
        "o": [
          "110 V",
          "220 V",
          "311 V",
          "440 V"
        ],
        "a": "C",
        "e": "√2 × 220 ≈ 311 V."
      },
      {
        "q": "If V = 200 sin(100πt + π/6), angular frequency is:",
        "o": [
          "100 rad/s",
          "100π rad/s",
          "50 rad/s",
          "π/6 rad/s"
        ],
        "a": "B",
        "e": "ω = 100π."
      },
      {
        "q": "If V = 200 sin(100πt + π/6), frequency is:",
        "o": [
          "100 Hz",
          "50 Hz",
          "25 Hz",
          "π Hz"
        ],
        "a": "B",
        "e": "f = 50 Hz."
      },
      {
        "q": "If V = 200 sin(100πt + π/6), peak value is:",
        "o": [
          "100 V",
          "200 V",
          "200√2 V",
          "141 V"
        ],
        "a": "B",
        "e": "V₀ = 200 V."
      },
      {
        "q": "If V = 200 sin(100πt + π/6), initial phase is:",
        "o": [
          "0",
          "π/6",
          "π/2",
          "π"
        ],
        "a": "B",
        "e": "π/6."
      },
      {
        "q": "Instantaneous power in AC is:",
        "o": [
          "constant",
          "varies with time",
          "zero",
          "negative only"
        ],
        "a": "B",
        "e": "p(t) varies."
      },
      {
        "q": "Active power in AC is:",
        "o": [
          "V_rms I_rms cos φ",
          "V_rms I_rms sin φ",
          "V_rms I_rms",
          "V I"
        ],
        "a": "A",
        "e": "P = VI cosφ."
      },
      {
        "q": "Reactive power in AC is:",
        "o": [
          "V_rms I_rms cos φ",
          "V_rms I_rms sin φ",
          "V_rms I_rms",
          "zero"
        ],
        "a": "B",
        "e": "Q = VI sinφ."
      },
      {
        "q": "Apparent power in AC is:",
        "o": [
          "V_rms I_rms cos φ",
          "V_rms I_rms sin φ",
          "V_rms I_rms",
          "zero"
        ],
        "a": "C",
        "e": "S = VI."
      },
      {
        "q": "Power factor = ratio of:",
        "o": [
          "reactive to active",
          "active to apparent",
          "apparent to active",
          "apparent to reactive"
        ],
        "a": "B",
        "e": "P/S = cosφ."
      },
      {
        "q": "If φ = 60°, power factor is:",
        "o": [
          "0",
          "0.5",
          "0.707",
          "1"
        ],
        "a": "B",
        "e": "cos60° = 0.5."
      },
      {
        "q": "R = 10 Ω, X_L = 20 Ω, X_C = 20 Ω, Z is:",
        "o": [
          "50 Ω",
          "30 Ω",
          "10 Ω",
          "zero"
        ],
        "a": "C",
        "e": "Z = R at resonance."
      },
      {
        "q": "R = 10 Ω, X_L = 30 Ω, X_C = 20 Ω, Z is:",
        "o": [
          "10 Ω",
          "14.14 Ω",
          "50 Ω",
          "30 Ω"
        ],
        "a": "B",
        "e": "Z = √(10²+10²) ≈ 14.14 Ω."
      },
      {
        "q": "tanφ =",
        "o": [
          "R/(X_L−X_C)",
          "(X_L−X_C)/R",
          "R/(X_L+X_C)",
          "X_L+X_C"
        ],
        "a": "B",
        "e": "tanφ = (X_L−X_C)/R."
      },
      {
        "q": "R = 3 Ω, X_C = 4 Ω, Z is:",
        "o": [
          "7 Ω",
          "1 Ω",
          "5 Ω",
          "12 Ω"
        ],
        "a": "C",
        "e": "Z = 5 Ω."
      },
      {
        "q": "R = 3 Ω, X_L = 4 Ω, current lags by:",
        "o": [
          "0°",
          "37°",
          "53°",
          "90°"
        ],
        "a": "C",
        "e": "tanφ = 4/3 → φ ≈ 53°."
      },
      {
        "q": "R = 8 Ω, X_L = X_C = 6 Ω, Z is:",
        "o": [
          "20 Ω",
          "14 Ω",
          "10 Ω",
          "8 Ω"
        ],
        "a": "D",
        "e": "Z = R = 8 Ω."
      },
      {
        "q": "If frequency doubled, reactance of inductor:",
        "o": [
          "halves",
          "same",
          "doubles",
          "four times"
        ],
        "a": "C",
        "e": "X_L ∝ f."
      },
      {
        "q": "If frequency doubled, reactance of capacitor:",
        "o": [
          "halves",
          "same",
          "doubles",
          "four times"
        ],
        "a": "A",
        "e": "X_C ∝ 1/f."
      },
      {
        "q": "I_rms = 5 A, V_rms = 200 V, PF = 0.8. Power:",
        "o": [
          "800 W",
          "1000 W",
          "400 W",
          "200 W"
        ],
        "a": "A",
        "e": "P = 800 W."
      },
      {
        "q": "100 V rms, 50 Hz across 10 Ω. Current:",
        "o": [
          "5 A",
          "10 A",
          "20 A",
          "0.1 A"
        ],
        "a": "B",
        "e": "I = 10 A."
      },
      {
        "q": "Charge Q on capacitor (C across V):",
        "o": [
          "CV",
          "C/V",
          "V/C",
          "C²V"
        ],
        "a": "A",
        "e": "Q = CV."
      },
      {
        "q": "Peak charge Q₀ with peak voltage V₀:",
        "o": [
          "C V₀",
          "C/V₀",
          "V₀/C",
          "C²V₀"
        ],
        "a": "A",
        "e": "Q₀ = CV₀."
      },
      {
        "q": "Power factor of LCR at resonance is:",
        "o": [
          "0",
          "1",
          "0.5",
          "∞"
        ],
        "a": "B",
        "e": "cosφ = 1."
      },
      {
        "q": "Resonance angular frequency is:",
        "o": [
          "ω₀ = 1/√(LC)",
          "ω₀ = √(LC)",
          "ω₀ = 1/(LC)",
          "ω₀ = LC"
        ],
        "a": "A",
        "e": "ω₀ = 1/√(LC)."
      },
      {
        "q": "In inductive circuit, instantaneous current:",
        "o": [
          "in phase",
          "lags by π/2",
          "leads by π/2",
          "zero"
        ],
        "a": "B",
        "e": "I lags V by 90°."
      },
      {
        "q": "In capacitive circuit, instantaneous current:",
        "o": [
          "leads by π/2",
          "lags by π/2",
          "in phase",
          "opposite"
        ],
        "a": "A",
        "e": "I leads V by 90°."
      },
      {
        "q": "Unit of reactive power:",
        "o": [
          "Watt",
          "VAR",
          "VA",
          "Joule"
        ],
        "a": "B",
        "e": "VAR."
      },
      {
        "q": "Reciprocal of impedance is:",
        "o": [
          "reactance",
          "admittance",
          "susceptance",
          "conductance"
        ],
        "a": "B",
        "e": "Y = 1/Z."
      },
      {
        "q": "A coil of 0.5 H with current changing at 20 A/s. Induced emf:",
        "o": [
          "5 V",
          "10 V",
          "0.5 V",
          "20 V"
        ],
        "a": "B",
        "e": "e = L dI/dt = 0.5 × 20 = 10 V."
      },
      {
        "q": "A 5 μF capacitor charged to 100 V. Energy stored:",
        "o": [
          "0.025 J",
          "0.05 J",
          "0.25 J",
          "0.5 J"
        ],
        "a": "A",
        "e": "U = ½ × 5×10⁻⁶ × 10⁴ = 0.025 J."
      },
      {
        "q": "In a purely resistive AC circuit, impedance equals:",
        "o": [
          "R",
          "0",
          "∞",
          "XL"
        ],
        "a": "A",
        "e": "Z = R for pure resistor."
      },
      {
        "q": "In a pure L-C circuit at resonance, impedance is:",
        "o": [
          "zero",
          "∞",
          "R",
          "ωL"
        ],
        "a": "A",
        "e": "X_L = X_C → cancel → impedance zero."
      },
      {
        "q": "Capacitor across AC source: current is:",
        "o": [
          "90° ahead (leading)",
          "90° behind (lagging)",
          "in phase",
          "zero"
        ],
        "a": "A",
        "e": "Capacitive current leads by 90°."
      },
      {
        "q": "Resonant frequency of L = 1 H, C = 1 μF:",
        "o": [
          "~159 Hz",
          "~50 Hz",
          "~100 Hz",
          "~318 Hz"
        ],
        "a": "A",
        "e": "f = 1/(2π√(LC)) ≈ 159 Hz."
      }
    ]
  },
  "ch8": {
    "title": "Ch 8 – Electromagnetic Waves",
    "questions": [
      {
        "q": "Displacement current is produced due to:",
        "o": [
          "constant electric field",
          "changing electric field",
          "constant magnetic field",
          "changing magnetic field"
        ],
        "a": "B",
        "e": "I_d = ε₀ dΦ_E/dt (changing electric field)."
      },
      {
        "q": "Displacement current is given by:",
        "o": [
          "I_d = ε₀ dΦ_E/dt",
          "I_d = ε₀ Φ_E",
          "I_d = (1/ε₀) dΦ_E/dt",
          "I_d = ε₀ dΦ_E"
        ],
        "a": "A",
        "e": "I_d = ε₀ dΦ_E/dt."
      },
      {
        "q": "Between the plates of a charging capacitor, the current that exists is:",
        "o": [
          "conduction current",
          "displacement current",
          "both",
          "none"
        ],
        "a": "B",
        "e": "Inside dielectric, displacement current flows."
      },
      {
        "q": "Maxwell's equations are in total:",
        "o": [
          "2",
          "3",
          "4",
          "5"
        ],
        "a": "C",
        "e": "Four Maxwell equations."
      },
      {
        "q": "Ampere-Maxwell law is:",
        "o": [
          "∮B·dl = μ₀(I + I_d)",
          "∮E·dl = 0",
          "∮B·dA = 0",
          "∮E·dA = q/ε₀"
        ],
        "a": "A",
        "e": "Includes displacement current."
      },
      {
        "q": "Maxwell's equation ∮E·dl = −dΦ_B/dt is:",
        "o": [
          "Gauss's law",
          "Faraday's law",
          "Ampere's law",
          "Coulomb's law"
        ],
        "a": "B",
        "e": "Faraday's law of induction."
      },
      {
        "q": "Differential form of Gauss's law for electricity:",
        "o": [
          "∇·E⃗ = ρ/ε₀",
          "∇·B⃗ = 0",
          "∇×E⃗ = −∂B/∂t",
          "∇×B⃗ = μ₀J + μ₀ε₀∂E/∂t"
        ],
        "a": "A",
        "e": "∇·E⃗ = ρ/ε₀."
      },
      {
        "q": "Maxwell's equation ∇·B⃗ = 0 implies:",
        "o": [
          "no electric monopole",
          "no magnetic monopole",
          "no charge",
          "constant field"
        ],
        "a": "B",
        "e": "No magnetic monopoles exist."
      },
      {
        "q": "In an EM wave, E₀/B₀ equals:",
        "o": [
          "c",
          "1/c",
          "c²",
          "1"
        ],
        "a": "A",
        "e": "E₀/B₀ = c."
      },
      {
        "q": "Direction of propagation of EM wave is:",
        "o": [
          "along E⃗",
          "along B⃗",
          "along E⃗ × B⃗",
          "perpendicular to both E⃗ and B⃗ in no particular direction"
        ],
        "a": "C",
        "e": "Direction of propagation = E⃗ × B⃗."
      },
      {
        "q": "E⃗, B⃗ and direction of propagation of an EM wave are:",
        "o": [
          "coplanar",
          "mutually perpendicular",
          "at 45°",
          "parallel"
        ],
        "a": "B",
        "e": "All three mutually perpendicular."
      },
      {
        "q": "In an EM wave, E⃗ and B⃗ are:",
        "o": [
          "out of phase by 90°",
          "in phase",
          "out of phase by 180°",
          "out of phase by 45°"
        ],
        "a": "B",
        "e": "E and B oscillate in phase."
      },
      {
        "q": "Total energy density of EM wave is:",
        "o": [
          "½ε₀E²",
          "B²/2μ₀",
          "ε₀E²",
          "½ε₀E² + B²/2μ₀"
        ],
        "a": "D",
        "e": "u = ½ε₀E² + B²/(2μ₀)."
      },
      {
        "q": "Average energy density of EM wave in terms of E₀:",
        "o": [
          "½ε₀E₀²",
          "ε₀E₀²",
          "2ε₀E₀²",
          "zero"
        ],
        "a": "A",
        "e": "Average u = ½ε₀E₀²."
      },
      {
        "q": "Ratio of electric energy density to magnetic energy density in an EM wave is:",
        "o": [
          "1:2",
          "2:1",
          "1:1",
          "depends on frequency"
        ],
        "a": "C",
        "e": "Both are equal in an EM wave."
      },
      {
        "q": "Intensity of EM wave with peak field E₀ is:",
        "o": [
          "½ε₀E₀²c",
          "ε₀E₀²c",
          "2ε₀E₀²c",
          "ε₀E₀²/c"
        ],
        "a": "A",
        "e": "I = ½ε₀E₀²c."
      },
      {
        "q": "Relation between rms values: E_rms =",
        "o": [
          "E₀",
          "E₀/√2",
          "√2 E₀",
          "E₀/2"
        ],
        "a": "B",
        "e": "E_rms = E₀/√2."
      },
      {
        "q": "B_rms in terms of B₀:",
        "o": [
          "B₀",
          "B₀/√2",
          "√2 B₀",
          "B₀/2"
        ],
        "a": "B",
        "e": "B_rms = B₀/√2."
      },
      {
        "q": "Momentum of EM wave with energy U is:",
        "o": [
          "Uc",
          "U/c",
          "U/c²",
          "Uc²"
        ],
        "a": "B",
        "e": "p = U/c."
      },
      {
        "q": "Momentum of a photon of wavelength λ is:",
        "o": [
          "hλ",
          "h/λ",
          "hc/λ",
          "λ/h"
        ],
        "a": "B",
        "e": "p = h/λ."
      },
      {
        "q": "Radiation pressure on a perfectly absorbing surface is:",
        "o": [
          "I/c",
          "2I/c",
          "I/2c",
          "zero"
        ],
        "a": "A",
        "e": "P = I/c (absorbed)."
      },
      {
        "q": "Radiation pressure on a perfectly reflecting surface is:",
        "o": [
          "I/c",
          "2I/c",
          "I/2c",
          "zero"
        ],
        "a": "B",
        "e": "P = 2I/c (reflected)."
      },
      {
        "q": "Radiation pressure in terms of electric field E is:",
        "o": [
          "ε₀E²",
          "½ε₀E²",
          "ε₀E²/2c",
          "2ε₀E²"
        ],
        "a": "B",
        "e": "For absorbing surface, P = ½ε₀E₀²."
      },
      {
        "q": "Force on surface due to radiation equals:",
        "o": [
          "pressure × area",
          "pressure / area",
          "area / pressure",
          "pressure + area"
        ],
        "a": "A",
        "e": "F = P × A."
      },
      {
        "q": "Momentum transferred to a perfectly reflecting surface is:",
        "o": [
          "E/c",
          "2E/c",
          "E/2c",
          "zero"
        ],
        "a": "B",
        "e": "Twice the momentum (rebound)."
      },
      {
        "q": "Solar constant is about:",
        "o": [
          "1.4 × 10³ W/m²",
          "1.4 × 10⁻³ W/m²",
          "1.4 W/m²",
          "1.4 × 10⁶ W/m²"
        ],
        "a": "A",
        "e": "Solar constant ≈ 1.4 kW/m²."
      },
      {
        "q": "Poynting vector is defined as:",
        "o": [
          "S = (1/μ₀)(E⃗ × B⃗)",
          "S = (1/ε₀)(E⃗ × B⃗)",
          "S = μ₀(E⃗ × B⃗)",
          "S = E⃗ · B⃗"
        ],
        "a": "A",
        "e": "S⃗ = (1/μ₀)(E⃗ × B⃗)."
      },
      {
        "q": "Direction of Poynting vector is:",
        "o": [
          "opposite to propagation",
          "along direction of energy flow",
          "perpendicular to E only",
          "along B⃗"
        ],
        "a": "B",
        "e": "Along energy propagation."
      },
      {
        "q": "SI unit of Poynting vector is:",
        "o": [
          "W/m²",
          "W/m",
          "W",
          "J/m²"
        ],
        "a": "A",
        "e": "Poynting vector → W/m² (intensity)."
      },
      {
        "q": "Average Poynting vector equals:",
        "o": [
          "intensity",
          "amplitude",
          "wavelength",
          "frequency"
        ],
        "a": "A",
        "e": "Average S⃗ = intensity."
      },
      {
        "q": "Magnitude of Poynting vector at instant:",
        "o": [
          "EB/μ₀",
          "EBμ₀",
          "E/B",
          "B/E"
        ],
        "a": "A",
        "e": "S = EB/μ₀."
      },
      {
        "q": "EM spectrum in order of increasing frequency:",
        "o": [
          "Radio < Microwave < IR < Visible < UV < X-ray < γ-ray",
          "γ-ray < X-ray < UV < Visible < IR < Microwave < Radio",
          "Radio < IR < Microwave < Visible < UV < X-ray < γ-ray",
          "same for all"
        ],
        "a": "A",
        "e": "Increasing frequency order."
      },
      {
        "q": "EM spectrum in order of increasing wavelength:",
        "o": [
          "γ-ray < X-ray < UV < Visible < IR < Microwave < Radio",
          "Radio < Microwave < IR < Visible < UV < X-ray < γ-ray",
          "same for all",
          "random"
        ],
        "a": "A",
        "e": "Increasing wavelength order."
      },
      {
        "q": "Radio wave wavelength range:",
        "o": [
          "< 0.1 Å",
          "~4000 Å",
          "~0.1 m to km",
          "~10⁻¹⁰ m"
        ],
        "a": "C",
        "e": "Radio waves: ~0.1 m to several km."
      },
      {
        "q": "Microwave wavelength range:",
        "o": [
          "~1 mm to 30 cm",
          "~4000 Å",
          "~0.1 Å",
          "~10⁻¹⁰ m"
        ],
        "a": "A",
        "e": "Microwave: ~1 mm to 30 cm."
      },
      {
        "q": "Infrared wavelength range:",
        "o": [
          "~700 nm to 1 mm",
          "~400–700 nm",
          "~10–400 nm",
          "< 0.1 nm"
        ],
        "a": "A",
        "e": "IR: 700 nm – 1 mm."
      },
      {
        "q": "Visible light wavelength range:",
        "o": [
          "~400–700 nm",
          "~700 nm to 1 mm",
          "~10–400 nm",
          "< 1 pm"
        ],
        "a": "A",
        "e": "Visible: 400–700 nm."
      },
      {
        "q": "UV wavelength range:",
        "o": [
          "~10–400 nm",
          "~400–700 nm",
          "~700 nm–1 mm",
          "~1 mm to 30 cm"
        ],
        "a": "A",
        "e": "UV: 10–400 nm."
      },
      {
        "q": "X-ray wavelength range:",
        "o": [
          "~10⁻³ to 10 nm",
          "~400–700 nm",
          "~1 mm to 30 cm",
          "~1 m to km"
        ],
        "a": "A",
        "e": "X-ray: ~10⁻³ to 10 nm."
      },
      {
        "q": "γ-ray wavelength range:",
        "o": [
          "< ~10⁻³ nm",
          "~400 nm",
          "~1 cm",
          "~1 m"
        ],
        "a": "A",
        "e": "γ-ray: < ~10⁻³ nm."
      },
      {
        "q": "Which EM wave has shortest wavelength?",
        "o": [
          "Radio",
          "Visible",
          "γ-ray",
          "IR"
        ],
        "a": "C",
        "e": "γ-rays have shortest wavelength."
      },
      {
        "q": "Which EM wave has highest frequency?",
        "o": [
          "Radio",
          "γ-ray",
          "IR",
          "Visible"
        ],
        "a": "B",
        "e": "γ-rays → highest frequency."
      },
      {
        "q": "Which EM wave has lowest frequency?",
        "o": [
          "Radio",
          "γ-ray",
          "X-ray",
          "Visible"
        ],
        "a": "A",
        "e": "Radio waves → lowest frequency."
      },
      {
        "q": "Which EM wave has longest wavelength?",
        "o": [
          "Radio",
          "γ-ray",
          "X-ray",
          "UV"
        ],
        "a": "A",
        "e": "Radio waves → longest wavelength."
      },
      {
        "q": "Frequency range of visible light:",
        "o": [
          "~4×10¹⁴ to 7×10¹⁴ Hz",
          "~10⁴ to 10⁶ Hz",
          "~10⁹ to 10¹² Hz",
          "~10¹⁶ to 10²⁰ Hz"
        ],
        "a": "A",
        "e": "Visible: ~4–7 × 10¹⁴ Hz."
      },
      {
        "q": "Frequency range of radio waves:",
        "o": [
          "~10⁴ to 10⁹ Hz",
          "~10¹⁴ to 10¹⁵ Hz",
          "~10¹⁶ to 10¹⁸ Hz",
          "~10¹⁹ to 10²¹ Hz"
        ],
        "a": "A",
        "e": "Radio: ~10⁴–10⁹ Hz."
      },
      {
        "q": "Radio waves are used for:",
        "o": [
          "radio and TV communication",
          "sterilization",
          "cancer treatment",
          "medical imaging"
        ],
        "a": "A",
        "e": "Radio → communication."
      },
      {
        "q": "Microwaves are used in:",
        "o": [
          "radar and microwave ovens",
          "cancer treatment",
          "X-ray imaging",
          "visible light photography"
        ],
        "a": "A",
        "e": "Microwaves → radar, ovens."
      },
      {
        "q": "Infrared waves are used in:",
        "o": [
          "TV remote controls and night vision",
          "sterilization",
          "X-ray imaging",
          "radar"
        ],
        "a": "A",
        "e": "IR → remote controls, night vision, heating."
      },
      {
        "q": "UV radiation is used for:",
        "o": [
          "sterilization of water/equipment",
          "communication",
          "cooking",
          "radar"
        ],
        "a": "A",
        "e": "UV → sterilization, germicidal lamps."
      },
      {
        "q": "X-rays are used for:",
        "o": [
          "medical imaging (bones)",
          "cooking",
          "radio communication",
          "heating"
        ],
        "a": "A",
        "e": "X-rays → medical imaging."
      },
      {
        "q": "γ-rays are used for:",
        "o": [
          "cancer treatment (radiotherapy)",
          "cooking",
          "TV remote",
          "night vision"
        ],
        "a": "A",
        "e": "γ-rays → radiotherapy."
      },
      {
        "q": "Radar waves are in which region?",
        "o": [
          "Radio",
          "Microwave",
          "X-ray",
          "Gamma"
        ],
        "a": "B",
        "e": "Radar uses microwaves."
      },
      {
        "q": "Night vision devices use:",
        "o": [
          "IR",
          "UV",
          "X-ray",
          "γ-ray"
        ],
        "a": "A",
        "e": "IR for night vision."
      },
      {
        "q": "EM waves are produced by:",
        "o": [
          "stationary charge",
          "uniformly moving charge",
          "accelerating charge",
          "static electric field"
        ],
        "a": "C",
        "e": "Accelerating charge produces EM waves."
      },
      {
        "q": "EM waves were first demonstrated experimentally by:",
        "o": [
          "Maxwell",
          "Hertz",
          "Faraday",
          "Marconi"
        ],
        "a": "B",
        "e": "Hertz demonstrated EM waves experimentally."
      },
      {
        "q": "Frequency of EM waves emitted by a source equals:",
        "o": [
          "twice the source frequency",
          "frequency of the source",
          "half the source frequency",
          "independent of source"
        ],
        "a": "B",
        "e": "Frequency equals source frequency."
      },
      {
        "q": "Oscillating electric dipole radiates EM waves with frequency:",
        "o": [
          "same as dipole oscillation",
          "twice",
          "half",
          "zero"
        ],
        "a": "A",
        "e": "Same as oscillation frequency."
      },
      {
        "q": "X-rays are produced by:",
        "o": [
          "deceleration of fast electrons",
          "α-decay",
          "nuclear fission",
          "vibrating molecules"
        ],
        "a": "A",
        "e": "Fast electron deceleration on metal target."
      },
      {
        "q": "γ-rays are produced by:",
        "o": [
          "nuclear transitions",
          "electron transitions",
          "molecular vibration",
          "electron collision"
        ],
        "a": "A",
        "e": "Nuclear de-excitation → γ-rays."
      },
      {
        "q": "Speed of EM waves in vacuum is:",
        "o": [
          "3 × 10⁸ m/s",
          "3 × 10⁶ m/s",
          "3 × 10¹⁰ m/s",
          "3 × 10⁴ m/s"
        ],
        "a": "A",
        "e": "c = 3 × 10⁸ m/s."
      },
      {
        "q": "Speed of EM waves in a medium of refractive index n is:",
        "o": [
          "nc",
          "c/n",
          "c n²",
          "c + n"
        ],
        "a": "B",
        "e": "v = c/n."
      },
      {
        "q": "When EM wave enters a medium from vacuum, frequency:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes zero"
        ],
        "a": "C",
        "e": "Frequency is constant across media."
      },
      {
        "q": "When EM wave enters a medium from vacuum, wavelength:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes zero"
        ],
        "a": "B",
        "e": "λ' = λ/n → decreases."
      },
      {
        "q": "Refractive index of a medium in terms of EM wave speeds:",
        "o": [
          "n = v/c",
          "n = c/v",
          "n = cv",
          "n = c²/v"
        ],
        "a": "B",
        "e": "n = c/v."
      },
      {
        "q": "Speed of light in vacuum is independent of:",
        "o": [
          "wavelength",
          "frequency",
          "amplitude",
          "all of these"
        ],
        "a": "D",
        "e": "Speed is constant c for all EM waves in vacuum."
      },
      {
        "q": "Speed of radio waves in vacuum:",
        "o": [
          "3 × 10⁸ m/s",
          "3 × 10⁴ m/s",
          "3 × 10¹² m/s",
          "depends on frequency"
        ],
        "a": "A",
        "e": "Same as c."
      },
      {
        "q": "Speed of X-rays in vacuum:",
        "o": [
          "3 × 10⁸ m/s",
          "3 × 10⁶ m/s",
          "depends on energy",
          "3 × 10¹⁰ m/s"
        ],
        "a": "A",
        "e": "Same as c."
      },
      {
        "q": "Speed of γ-rays in vacuum:",
        "o": [
          "3 × 10⁸ m/s",
          "3 × 10⁴ m/s",
          "depends on wavelength",
          "zero"
        ],
        "a": "A",
        "e": "Same as c."
      },
      {
        "q": "Speed of EM waves in vacuum:",
        "o": [
          "depends on wavelength",
          "depends on frequency",
          "is constant",
          "depends on amplitude"
        ],
        "a": "C",
        "e": "Constant = c in vacuum."
      },
      {
        "q": "Maxwell theoretically predicted:",
        "o": [
          "radioactivity",
          "EM waves",
          "photoelectric effect",
          "nuclear fission"
        ],
        "a": "B",
        "e": "Maxwell predicted EM waves."
      },
      {
        "q": "EM waves are produced by:",
        "o": [
          "constant current",
          "oscillating dipole",
          "static charge",
          "magnet at rest"
        ],
        "a": "B",
        "e": "Oscillating dipole radiates EM waves."
      },
      {
        "q": "General EM wave equation is of the form:",
        "o": [
          "E = E₀ sin(kx − ωt)",
          "E = E₀ x",
          "E = E₀ e^(−x)",
          "E = E₀ (kx)"
        ],
        "a": "A",
        "e": "Sinusoidal travelling wave."
      },
      {
        "q": "Wave number k is related to wavelength by:",
        "o": [
          "k = 2π/λ",
          "k = λ/2π",
          "k = 2πλ",
          "k = 1/λ"
        ],
        "a": "A",
        "e": "k = 2π/λ."
      },
      {
        "q": "Angular frequency ω is related to frequency ν by:",
        "o": [
          "ω = 2πν",
          "ω = ν/2π",
          "ω = 2π/ν",
          "ω = ν"
        ],
        "a": "A",
        "e": "ω = 2πν."
      },
      {
        "q": "Phase velocity of EM wave is:",
        "o": [
          "ω/k",
          "k/ω",
          "ωk",
          "1/(ωk)"
        ],
        "a": "A",
        "e": "v = ω/k = c."
      },
      {
        "q": "EM waves carry:",
        "o": [
          "only energy",
          "only momentum",
          "both energy and momentum",
          "neither"
        ],
        "a": "C",
        "e": "EM waves carry energy and momentum."
      },
      {
        "q": "EM waves also carry:",
        "o": [
          "charge",
          "mass",
          "angular momentum",
          "magnetic monopoles"
        ],
        "a": "C",
        "e": "EM waves carry angular momentum (circular polarisation)."
      },
      {
        "q": "EM waves are deflected by:",
        "o": [
          "electric field only",
          "magnetic field only",
          "both electric and magnetic fields",
          "neither electric nor magnetic field"
        ],
        "a": "D",
        "e": "EM waves are uncharged → not deflected."
      },
      {
        "q": "EM waves can travel through:",
        "o": [
          "only medium",
          "only vacuum",
          "both vacuum and medium",
          "only conductors"
        ],
        "a": "C",
        "e": "Can travel through both; no medium needed."
      },
      {
        "q": "Do EM waves require a medium to propagate?",
        "o": [
          "Yes",
          "No",
          "Only in vacuum",
          "Only in air"
        ],
        "a": "B",
        "e": "EM waves don't need a medium."
      },
      {
        "q": "EM waves in vacuum travel at:",
        "o": [
          "same speed as sound",
          "speed of light",
          "speed greater than light",
          "zero speed"
        ],
        "a": "B",
        "e": "At speed of light c."
      },
      {
        "q": "EM waves speed can be reduced by:",
        "o": [
          "increasing frequency",
          "passing through a medium",
          "increasing amplitude",
          "changing polarisation"
        ],
        "a": "B",
        "e": "In medium v = c/n < c."
      },
      {
        "q": "EM waves propagate in vacuum with speed:",
        "o": [
          "c",
          "c/2",
          "2c",
          "∞"
        ],
        "a": "A",
        "e": "At c."
      },
      {
        "q": "Which of the following is an EM wave?",
        "o": [
          "Sound wave",
          "X-ray",
          "Water wave",
          "Seismic wave"
        ],
        "a": "B",
        "e": "X-ray is an EM wave."
      },
      {
        "q": "Which of the following is not an EM wave?",
        "o": [
          "Radio wave",
          "Microwave",
          "Ultrasound",
          "X-ray"
        ],
        "a": "C",
        "e": "Ultrasound is a mechanical (sound) wave."
      },
      {
        "q": "Ratio of energy to momentum carried by EM wave is:",
        "o": [
          "c",
          "1/c",
          "c²",
          "1"
        ],
        "a": "A",
        "e": "E/p = c."
      },
      {
        "q": "Pressure exerted by sunlight on Earth's surface is:",
        "o": [
          "significant",
          "negligible",
          "infinite",
          "zero"
        ],
        "a": "B",
        "e": "Radiation pressure is very small."
      },
      {
        "q": "The quantity ∇×B⃗ = μ₀J + μ₀ε₀ ∂E/∂t is:",
        "o": [
          "Gauss's law",
          "Ampere-Maxwell law",
          "Faraday's law",
          "Coulomb's law"
        ],
        "a": "B",
        "e": "Ampere-Maxwell law."
      },
      {
        "q": "Displacement current has same unit as:",
        "o": [
          "charge",
          "conduction current (ampere)",
          "electric field",
          "magnetic field"
        ],
        "a": "B",
        "e": "Same as conduction current → ampere."
      },
      {
        "q": "In an EM wave, the electric field and magnetic field have ratio (rms):",
        "o": [
          "E/B = c",
          "E/B = 1/c",
          "E/B = c²",
          "E/B = 1"
        ],
        "a": "A",
        "e": "E/B = c."
      },
      {
        "q": "The smallest frequency EM wave is:",
        "o": [
          "γ-ray",
          "X-ray",
          "Radio wave",
          "UV"
        ],
        "a": "C",
        "e": "Radio waves have smallest frequency."
      },
      {
        "q": "The energy of an EM wave in vacuum is divided equally between:",
        "o": [
          "E and B fields",
          "charge and current",
          "mass and momentum",
          "positive and negative"
        ],
        "a": "A",
        "e": "Equal energy in E and B fields."
      },
      {
        "q": "In vacuum, an EM wave's intensity is:",
        "o": [
          "directly proportional to E₀²",
          "inversely proportional to E₀²",
          "independent of E₀",
          "proportional to E₀"
        ],
        "a": "A",
        "e": "I = ½ε₀E₀²c."
      },
      {
        "q": "A plane EM wave has E along y-axis, B along z-axis. Direction of propagation is:",
        "o": [
          "+x",
          "−x",
          "+y",
          "+z"
        ],
        "a": "A",
        "e": "E × B → y × z = x → +x direction."
      },
      {
        "q": "Radiowaves are reflected by:",
        "o": [
          "glass",
          "ionosphere",
          "wood",
          "water"
        ],
        "a": "B",
        "e": "Ionosphere reflects radio waves."
      },
      {
        "q": "The frequency range of microwaves is about:",
        "o": [
          "10⁹ to 10¹² Hz",
          "10¹⁴ to 10¹⁵ Hz",
          "10⁴ to 10⁶ Hz",
          "10¹⁶ to 10¹⁸ Hz"
        ],
        "a": "A",
        "e": "Microwaves: ~10⁹–10¹² Hz."
      },
      {
        "q": "The energy of an EM wave in vacuum is divided equally between:",
        "o": [
          "E and B fields",
          "charge and current",
          "mass and momentum",
          "positive and negative"
        ],
        "a": "A",
        "e": "Equal energy in E and B fields."
      },
      {
        "q": "A plane EM wave has E along y-axis, B along z-axis. Direction of propagation is:",
        "o": [
          "+x",
          "−x",
          "+y",
          "+z"
        ],
        "a": "A",
        "e": "E × B → y × z = x → +x direction."
      },
      {
        "q": "The frequency range of microwaves is about:",
        "o": [
          "10⁹ to 10¹² Hz",
          "10¹⁴ to 10¹⁵ Hz",
          "10⁴ to 10⁶ Hz",
          "10¹⁶ to 10¹⁸ Hz"
        ],
        "a": "A",
        "e": "Microwaves: ~10⁹–10¹² Hz."
      }
    ]
  },
  "ch9": {
    "title": "Ch 9 – Ray Optics & Optical Instruments",
    "questions": [
      {
        "q": "Snell's law of refraction is:",
        "o": [
          "n₁ sin i = n₂ sin r",
          "n₁ cos i = n₂ cos r",
          "n₁ tan i = n₂ tan r",
          "n₁ sin r = n₂ sin i"
        ],
        "a": "A",
        "e": "Snell's law: n₁ sin i = n₂ sin r."
      },
      {
        "q": "Absolute refractive index of a medium is:",
        "o": [
          "c/v",
          "v/c",
          "cv",
          "c²/v"
        ],
        "a": "A",
        "e": "n = c/v."
      },
      {
        "q": "Relative refractive index n₂₁ is:",
        "o": [
          "n₂/n₁",
          "n₁/n₂",
          "n₁n₂",
          "√(n₁n₂)"
        ],
        "a": "A",
        "e": "n₂₁ = n₂/n₁."
      },
      {
        "q": "Critical angle C is related to refractive index by:",
        "o": [
          "sin C = 1/n",
          "sin C = n",
          "cos C = 1/n",
          "tan C = 1/n"
        ],
        "a": "A",
        "e": "sin C = 1/n."
      },
      {
        "q": "Total internal reflection occurs when:",
        "o": [
          "light goes from denser to rarer and angle > critical angle",
          "light goes rarer to denser",
          "angle < critical angle",
          "angle = 0"
        ],
        "a": "A",
        "e": "TIR: denser→rarer, i > C."
      },
      {
        "q": "Apparent depth of an object in water is:",
        "o": [
          "real depth × n",
          "real depth / n",
          "real depth + n",
          "real depth × n²"
        ],
        "a": "B",
        "e": "Apparent depth = real depth/n."
      },
      {
        "q": "Normal shift due to a glass slab of thickness t is:",
        "o": [
          "t(1 − 1/n)",
          "t(1 + 1/n)",
          "t/n",
          "tn"
        ],
        "a": "A",
        "e": "Shift = t(1 − 1/n)."
      },
      {
        "q": "Lateral displacement through a parallel glass slab depends on:",
        "o": [
          "t, i, r",
          "only t",
          "only i",
          "only r"
        ],
        "a": "A",
        "e": "d = t sin(i−r)/cos r."
      },
      {
        "q": "Speed of light in a medium of refractive index n is:",
        "o": [
          "nc",
          "c/n",
          "c n²",
          "c + n"
        ],
        "a": "B",
        "e": "v = c/n."
      },
      {
        "q": "Wavelength of light in medium of RI n is:",
        "o": [
          "λn",
          "λ/n",
          "λ n²",
          "λ"
        ],
        "a": "B",
        "e": "λ' = λ/n."
      },
      {
        "q": "Frequency of light when entering a medium:",
        "o": [
          "increases",
          "decreases",
          "remains unchanged",
          "becomes zero"
        ],
        "a": "C",
        "e": "Frequency constant across media."
      },
      {
        "q": "Lens maker's formula is:",
        "o": [
          "1/f = (n−1)(1/R₁ − 1/R₂)",
          "1/f = (n+1)(1/R₁ + 1/R₂)",
          "f = (n−1)(R₁ − R₂)",
          "1/f = n/(R₁R₂)"
        ],
        "a": "A",
        "e": "1/f = (n−1)(1/R₁ − 1/R₂)."
      },
      {
        "q": "Lens formula is:",
        "o": [
          "1/f = 1/v − 1/u",
          "1/f = 1/v + 1/u",
          "1/f = 1/u − 1/v",
          "f = uv"
        ],
        "a": "A",
        "e": "1/f = 1/v − 1/u."
      },
      {
        "q": "Mirror formula is:",
        "o": [
          "1/f = 1/v + 1/u",
          "1/f = 1/v − 1/u",
          "1/f = 1/u − 1/v",
          "f = uv"
        ],
        "a": "A",
        "e": "1/f = 1/v + 1/u."
      },
      {
        "q": "Magnification of a spherical mirror is:",
        "o": [
          "m = −v/u",
          "m = v/u",
          "m = −u/v",
          "m = uv"
        ],
        "a": "A",
        "e": "m = −v/u."
      },
      {
        "q": "Magnification of a lens is:",
        "o": [
          "m = −v/u",
          "m = v/u",
          "m = −u/v",
          "m = uv"
        ],
        "a": "B",
        "e": "m = v/u."
      },
      {
        "q": "Power of a lens is:",
        "o": [
          "P = f",
          "P = 1/f (m)",
          "P = f²",
          "P = f/2"
        ],
        "a": "B",
        "e": "P = 1/f."
      },
      {
        "q": "1 dioptre is the power of a lens of focal length:",
        "o": [
          "1 m",
          "1 cm",
          "1 mm",
          "100 m"
        ],
        "a": "A",
        "e": "1 D = 1 m⁻¹."
      },
      {
        "q": "Two thin lenses in contact have combined power:",
        "o": [
          "P₁ + P₂",
          "P₁ − P₂",
          "P₁P₂",
          "P₁/P₂"
        ],
        "a": "A",
        "e": "P = P₁ + P₂."
      },
      {
        "q": "Two thin lenses separated by distance d: 1/F =",
        "o": [
          "1/f₁ + 1/f₂ − d/(f₁f₂)",
          "1/f₁ + 1/f₂",
          "f₁+f₂",
          "f₁f₂"
        ],
        "a": "A",
        "e": "1/F = 1/f₁ + 1/f₂ − d/(f₁f₂)."
      },
      {
        "q": "Displacement method for focal length: f =",
        "o": [
          "(D² − d²)/(4D)",
          "(D² + d²)/(4D)",
          "(D − d)/2",
          "D/2"
        ],
        "a": "A",
        "e": "f = (D² − d²)/(4D)."
      },
      {
        "q": "For a concave mirror, object at F produces image at:",
        "o": [
          "F",
          "centre of curvature",
          "infinity",
          "pole"
        ],
        "a": "C",
        "e": "Image at infinity."
      },
      {
        "q": "Convex mirror always forms image that is:",
        "o": [
          "real, inverted",
          "virtual, erect, diminished",
          "real, erect",
          "virtual, inverted"
        ],
        "a": "B",
        "e": "Virtual, erect, diminished."
      },
      {
        "q": "Plane mirror forms image that is:",
        "o": [
          "real, inverted",
          "virtual, erect, same size",
          "real, erect",
          "virtual, inverted"
        ],
        "a": "B",
        "e": "Virtual, erect, same size, laterally inverted."
      },
      {
        "q": "Two plane mirrors inclined at angle θ. If 360/θ is even, number of images:",
        "o": [
          "360/θ",
          "360/θ − 1",
          "360/θ + 1",
          "(360/θ)²"
        ],
        "a": "B",
        "e": "n = 360/θ − 1 (when even)."
      },
      {
        "q": "Focal length of a spherical mirror is:",
        "o": [
          "R",
          "R/2",
          "2R",
          "R/4"
        ],
        "a": "B",
        "e": "f = R/2."
      },
      {
        "q": "New Cartesian sign convention: distances to the right of pole are:",
        "o": [
          "positive",
          "negative",
          "zero",
          "undefined"
        ],
        "a": "A",
        "e": "Right → positive."
      },
      {
        "q": "A convex lens is:",
        "o": [
          "converging",
          "diverging",
          "neither",
          "both"
        ],
        "a": "A",
        "e": "Convex → converging."
      },
      {
        "q": "A concave lens is:",
        "o": [
          "converging",
          "diverging",
          "neither",
          "both"
        ],
        "a": "B",
        "e": "Concave → diverging."
      },
      {
        "q": "When n_lens = n_medium, the lens:",
        "o": [
          "behaves as convex",
          "behaves as concave",
          "behaves as if it doesn't exist",
          "doubles in power"
        ],
        "a": "C",
        "e": "No refraction → lens disappears."
      },
      {
        "q": "When n_lens < n_medium, a convex lens behaves as:",
        "o": [
          "converging",
          "diverging",
          "plane glass",
          "mirror"
        ],
        "a": "B",
        "e": "Convex in denser medium → diverging."
      },
      {
        "q": "When n_lens > n_medium, a convex lens:",
        "o": [
          "remains converging",
          "becomes diverging",
          "disappears",
          "doubles power"
        ],
        "a": "A",
        "e": "Remains converging."
      },
      {
        "q": "Focal length of a lens in medium of RI n_m: f_m =",
        "o": [
          "f_air × n_rel",
          "f_air / n_rel",
          "f_air",
          "f_air × n_m"
        ],
        "a": "A",
        "e": "f_m = f_air × n_rel."
      },
      {
        "q": "In a prism, relation between A, δ, i, e is:",
        "o": [
          "A + δ = i + e",
          "A − δ = i + e",
          "A + δ = i − e",
          "A × δ = i × e"
        ],
        "a": "A",
        "e": "A + δ = i + e."
      },
      {
        "q": "At minimum deviation, angle of incidence equals:",
        "o": [
          "angle of refraction",
          "angle of emergence",
          "A",
          "A/2"
        ],
        "a": "B",
        "e": "i = e."
      },
      {
        "q": "At minimum deviation, r₁ = r₂ =",
        "o": [
          "A",
          "A/2",
          "2A",
          "δ"
        ],
        "a": "B",
        "e": "r = A/2."
      },
      {
        "q": "Prism formula at minimum deviation:",
        "o": [
          "n = sin((A+δm)/2)/sin(A/2)",
          "n = sin(A/2)/sin((A+δm)/2)",
          "n = sin(A)/sin(δm)",
          "n = sin(δm)/sin(A)"
        ],
        "a": "A",
        "e": "n = sin((A+δm)/2)/sin(A/2)."
      },
      {
        "q": "Deviation by a thin prism is:",
        "o": [
          "δ = (n−1)A",
          "δ = (n+1)A",
          "δ = nA",
          "δ = n/A"
        ],
        "a": "A",
        "e": "δ = (n−1)A."
      },
      {
        "q": "Angular dispersion is:",
        "o": [
          "(n_v − n_r)A",
          "(n_v + n_r)A",
          "(n_v − n_r)/A",
          "n_v n_r A"
        ],
        "a": "A",
        "e": "Angular dispersion = (n_v − n_r)A."
      },
      {
        "q": "Dispersive power ω of a prism material is:",
        "o": [
          "(n_v − n_r)/(n_y − 1)",
          "(n_v + n_r)/(n_y − 1)",
          "(n_v − n_r)(n_y − 1)",
          "(n_y − 1)/(n_v − n_r)"
        ],
        "a": "A",
        "e": "ω = (n_v − n_r)/(n_y − 1)."
      },
      {
        "q": "Cauchy's dispersion equation is:",
        "o": [
          "n = A + B/λ²",
          "n = A/λ² + B",
          "n = Aλ + B",
          "n = A/λ + B"
        ],
        "a": "A",
        "e": "n = A + B/λ²."
      },
      {
        "q": "Chromatic aberration in a lens arises because:",
        "o": [
          "lens has different focal lengths for different colours",
          "lens is too thick",
          "lens is dirty",
          "lens is curved"
        ],
        "a": "A",
        "e": "Different colours → different focal lengths."
      },
      {
        "q": "Condition for achromatic combination of two lenses in contact:",
        "o": [
          "ω₁/f₁ + ω₂/f₂ = 0",
          "ω₁ + ω₂ = 0",
          "f₁ + f₂ = 0",
          "ω₁/f₁ − ω₂/f₂ = 0"
        ],
        "a": "A",
        "e": "ω₁/f₁ + ω₂/f₂ = 0."
      },
      {
        "q": "Spherical aberration is due to:",
        "o": [
          "marginal vs paraxial rays focus at different points",
          "different colours focus differently",
          "lens has scratches",
          "lens is thin"
        ],
        "a": "A",
        "e": "Marginal rays focus differently."
      },
      {
        "q": "Hypermetropia means near point is:",
        "o": [
          "less than 25 cm",
          "more than 25 cm",
          "zero",
          "infinite"
        ],
        "a": "B",
        "e": "Near point > 25 cm."
      },
      {
        "q": "Simple microscope magnification at near point:",
        "o": [
          "M = 1 + D/f",
          "M = D/f",
          "M = f/D",
          "M = D − f"
        ],
        "a": "A",
        "e": "M = 1 + D/f."
      },
      {
        "q": "Simple microscope magnification when image at infinity:",
        "o": [
          "M = D/f",
          "M = 1 + D/f",
          "M = f/D",
          "M = 1"
        ],
        "a": "A",
        "e": "M = D/f."
      },
      {
        "q": "Compound microscope magnification is:",
        "o": [
          "m = m_o × m_e",
          "m = m_o + m_e",
          "m = m_o − m_e",
          "m = m_o/m_e"
        ],
        "a": "A",
        "e": "m = m_o × m_e."
      },
      {
        "q": "Tube length of compound microscope is:",
        "o": [
          "L = v_o + |u_e|",
          "L = f_o + f_e",
          "L = f_o − f_e",
          "L = 2(f_o + f_e)"
        ],
        "a": "A",
        "e": "L = v_o + |u_e|."
      },
      {
        "q": "Magnifying power of astronomical telescope in normal adjustment:",
        "o": [
          "M = f_o/f_e",
          "M = f_e/f_o",
          "M = f_o f_e",
          "M = f_o + f_e"
        ],
        "a": "A",
        "e": "M = f_o/f_e."
      },
      {
        "q": "Length of astronomical telescope in normal adjustment:",
        "o": [
          "L = f_o + f_e",
          "L = f_o − f_e",
          "L = f_o f_e",
          "L = f_o/f_e"
        ],
        "a": "A",
        "e": "L = f_o + f_e."
      },
      {
        "q": "For astronomical telescope focused at near point, M =",
        "o": [
          "(f_o/f_e)(1 + f_e/D)",
          "f_o/f_e",
          "(f_o/f_e)(1 − f_e/D)",
          "f_o/(f_e + D)"
        ],
        "a": "A",
        "e": "M = (f_o/f_e)(1 + f_e/D)."
      },
      {
        "q": "Resolving power of a telescope =",
        "o": [
          "D/1.22λ",
          "1.22λ/D",
          "Dλ",
          "1/(1.22Dλ)"
        ],
        "a": "A",
        "e": "RP = D/1.22λ."
      },
      {
        "q": "Terrestrial telescope has an extra:",
        "o": [
          "erecting lens",
          "concave mirror",
          "prism",
          "concave lens only"
        ],
        "a": "A",
        "e": "Erecting lens for erect final image."
      },
      {
        "q": "Galilean telescope uses as eyepiece:",
        "o": [
          "convex lens",
          "concave lens",
          "convex mirror",
          "prism"
        ],
        "a": "B",
        "e": "Concave eyepiece."
      },
      {
        "q": "Resolving power of a microscope =",
        "o": [
          "2n sinθ/λ",
          "λ/(2n sinθ)",
          "n sinθ/λ",
          "2λ/(n sinθ)"
        ],
        "a": "A",
        "e": "RP = 2n sinθ/λ."
      },
      {
        "q": "Focal length of human eye lens is about:",
        "o": [
          "2 cm",
          "0.2 cm",
          "20 cm",
          "200 cm"
        ],
        "a": "A",
        "e": "≈ 2 cm."
      },
      {
        "q": "Least distance of distinct vision for normal eye:",
        "o": [
          "25 cm",
          "2.5 cm",
          "250 cm",
          "infinity"
        ],
        "a": "A",
        "e": "D = 25 cm."
      },
      {
        "q": "Myopia is corrected by:",
        "o": [
          "convex lens",
          "concave lens",
          "cylindrical lens",
          "bifocal lens"
        ],
        "a": "B",
        "e": "Concave lens."
      },
      {
        "q": "Hypermetropia is corrected by:",
        "o": [
          "convex lens",
          "concave lens",
          "cylindrical lens",
          "plane glass"
        ],
        "a": "A",
        "e": "Convex lens."
      },
      {
        "q": "Presbyopia is corrected by:",
        "o": [
          "bifocal lens",
          "concave lens",
          "convex lens only",
          "cylindrical lens"
        ],
        "a": "A",
        "e": "Bifocal lens."
      },
      {
        "q": "Astigmatism is corrected by:",
        "o": [
          "cylindrical lens",
          "concave lens",
          "convex lens",
          "bifocal"
        ],
        "a": "A",
        "e": "Cylindrical lens."
      },
      {
        "q": "In myopia, the image forms:",
        "o": [
          "in front of retina",
          "behind retina",
          "on retina",
          "at infinity"
        ],
        "a": "A",
        "e": "Image before retina."
      },
      {
        "q": "In hypermetropia, the image forms:",
        "o": [
          "in front of retina",
          "behind retina",
          "on retina",
          "at infinity"
        ],
        "a": "B",
        "e": "Image beyond retina."
      },
      {
        "q": "Power of lens to correct myopia with far point distance d (m):",
        "o": [
          "P = −1/d",
          "P = +1/d",
          "P = −d",
          "P = +d"
        ],
        "a": "A",
        "e": "P = −1/d."
      },
      {
        "q": "Refraction at a spherical surface: n₂/v − n₁/u =",
        "o": [
          "(n₂ − n₁)/R",
          "(n₂ + n₁)/R",
          "(n₁ − n₂)/R",
          "(n₂ − n₁)R"
        ],
        "a": "A",
        "e": "n₂/v − n₁/u = (n₂ − n₁)/R."
      },
      {
        "q": "Lens maker's formula is derived from:",
        "o": [
          "refraction at two spherical surfaces",
          "reflection at one surface",
          "diffraction",
          "polarisation"
        ],
        "a": "A",
        "e": "Two refractions."
      },
      {
        "q": "A thin lens approximation assumes:",
        "o": [
          "thickness is negligible",
          "lens has zero RI",
          "lens is spherical mirror",
          "lens is concave"
        ],
        "a": "A",
        "e": "Negligible thickness."
      },
      {
        "q": "In a convex lens ray diagram, a ray through optical centre:",
        "o": [
          "goes undeviated",
          "reflects back",
          "focuses at F",
          "parallels principal axis"
        ],
        "a": "A",
        "e": "Undeviated."
      },
      {
        "q": "In a concave lens ray diagram, a parallel ray:",
        "o": [
          "appears to come from F",
          "passes through F",
          "reflects back",
          "goes undeviated"
        ],
        "a": "A",
        "e": "Appears from F."
      },
      {
        "q": "In a concave mirror, a parallel ray to principal axis:",
        "o": [
          "passes through F",
          "appears from F",
          "goes undeviated",
          "reflects at 90°"
        ],
        "a": "A",
        "e": "Reflects through F."
      },
      {
        "q": "In a concave mirror, a ray through F:",
        "o": [
          "reflects parallel to principal axis",
          "reflects through F",
          "goes undeviated",
          "reflects through centre"
        ],
        "a": "A",
        "e": "Reflects parallel."
      },
      {
        "q": "Concave mirror is used in:",
        "o": [
          "headlights and shaving mirrors",
          "rear-view mirrors",
          "peepholes",
          "myopia correction"
        ],
        "a": "A",
        "e": "Headlights, shaving mirrors."
      },
      {
        "q": "Convex mirror is used as:",
        "o": [
          "rear-view mirror in vehicles",
          "headlights",
          "solar cooker",
          "magnifying glass"
        ],
        "a": "A",
        "e": "Rear-view mirror."
      },
      {
        "q": "Convex lens is used in:",
        "o": [
          "magnifying glass and camera",
          "rear-view mirror",
          "correcting myopia",
          "peephole"
        ],
        "a": "A",
        "e": "Magnifying glass, camera."
      },
      {
        "q": "Concave lens is used in:",
        "o": [
          "correcting myopia",
          "magnifying glass",
          "camera",
          "projector"
        ],
        "a": "A",
        "e": "Myopia correction."
      },
      {
        "q": "Optical fibre works on principle of:",
        "o": [
          "total internal reflection",
          "refraction",
          "diffraction",
          "polarisation"
        ],
        "a": "A",
        "e": "TIR."
      },
      {
        "q": "In an optical fibre, the core has:",
        "o": [
          "higher RI than cladding",
          "lower RI than cladding",
          "same RI as cladding",
          "zero RI"
        ],
        "a": "A",
        "e": "Core RI > cladding RI."
      },
      {
        "q": "Optical fibres are used in:",
        "o": [
          "communication and endoscopy",
          "cooking",
          "radar",
          "night vision only"
        ],
        "a": "A",
        "e": "Communication, endoscopy."
      },
      {
        "q": "Mirage is due to:",
        "o": [
          "refraction and TIR in layered air",
          "dispersion only",
          "diffraction",
          "scattering"
        ],
        "a": "A",
        "e": "Refraction + TIR."
      },
      {
        "q": "Rainbow is formed due to:",
        "o": [
          "refraction + dispersion + TIR",
          "only refraction",
          "only reflection",
          "only scattering"
        ],
        "a": "A",
        "e": "All three."
      },
      {
        "q": "Primary rainbow involves:",
        "o": [
          "one internal reflection",
          "two internal reflections",
          "no internal reflection",
          "three"
        ],
        "a": "A",
        "e": "One TIR."
      },
      {
        "q": "Secondary rainbow involves:",
        "o": [
          "two internal reflections",
          "one internal reflection",
          "no internal reflection",
          "three"
        ],
        "a": "A",
        "e": "Two TIRs."
      },
      {
        "q": "Tyndall effect is:",
        "o": [
          "scattering of light by colloidal particles",
          "diffraction by slit",
          "interference in thin film",
          "polarisation by reflection"
        ],
        "a": "A",
        "e": "Colloidal scattering."
      },
      {
        "q": "Blue colour of sky is due to:",
        "o": [
          "scattering of shorter wavelengths by air molecules",
          "refraction",
          "reflection",
          "dispersion"
        ],
        "a": "A",
        "e": "Blue scatters more."
      },
      {
        "q": "Red colour of sun at sunrise/sunset is due to:",
        "o": [
          "longer path causes more scattering of blue",
          "sun emits more red",
          "TIR in atmosphere",
          "dispersion by clouds"
        ],
        "a": "A",
        "e": "Long path → blue scattered away."
      },
      {
        "q": "Critical angle of water (n = 4/3) is about:",
        "o": [
          "48.6°",
          "42°",
          "24°",
          "60°"
        ],
        "a": "A",
        "e": "≈ 48.6°."
      },
      {
        "q": "Sparkling of diamond is due to:",
        "o": [
          "total internal reflection due to high RI",
          "high transparency",
          "low RI",
          "dispersion only"
        ],
        "a": "A",
        "e": "High RI → TIR."
      },
      {
        "q": "Refractive index of a medium with increasing wavelength:",
        "o": [
          "decreases",
          "increases",
          "remains constant",
          "fluctuates"
        ],
        "a": "A",
        "e": "n = A + B/λ² → decreases with λ."
      },
      {
        "q": "Order of RI in visible spectrum (increasing):",
        "o": [
          "red < orange < yellow < green < blue < violet",
          "violet < blue < green < yellow < orange < red",
          "same for all",
          "random"
        ],
        "a": "A",
        "e": "Red to violet → RI increases."
      },
      {
        "q": "Dispersion of light occurs because:",
        "o": [
          "RI depends on wavelength",
          "light has different speeds in vacuum",
          "prism is coloured",
          "light has amplitude"
        ],
        "a": "A",
        "e": "n depends on λ."
      },
      {
        "q": "A spectrometer is used to measure:",
        "o": [
          "angles of prism and deviations",
          "current in a circuit",
          "temperature",
          "wavelength of sound"
        ],
        "a": "A",
        "e": "Prism angles, deviations."
      },
      {
        "q": "Resolving power of a microscope depends on:",
        "o": [
          "RI of medium and semi-angle of cone",
          "only focal length",
          "only magnification",
          "only colour"
        ],
        "a": "A",
        "e": "RP = 2n sinθ/λ."
      },
      {
        "q": "Numerical aperture of a microscope is:",
        "o": [
          "n sinθ",
          "n cosθ",
          "n tanθ",
          "n/θ"
        ],
        "a": "A",
        "e": "NA = n sinθ."
      },
      {
        "q": "A camera lens is usually a:",
        "o": [
          "convex lens or combination",
          "concave lens only",
          "cylindrical lens",
          "prism"
        ],
        "a": "A",
        "e": "Convex lens."
      },
      {
        "q": "A slide projector uses a:",
        "o": [
          "convex lens to form real magnified image",
          "concave lens",
          "cylindrical lens",
          "plane mirror only"
        ],
        "a": "A",
        "e": "Convex lens."
      },
      {
        "q": "A concave mirror can produce magnification:",
        "o": [
          "greater than 1, less than 1, or equal to 1",
          "only greater than 1",
          "only less than 1",
          "only equal to 1"
        ],
        "a": "A",
        "e": "Variable magnification."
      },
      {
        "q": "A convex mirror's magnification is always:",
        "o": [
          "less than 1",
          "greater than 1",
          "equal to 1",
          "negative and > 1"
        ],
        "a": "A",
        "e": "m < 1 always."
      },
      {
        "q": "A convex lens forms real image of same size at 40 cm. Focal length:",
        "o": [
          "10 cm",
          "20 cm",
          "40 cm",
          "80 cm"
        ],
        "a": "B",
        "e": "At 2F → f = 20 cm."
      },
      {
        "q": "Object at 30 cm from convex lens (f = 20 cm). Image distance:",
        "o": [
          "30 cm",
          "40 cm",
          "60 cm",
          "20 cm"
        ],
        "a": "C",
        "e": "v = 60 cm."
      },
      {
        "q": "Object at 10 cm from convex lens (f = 20 cm). Image distance:",
        "o": [
          "−20 cm",
          "+20 cm",
          "−10 cm",
          "+10 cm"
        ],
        "a": "A",
        "e": "v = −20 cm (virtual)."
      },
      {
        "q": "Magnification for object at 30 cm, image at 60 cm (convex lens):",
        "o": [
          "+2",
          "−2",
          "+0.5",
          "−0.5"
        ],
        "a": "B",
        "e": "m = v/u = 60/(−30) = −2."
      },
      {
        "q": "Object at 2F of convex lens → image at:",
        "o": [
          "F",
          "2F",
          "3F",
          "infinity"
        ],
        "a": "B",
        "e": "Image at 2F, same size."
      },
      {
        "q": "Object beyond 2F of convex lens → image:",
        "o": [
          "real, inverted, diminished between F and 2F",
          "real, inverted, magnified beyond 2F",
          "virtual, erect",
          "image at infinity"
        ],
        "a": "A",
        "e": "Between F and 2F, real, diminished."
      },
      {
        "q": "Object between F and 2F of convex lens → image:",
        "o": [
          "real, inverted, magnified beyond 2F",
          "real, inverted, diminished",
          "virtual, erect",
          "image at F"
        ],
        "a": "A",
        "e": "Beyond 2F, real, magnified."
      },
      {
        "q": "Object at F of convex lens → image at:",
        "o": [
          "F",
          "2F",
          "infinity",
          "pole"
        ],
        "a": "C",
        "e": "Image at infinity."
      },
      {
        "q": "Object between F and optical centre of convex lens → image:",
        "o": [
          "real, inverted",
          "virtual, erect, magnified",
          "virtual, diminished",
          "real, magnified"
        ],
        "a": "B",
        "e": "Virtual, erect, magnified."
      },
      {
        "q": "Concave lens always forms image that is:",
        "o": [
          "real, inverted",
          "virtual, erect, diminished",
          "real, erect",
          "virtual, magnified"
        ],
        "a": "B",
        "e": "Virtual, erect, diminished."
      },
      {
        "q": "Concave mirror radius 30 cm. Focal length:",
        "o": [
          "30 cm",
          "15 cm",
          "60 cm",
          "−15 cm"
        ],
        "a": "D",
        "e": "f = R/2 = −15 cm."
      },
      {
        "q": "Convex mirror radius 30 cm. Focal length:",
        "o": [
          "+15 cm",
          "−15 cm",
          "+30 cm",
          "−30 cm"
        ],
        "a": "A",
        "e": "f = +15 cm."
      },
      {
        "q": "Object at 15 cm from concave mirror (f = 10 cm). Image distance:",
        "o": [
          "15 cm",
          "30 cm",
          "45 cm",
          "60 cm"
        ],
        "a": "B",
        "e": "v = −30 cm (real)."
      },
      {
        "q": "Object at infinity for concave mirror → image at:",
        "o": [
          "F",
          "2F",
          "infinity",
          "pole"
        ],
        "a": "A",
        "e": "Image at F."
      },
      {
        "q": "Magnification for object at F of concave mirror:",
        "o": [
          "1",
          "0",
          "infinite",
          "−1"
        ],
        "a": "C",
        "e": "Image at infinity."
      },
      {
        "q": "Concave mirror f = 20 cm gives image same size as object when u =",
        "o": [
          "20 cm",
          "40 cm",
          "10 cm",
          "infinity"
        ],
        "a": "B",
        "e": "u = 2f = 40 cm."
      },
      {
        "q": "A plane mirror is rotated by θ. Reflected ray rotates by:",
        "o": [
          "θ",
          "2θ",
          "θ/2",
          "4θ"
        ],
        "a": "B",
        "e": "2θ."
      },
      {
        "q": "Deviation by plane mirror:",
        "o": [
          "180° − 2i",
          "180° + 2i",
          "2i",
          "i"
        ],
        "a": "A",
        "e": "δ = 180° − 2i."
      },
      {
        "q": "At normal incidence on plane mirror, deviation is:",
        "o": [
          "0°",
          "90°",
          "180°",
          "360°"
        ],
        "a": "C",
        "e": "δ = 180°."
      },
      {
        "q": "Two plane mirrors at 60°. Number of images:",
        "o": [
          "4",
          "5",
          "6",
          "3"
        ],
        "a": "B",
        "e": "n = 360/60 − 1 = 5."
      },
      {
        "q": "Two plane mirrors at 90°. Number of images:",
        "o": [
          "2",
          "3",
          "4",
          "5"
        ],
        "a": "B",
        "e": "n = 4−1 = 3."
      },
      {
        "q": "Glass slab thickness 3 cm, RI 1.5. Normal shift:",
        "o": [
          "1 cm",
          "1.5 cm",
          "2 cm",
          "3 cm"
        ],
        "a": "A",
        "e": "t(1−1/n) = 1 cm."
      },
      {
        "q": "Object appears at 4 cm when real depth is 6 cm. RI =",
        "o": [
          "1.5",
          "1.33",
          "1.6",
          "1.2"
        ],
        "a": "A",
        "e": "n = 6/4 = 1.5."
      },
      {
        "q": "A coin in a beaker of water appears raised due to:",
        "o": [
          "refraction",
          "reflection",
          "diffraction",
          "polarisation"
        ],
        "a": "A",
        "e": "Apparent shift by refraction."
      },
      {
        "q": "In a rectangular glass slab, emergent ray is:",
        "o": [
          "parallel to incident ray",
          "at 90° to incident ray",
          "opposite to incident ray",
          "converging toward normal"
        ],
        "a": "A",
        "e": "Parallel."
      },
      {
        "q": "Powers +3D and −1D in contact → resultant power:",
        "o": [
          "+4D",
          "+2D",
          "−4D",
          "−2D"
        ],
        "a": "B",
        "e": "P = +2 D."
      },
      {
        "q": "Resultant focal length of lenses +3D and −1D:",
        "o": [
          "0.5 m",
          "2 m",
          "1 m",
          "0.33 m"
        ],
        "a": "A",
        "e": "f = 1/2 = 0.5 m."
      },
      {
        "q": "Convex lenses 10 cm and 15 cm in contact → combined f:",
        "o": [
          "6 cm",
          "5 cm",
          "25 cm",
          "150 cm"
        ],
        "a": "A",
        "e": "F = 6 cm."
      },
      {
        "q": "Convex lens f=20 cm cut along principal axis → each half f =",
        "o": [
          "20 cm",
          "10 cm",
          "40 cm",
          "80 cm"
        ],
        "a": "A",
        "e": "f unchanged = 20 cm."
      },
      {
        "q": "Biconvex lens R₁ = R₂ = R. 1/f =",
        "o": [
          "(n−1)(2/R)",
          "(n−1)(1/R)",
          "(n−1)R",
          "(n−1)/R²"
        ],
        "a": "A",
        "e": "1/f = (n−1)(2/R)."
      },
      {
        "q": "Plano-convex lens R₁ = R, R₂ = ∞. 1/f =",
        "o": [
          "(n−1)/R",
          "(n−1)(2/R)",
          "(n−1)R",
          "1/(nR)"
        ],
        "a": "A",
        "e": "1/f = (n−1)/R."
      },
      {
        "q": "Biconvex R = 20 cm, n = 1.5. Focal length:",
        "o": [
          "20 cm",
          "10 cm",
          "30 cm",
          "40 cm"
        ],
        "a": "A",
        "e": "f = 20 cm."
      },
      {
        "q": "Lens f=50 cm in air immersed in water (n_w = 4/3, n_lens = 1.5). New f:",
        "o": [
          "200 cm",
          "100 cm",
          "50 cm",
          "400 cm"
        ],
        "a": "A",
        "e": "f_water = 200 cm."
      },
      {
        "q": "Focal lengths f₁=20, f₂=−30 in contact. Resultant F =",
        "o": [
          "60 cm",
          "−60 cm",
          "10 cm",
          "30 cm"
        ],
        "a": "A",
        "e": "1/F = 1/20 − 1/30 = 1/60 → F = 60."
      },
      {
        "q": "Achromatic doublet combines:",
        "o": [
          "crown glass convex + flint glass concave",
          "two convex lenses",
          "two concave lenses",
          "glass + water"
        ],
        "a": "A",
        "e": "Crown convex + flint concave."
      },
      {
        "q": "Power of lens with f = 25 cm:",
        "o": [
          "+4 D",
          "−4 D",
          "+25 D",
          "+2.5 D"
        ],
        "a": "A",
        "e": "P = +4 D."
      },
      {
        "q": "Power of lens with f = −50 cm:",
        "o": [
          "+2 D",
          "−2 D",
          "+50 D",
          "−50 D"
        ],
        "a": "B",
        "e": "P = −2 D."
      },
      {
        "q": "Magnifying glass of 10 D has focal length:",
        "o": [
          "10 cm",
          "1 cm",
          "100 cm",
          "20 cm"
        ],
        "a": "A",
        "e": "f = 10 cm."
      },
      {
        "q": "Lens with 4 D has focal length:",
        "o": [
          "25 cm",
          "4 cm",
          "40 cm",
          "100 cm"
        ],
        "a": "A",
        "e": "f = 25 cm."
      },
      {
        "q": "Simple microscope (D=25, f=5). M at near point:",
        "o": [
          "6",
          "5",
          "1",
          "25"
        ],
        "a": "A",
        "e": "M = 1+D/f = 6."
      },
      {
        "q": "Simple microscope (f=5, D=25). M at infinity:",
        "o": [
          "5",
          "6",
          "25",
          "1"
        ],
        "a": "A",
        "e": "M = D/f = 5."
      },
      {
        "q": "m_o = 10, m_e = 5 → total m =",
        "o": [
          "15",
          "50",
          "5",
          "2"
        ],
        "a": "B",
        "e": "m = 50."
      },
      {
        "q": "Compound microscope: objective has small f because:",
        "o": [
          "high magnification",
          "erect image",
          "reduce chromatic aberration",
          "virtual image"
        ],
        "a": "A",
        "e": "Small f_o → high magnification."
      },
      {
        "q": "Telescope f_o = 100 cm, f_e = 5 cm. M =",
        "o": [
          "20",
          "105",
          "95",
          "500"
        ],
        "a": "A",
        "e": "M = 20."
      },
      {
        "q": "Telescope f_o = 100, f_e = 5. Length =",
        "o": [
          "20 cm",
          "95 cm",
          "105 cm",
          "500 cm"
        ],
        "a": "C",
        "e": "L = 105 cm."
      },
      {
        "q": "Resolving power of telescope with large aperture is:",
        "o": [
          "high",
          "low",
          "zero",
          "infinite"
        ],
        "a": "A",
        "e": "RP ∝ D."
      },
      {
        "q": "Galilean telescope final image:",
        "o": [
          "real, inverted",
          "virtual, erect",
          "real, erect",
          "virtual, inverted"
        ],
        "a": "B",
        "e": "Virtual, erect."
      },
      {
        "q": "Terrestrial telescope's extra lens used to:",
        "o": [
          "erect the image",
          "magnify",
          "reduce aberration",
          "increase RP"
        ],
        "a": "A",
        "e": "Erecting lens."
      },
      {
        "q": "Focal length of eye lens changes due to:",
        "o": [
          "ciliary muscles",
          "retina",
          "cornea",
          "iris"
        ],
        "a": "A",
        "e": "Ciliary muscles."
      },
      {
        "q": "A convex lens of focal length 30 cm and a concave lens of focal length 20 cm are placed in contact. The nature of the combination is:",
        "o": [
          "Converging",
          "Diverging",
          "Plane glass",
          "Cannot be determined"
        ],
        "a": "B",
        "e": "P = 1/30 − 1/20 = −1/60 → F = −60 cm (diverging)."
      },
      {
        "q": "An object is placed 40 cm from a concave mirror of focal length 15 cm. Magnification:",
        "o": [
          "−0.6",
          "+0.6",
          "−1.5",
          "+1.5"
        ],
        "a": "A",
        "e": "1/v = 1/f − 1/u = −1/15 + 1/40 → v = −24 cm → m = −v/u = −(−24)/(−40) = −0.6."
      },
      {
        "q": "The angle of minimum deviation for an equilateral prism of refractive index √2 is:",
        "o": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "a": "A",
        "e": "For A = 60°, n = √2 → δm = 30°."
      }
    ]
  },
  "ch10": {
    "title": "Ch 10 – Wave Optics",
    "questions": [
      {
        "q": "Wavefront is defined as:",
        "o": [
          "surface of constant phase",
          "surface of constant amplitude",
          "surface of constant frequency",
          "surface of constant intensity"
        ],
        "a": "A",
        "e": "Wavefront = locus of points having same phase."
      },
      {
        "q": "Wavefront from a point source at finite distance is:",
        "o": [
          "plane",
          "spherical",
          "cylindrical",
          "elliptical"
        ],
        "a": "B",
        "e": "Point source at finite distance → spherical wavefront."
      },
      {
        "q": "Wavefront from a point source at infinity is:",
        "o": [
          "spherical",
          "plane",
          "cylindrical",
          "elliptical"
        ],
        "a": "B",
        "e": "Source at infinity → plane wavefront."
      },
      {
        "q": "Wavefront from a line source is:",
        "o": [
          "spherical",
          "plane",
          "cylindrical",
          "elliptical"
        ],
        "a": "C",
        "e": "Line source → cylindrical wavefront."
      },
      {
        "q": "A ray of light is always:",
        "o": [
          "parallel to wavefront",
          "perpendicular to wavefront",
          "at 45° to wavefront",
          "curved on wavefront"
        ],
        "a": "B",
        "e": "Ray ⊥ wavefront."
      },
      {
        "q": "Huygens' principle states that:",
        "o": [
          "every point on wavefront acts as secondary source of wavelets",
          "light is a particle",
          "light is a wave only in vacuum",
          "wavefront is always spherical"
        ],
        "a": "A",
        "e": "Every point on wavefront → secondary wavelets."
      },
      {
        "q": "The envelope of secondary wavelets gives:",
        "o": [
          "new position of wavefront",
          "ray direction",
          "frequency",
          "wavelength"
        ],
        "a": "A",
        "e": "Forward envelope = new wavefront."
      },
      {
        "q": "Huygens' principle is used to explain:",
        "o": [
          "reflection and refraction",
          "photoelectric effect",
          "Compton effect",
          "radioactive decay"
        ],
        "a": "A",
        "e": "Explains reflection, refraction, diffraction."
      },
      {
        "q": "During refraction, the frequency of light:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes zero"
        ],
        "a": "C",
        "e": "Frequency constant across media."
      },
      {
        "q": "Speed of light in denser medium compared to vacuum is:",
        "o": [
          "greater",
          "same",
          "less",
          "infinite"
        ],
        "a": "C",
        "e": "v = c/n < c in denser medium."
      },
      {
        "q": "Wavelength of light in denser medium compared to vacuum:",
        "o": [
          "greater",
          "same",
          "less",
          "infinite"
        ],
        "a": "C",
        "e": "λ' = λ/n < λ."
      },
      {
        "q": "Two coherent sources must have:",
        "o": [
          "constant phase difference",
          "same amplitude",
          "same wavelength only",
          "same intensity"
        ],
        "a": "A",
        "e": "Coherent → constant phase difference."
      },
      {
        "q": "Coherent sources are obtained by:",
        "o": [
          "two independent lamps",
          "splitting a single source",
          "one lamp and one laser",
          "using lenses"
        ],
        "a": "B",
        "e": "Splitting single source → coherent."
      },
      {
        "q": "Interference of light confirms:",
        "o": [
          "particle nature",
          "wave nature",
          "dual nature",
          "none"
        ],
        "a": "B",
        "e": "Interference → wave nature of light."
      },
      {
        "q": "Condition for constructive interference is path difference =",
        "o": [
          "nλ",
          "(2n+1)λ/2",
          "nλ/2",
          "(2n+1)λ"
        ],
        "a": "A",
        "e": "Constructive: Δ = nλ."
      },
      {
        "q": "Condition for destructive interference is path difference =",
        "o": [
          "nλ",
          "(2n+1)λ/2",
          "nλ/2",
          "(2n+1)λ"
        ],
        "a": "B",
        "e": "Destructive: Δ = (2n+1)λ/2."
      },
      {
        "q": "Phase difference δ and path difference Δ are related by:",
        "o": [
          "δ = (2π/λ)Δ",
          "δ = (λ/2π)Δ",
          "δ = 2πλΔ",
          "δ = Δ/λ"
        ],
        "a": "A",
        "e": "δ = (2π/λ)Δ."
      },
      {
        "q": "In Young's double slit experiment, fringe width β =",
        "o": [
          "λD/d",
          "λd/D",
          "Dd/λ",
          "λDd"
        ],
        "a": "A",
        "e": "β = λD/d."
      },
      {
        "q": "Fringe width is directly proportional to:",
        "o": [
          "wavelength",
          "distance between slits",
          "slit width",
          "intensity"
        ],
        "a": "A",
        "e": "β ∝ λ."
      },
      {
        "q": "Fringe width is inversely proportional to:",
        "o": [
          "distance between screen and slits",
          "slit separation",
          "wavelength",
          "intensity"
        ],
        "a": "B",
        "e": "β ∝ 1/d."
      },
      {
        "q": "If monochromatic red light is replaced by blue light in YDSE, fringe width:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes infinite"
        ],
        "a": "B",
        "e": "β ∝ λ → blue has smaller λ → smaller β."
      },
      {
        "q": "If the entire YDSE apparatus is immersed in water, fringe width:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes zero"
        ],
        "a": "B",
        "e": "β ∝ λ/n → smaller in water."
      },
      {
        "q": "If white light is used in YDSE, the central fringe is:",
        "o": [
          "red",
          "white",
          "blue",
          "dark"
        ],
        "a": "B",
        "e": "All wavelengths → central white fringe."
      },
      {
        "q": "If one slit in YDSE is covered with opaque plate, the fringes:",
        "o": [
          "disappear",
          "remain bright",
          "become sharper",
          "change colour"
        ],
        "a": "A",
        "e": "No interference → no fringes."
      },
      {
        "q": "In YDSE, if path difference is λ, then fringe is:",
        "o": [
          "bright",
          "dark",
          "partially bright",
          "partially dark"
        ],
        "a": "A",
        "e": "Constructive → bright fringe."
      },
      {
        "q": "In YDSE, the intensity at a point where path difference = λ/2:",
        "o": [
          "maximum",
          "minimum (zero)",
          "average",
          "same as central"
        ],
        "a": "B",
        "e": "Destructive → zero intensity."
      },
      {
        "q": "Ratio of maximum to minimum intensity when amplitudes are 3:1:",
        "o": [
          "4:1",
          "9:1",
          "16:4",
          "3:1"
        ],
        "a": "A",
        "e": "I ∝ a² → (4/2)² = 4:1."
      },
      {
        "q": "Width of central maximum in single slit diffraction is:",
        "o": [
          "2λD/a",
          "λD/a",
          "λD/2a",
          "λD/a²"
        ],
        "a": "A",
        "e": "Central max width = 2λD/a."
      },
      {
        "q": "In single slit diffraction, condition for minima is:",
        "o": [
          "a sinθ = nλ",
          "a sinθ = (2n+1)λ/2",
          "a sinθ = λ/2",
          "a cosθ = nλ"
        ],
        "a": "A",
        "e": "Minima: a sinθ = nλ (n ≠ 0)."
      },
      {
        "q": "Width of central maximum decreases when:",
        "o": [
          "wavelength increases",
          "slit width increases",
          "screen distance increases",
          "intensity increases"
        ],
        "a": "B",
        "e": "W_c ∝ 1/a → larger slit → smaller central max."
      },
      {
        "q": "Diffraction is due to:",
        "o": [
          "bending of waves around obstacles",
          "reflection",
          "refraction",
          "polarisation"
        ],
        "a": "A",
        "e": "Bending of waves around edges."
      },
      {
        "q": "Diffraction confirms:",
        "o": [
          "particle nature",
          "wave nature",
          "dual nature",
          "none"
        ],
        "a": "B",
        "e": "Diffraction → wave nature."
      },
      {
        "q": "Width of central maximum in diffraction is proportional to:",
        "o": [
          "λ",
          "λ²",
          "λ/2",
          "1/λ"
        ],
        "a": "A",
        "e": "W ∝ λ."
      },
      {
        "q": "A diffraction grating is used to:",
        "o": [
          "disperse light into spectrum",
          "focus light",
          "polarise light",
          "reflect light"
        ],
        "a": "A",
        "e": "Grating disperses light into its spectrum."
      },
      {
        "q": "Number of orders possible with grating: n_max =",
        "o": [
          "d/λ",
          "λ/d",
          "d·λ",
          "d²/λ"
        ],
        "a": "A",
        "e": "n_max = d/λ."
      },
      {
        "q": "Resolving power of grating is:",
        "o": [
          "nN",
          "1/nN",
          "N/n",
          "n/N"
        ],
        "a": "A",
        "e": "RP = nN (order × number of slits)."
      },
      {
        "q": "In YDSE, the distance between consecutive bright fringes is called:",
        "o": [
          "fringe width",
          "coherence length",
          "path difference",
          "phase difference"
        ],
        "a": "A",
        "e": "Fringe width = β."
      },
      {
        "q": "In YDSE, d = 0.1 mm, D = 1 m, λ = 500 nm. Fringe width:",
        "o": [
          "5 mm",
          "0.5 mm",
          "0.05 mm",
          "50 mm"
        ],
        "a": "A",
        "e": "β = 500×10⁻⁹ × 1 / (0.1×10⁻³) = 5×10⁻³ m = 5 mm."
      },
      {
        "q": "In YDSE, fringe width is 2 mm. If D is doubled, β becomes:",
        "o": [
          "1 mm",
          "2 mm",
          "4 mm",
          "8 mm"
        ],
        "a": "C",
        "e": "β ∝ D → doubled → 4 mm."
      },
      {
        "q": "In YDSE, d = 1 mm, D = 1 m, β = 0.5 mm. λ =",
        "o": [
          "500 nm",
          "5000 nm",
          "50 nm",
          "5 nm"
        ],
        "a": "A",
        "e": "λ = βd/D = 0.5×10⁻³ × 10⁻³ / 1 = 5×10⁻⁷ = 500 nm."
      },
      {
        "q": "A thin film appears coloured in reflected light due to:",
        "o": [
          "interference",
          "diffraction",
          "refraction",
          "polarisation"
        ],
        "a": "A",
        "e": "Interference in thin film."
      },
      {
        "q": "Condition for bright fringe in thin film (reflected light):",
        "o": [
          "2μt cos r = (2n+1)λ/2",
          "2μt cos r = nλ",
          "2μt cos r = 0",
          "2μt cos r = λ/4"
        ],
        "a": "A",
        "e": "Due to phase shift π on reflection → condition for max reflected."
      },
      {
        "q": "Newton's rings are formed due to:",
        "o": [
          "interference in thin air film",
          "diffraction",
          "polarisation",
          "refraction"
        ],
        "a": "A",
        "e": "Interference in wedge-shaped air film."
      },
      {
        "q": "Newton's rings in reflected light have:",
        "o": [
          "bright centre",
          "dark centre",
          "coloured centre",
          "white centre"
        ],
        "a": "B",
        "e": "Dark centre due to phase shift π."
      },
      {
        "q": "In Newton's rings, the radius of n-th dark ring is proportional to:",
        "o": [
          "√n",
          "n",
          "n²",
          "1/n"
        ],
        "a": "A",
        "e": "r_n ∝ √(nλR)."
      },
      {
        "q": "Newton's rings can be used to determine:",
        "o": [
          "wavelength of light",
          "speed of light",
          "RI of solid",
          "amplitude"
        ],
        "a": "A",
        "e": "λ = r_n²/(nR)."
      },
      {
        "q": "Polarisation of light proves that:",
        "o": [
          "light is transverse wave",
          "light is longitudinal wave",
          "light is particle",
          "light is both"
        ],
        "a": "A",
        "e": "Polarisation → transverse nature."
      },
      {
        "q": "Unpolarised light has electric field:",
        "o": [
          "in one direction",
          "in all directions perpendicular to propagation",
          "parallel to propagation",
          "zero"
        ],
        "a": "B",
        "e": "E oscillates in all planes perpendicular to direction."
      },
      {
        "q": "A polaroid is used to:",
        "o": [
          "polarise light",
          "disperse light",
          "amplify light",
          "diffract light"
        ],
        "a": "A",
        "e": "Polaroid polarizes light."
      },
      {
        "q": "Malus' law states that intensity of polarised light passing through analyzer is:",
        "o": [
          "I₀ cos²θ",
          "I₀ sin²θ",
          "I₀ cosθ",
          "I₀ sinθ"
        ],
        "a": "A",
        "e": "I = I₀ cos²θ."
      },
      {
        "q": "When analyzer is perpendicular to polariser, intensity is:",
        "o": [
          "maximum",
          "zero",
          "half",
          "I₀/4"
        ],
        "a": "B",
        "e": "cos²90° = 0."
      },
      {
        "q": "When analyzer is parallel to polariser, intensity is:",
        "o": [
          "zero",
          "maximum",
          "half",
          "I₀/4"
        ],
        "a": "B",
        "e": "cos²0° = 1 → max."
      },
      {
        "q": "Brewster's law relates:",
        "o": [
          "polarizing angle and refractive index",
          "intensity and amplitude",
          "wavelength and frequency",
          "phase and path"
        ],
        "a": "A",
        "e": "tan i_p = n."
      },
      {
        "q": "At polarizing angle, the reflected ray is:",
        "o": [
          "unpolarized",
          "completely polarized",
          "partially polarized",
          "not present"
        ],
        "a": "B",
        "e": "Reflected light completely polarized (⊥ plane of incidence)."
      },
      {
        "q": "At polarizing angle, the angle between reflected and refracted rays is:",
        "o": [
          "0°",
          "90°",
          "45°",
          "180°"
        ],
        "a": "B",
        "e": "Reflected ⊥ refracted."
      },
      {
        "q": "If polarizing angle is 60°, refractive index is:",
        "o": [
          "√3",
          "1/√3",
          "2",
          "1"
        ],
        "a": "A",
        "e": "n = tan60° = √3."
      },
      {
        "q": "If refractive index is √3, polarizing angle is:",
        "o": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "a": "C",
        "e": "tan i_p = √3 → i_p = 60°."
      },
      {
        "q": "Polarisation by scattering occurs in:",
        "o": [
          "sky light",
          "tube light",
          "laser",
          "LED"
        ],
        "a": "A",
        "e": "Scattered sky light is partially polarised."
      },
      {
        "q": "At 90° from the sun, scattered skylight is:",
        "o": [
          "unpolarized",
          "partially polarized",
          "completely polarized",
          "no polarization"
        ],
        "a": "B",
        "e": "Partially polarized."
      },
      {
        "q": "Polarisation of light can be produced by:",
        "o": [
          "reflection",
          "refraction",
          "double refraction",
          "all of these"
        ],
        "a": "D",
        "e": "All processes produce polarized light."
      },
      {
        "q": "A Nicol prism works on the principle of:",
        "o": [
          "double refraction",
          "diffraction",
          "interference",
          "reflection"
        ],
        "a": "A",
        "e": "Nicol prism uses double refraction in calcite."
      },
      {
        "q": "Double refraction produces:",
        "o": [
          "ordinary and extraordinary rays",
          "only ordinary ray",
          "only extraordinary ray",
          "no polarization"
        ],
        "a": "A",
        "e": "Two rays (o-ray and e-ray) → polarized."
      },
      {
        "q": "In double refraction, o-ray and e-ray are:",
        "o": [
          "parallel",
          "mutually perpendicular polarized",
          "in phase",
          "same amplitude"
        ],
        "a": "B",
        "e": "o-ray and e-ray are polarized ⊥ to each other."
      },
      {
        "q": "Huygens wave theory explains:",
        "o": [
          "polarization",
          "photoelectric effect",
          "Compton effect",
          "blackbody radiation"
        ],
        "a": "A",
        "e": "Huygens wave theory explains polarization."
      },
      {
        "q": "Huygens wave theory fails to explain:",
        "o": [
          "polarization",
          "interference",
          "photoelectric effect",
          "diffraction"
        ],
        "a": "C",
        "e": "Photoelectric effect needs particle (quantum) theory."
      },
      {
        "q": "Interference of light depends on:",
        "o": [
          "coherence",
          "intensity",
          "amplitude",
          "frequency only"
        ],
        "a": "A",
        "e": "Coherence is essential."
      },
      {
        "q": "Two sources are coherent if they emit:",
        "o": [
          "same frequency, same phase",
          "different frequencies",
          "same amplitude",
          "same intensity"
        ],
        "a": "A",
        "e": "Same frequency with constant phase difference."
      },
      {
        "q": "In YDSE, if white light is used, the fringes will be:",
        "o": [
          "white and dark only",
          "coloured with white centre",
          "all red",
          "all blue"
        ],
        "a": "B",
        "e": "Central white, other coloured."
      },
      {
        "q": "In YDSE, the central fringe is:",
        "o": [
          "dark",
          "bright white",
          "coloured",
          "absent"
        ],
        "a": "B",
        "e": "Central bright (zero path difference)."
      },
      {
        "q": "If the distance between slits in YDSE is halved, fringe width:",
        "o": [
          "halves",
          "doubles",
          "same",
          "becomes zero"
        ],
        "a": "B",
        "e": "β ∝ 1/d → halved d → doubled β."
      },
      {
        "q": "If wavelength of light in YDSE is doubled, fringe width:",
        "o": [
          "halves",
          "doubles",
          "same",
          "four times"
        ],
        "a": "B",
        "e": "β ∝ λ → doubled."
      },
      {
        "q": "In a diffraction pattern, central maximum is:",
        "o": [
          "narrowest",
          "widest and brightest",
          "same as other maxima",
          "dark"
        ],
        "a": "B",
        "e": "Central maximum is widest and brightest."
      },
      {
        "q": "Width of secondary maxima in diffraction is:",
        "o": [
          "same as central",
          "half of central",
          "twice central",
          "equal to zero"
        ],
        "a": "B",
        "e": "Secondary maxima width = half of central."
      },
      {
        "q": "Diffraction pattern is wider for:",
        "o": [
          "longer wavelength",
          "shorter wavelength",
          "higher intensity",
          "lower intensity"
        ],
        "a": "A",
        "e": "Wider pattern for longer λ."
      },
      {
        "q": "Diffraction becomes more pronounced when:",
        "o": [
          "obstacle size is comparable to wavelength",
          "obstacle size is much larger",
          "wavelength is very small",
          "obstacle size is much smaller"
        ],
        "a": "A",
        "e": "Diffraction significant when obstacle ~ λ."
      },
      {
        "q": "The size of central maximum in single slit diffraction depends on:",
        "o": [
          "λ, D, a",
          "λ only",
          "a only",
          "intensity"
        ],
        "a": "A",
        "e": "W = 2λD/a."
      },
      {
        "q": "Fresnel and Fraunhofer diffraction differ by:",
        "o": [
          "distance of source/screen",
          "wavelength used",
          "polarization",
          "intensity"
        ],
        "a": "A",
        "e": "Fresnel → near-field; Fraunhofer → far-field."
      },
      {
        "q": "Optical path length =",
        "o": [
          "μ × geometric path",
          "geometric path / μ",
          "μ / geometric path",
          "μ² × path"
        ],
        "a": "A",
        "e": "Optical path = μ × l."
      },
      {
        "q": "Optical path difference in YDSE is:",
        "o": [
          "d sinθ",
          "d cosθ",
          "d tanθ",
          "d/sinθ"
        ],
        "a": "A",
        "e": "Δ = d sinθ."
      },
      {
        "q": "In YDSE, angular fringe width =",
        "o": [
          "λ/d",
          "λD/d",
          "d/λ",
          "λd"
        ],
        "a": "A",
        "e": "θ = λ/d."
      },
      {
        "q": "Michelson interferometer is used to measure:",
        "o": [
          "wavelength of light",
          "mass of electron",
          "magnetic field",
          "charge"
        ],
        "a": "A",
        "e": "Measures λ of light accurately."
      },
      {
        "q": "Shifting of fringes in Michelson interferometer is caused by:",
        "o": [
          "change in path difference",
          "change in frequency",
          "change in amplitude",
          "change in wavelength"
        ],
        "a": "A",
        "e": "Motion of mirror changes path difference."
      },
      {
        "q": "Optical path of a glass slab of thickness t and RI n compared to air is:",
        "o": [
          "nt",
          "t/n",
          "nt²",
          "t"
        ],
        "a": "A",
        "e": "Optical path = nt."
      },
      {
        "q": "In interference, energy is:",
        "o": [
          "created",
          "destroyed",
          "redistributed",
          "zero"
        ],
        "a": "C",
        "e": "Energy redistributed (conserved)."
      },
      {
        "q": "In interference, total energy is:",
        "o": [
          "conserved",
          "increased",
          "decreased",
          "zero"
        ],
        "a": "A",
        "e": "Energy conserved — just redistributed."
      },
      {
        "q": "Antireflection coating on lenses is based on:",
        "o": [
          "destructive interference",
          "constructive interference",
          "diffraction",
          "polarisation"
        ],
        "a": "A",
        "e": "Destructive interference reduces reflection."
      },
      {
        "q": "Antireflection coating has thickness approximately:",
        "o": [
          "λ/2",
          "λ/4",
          "λ",
          "2λ"
        ],
        "a": "B",
        "e": "Thickness ≈ λ/4 in coating."
      },
      {
        "q": "Colours seen in oil films on water are due to:",
        "o": [
          "interference",
          "diffraction",
          "reflection",
          "polarisation"
        ],
        "a": "A",
        "e": "Interference in thin film."
      },
      {
        "q": "Interference is not observed with two independent sources because:",
        "o": [
          "they are not coherent",
          "they are too bright",
          "they use too much energy",
          "they are unpolarized"
        ],
        "a": "A",
        "e": "Independent sources → random phase → not coherent."
      },
      {
        "q": "A laser beam is coherent because:",
        "o": [
          "all atoms emit in phase",
          "it has high intensity",
          "it is monochromatic",
          "it is narrow"
        ],
        "a": "A",
        "e": "Stimulated emission → all photons in phase."
      },
      {
        "q": "Spatial coherence refers to:",
        "o": [
          "constant phase across the beam cross-section",
          "constant frequency",
          "constant amplitude",
          "constant wavelength"
        ],
        "a": "A",
        "e": "Spatial coherence = phase constant across wavefront."
      },
      {
        "q": "Temporal coherence refers to:",
        "o": [
          "constant phase over time",
          "constant amplitude",
          "constant frequency",
          "constant wavelength"
        ],
        "a": "A",
        "e": "Temporal coherence = phase constant over time."
      },
      {
        "q": "Coherence length is related to:",
        "o": [
          "spectral width",
          "intensity",
          "amplitude",
          "polarisation"
        ],
        "a": "A",
        "e": "Coherence length ∝ 1/Δλ."
      },
      {
        "q": "In Young's double slit, if one slit is closed:",
        "o": [
          "fringes disappear",
          "fringes become sharper",
          "fringes become wider",
          "central bright becomes dark"
        ],
        "a": "A",
        "e": "Interference → no fringes with single slit."
      },
      {
        "q": "Fresnel biprism is used to:",
        "o": [
          "obtain two coherent sources",
          "polarize light",
          "diffract light",
          "reflect light"
        ],
        "a": "A",
        "e": "Biprism produces two virtual coherent sources."
      },
      {
        "q": "Lloyd's mirror produces:",
        "o": [
          "interference of direct and reflected light",
          "diffraction",
          "polarisation",
          "refraction"
        ],
        "a": "A",
        "e": "Direct + reflected light interfere."
      },
      {
        "q": "In Lloyd's mirror, the central fringe is:",
        "o": [
          "bright",
          "dark",
          "white",
          "coloured"
        ],
        "a": "B",
        "e": "Dark due to phase shift π on reflection."
      },
      {
        "q": "In Young's double slit experiment, the fringe width β is measured when the source slit S is replaced by a wider slit. The fringes:",
        "o": [
          "disappear due to loss of coherence",
          "become brighter and sharper",
          "become wider",
          "shift sideways"
        ],
        "a": "A",
        "e": "Wider slit → loss of spatial coherence → fringes disappear."
      },
      {
        "q": "In Young's double-slit experiment, the central bright fringe is obtained because the path difference is:",
        "o": [
          "zero",
          "λ/2",
          "λ",
          "2λ"
        ],
        "a": "A",
        "e": "Central fringe → zero path difference → constructive."
      },
      {
        "q": "In a diffraction experiment with a single slit, the first minimum occurs at angle θ where:",
        "o": [
          "a sinθ = λ",
          "a sinθ = λ/2",
          "a sinθ = 2λ",
          "a cosθ = λ"
        ],
        "a": "A",
        "e": "First minimum: a sinθ = λ."
      }
    ]
  },
  "ch11": {
    "title": "Ch 11 – Dual Nature of Radiation & Matter",
    "questions": [
      {
        "q": "Photoelectric effect was discovered by:",
        "o": [
          "Hertz",
          "Einstein",
          "Millikan",
          "Planck"
        ],
        "a": "A",
        "e": "Hertz discovered photoelectric effect (1887)."
      },
      {
        "q": "Photoelectric effect was explained by:",
        "o": [
          "Hertz",
          "Einstein",
          "Millikan",
          "Newton"
        ],
        "a": "B",
        "e": "Einstein's photoelectric equation explained it."
      },
      {
        "q": "Einstein's photoelectric equation is:",
        "o": [
          "K_max = hν − φ₀",
          "K_max = hν + φ₀",
          "K_max = hν",
          "K_max = φ₀ − hν"
        ],
        "a": "A",
        "e": "K_max = hν − φ₀."
      },
      {
        "q": "Photoelectric emission occurs only if incident frequency is:",
        "o": [
          "less than threshold",
          "greater than threshold",
          "equal to threshold",
          "any frequency"
        ],
        "a": "B",
        "e": "ν > ν₀ (threshold frequency)."
      },
      {
        "q": "Threshold frequency depends on:",
        "o": [
          "intensity of light",
          "nature of metal",
          "wavelength of light",
          "angle of incidence"
        ],
        "a": "B",
        "e": "Depends on metal's work function."
      },
      {
        "q": "Work function is the minimum energy to:",
        "o": [
          "remove an electron from metal surface",
          "accelerate an electron",
          "ionise hydrogen",
          "heat a metal"
        ],
        "a": "A",
        "e": "Minimum energy to just eject electron."
      },
      {
        "q": "Stopping potential is related to maximum kinetic energy by:",
        "o": [
          "eV₀ = K_max",
          "eV₀ = 2K_max",
          "V₀ = K_max",
          "eV₀ = K_max/2"
        ],
        "a": "A",
        "e": "eV₀ = K_max."
      },
      {
        "q": "Stopping potential depends on:",
        "o": [
          "intensity",
          "frequency",
          "distance of source",
          "area of cathode"
        ],
        "a": "B",
        "e": "V₀ ∝ frequency of incident light."
      },
      {
        "q": "Stopping potential is independent of:",
        "o": [
          "frequency",
          "intensity",
          "wavelength",
          "metal's work function"
        ],
        "a": "B",
        "e": "Independent of intensity."
      },
      {
        "q": "Saturation photocurrent is proportional to:",
        "o": [
          "frequency",
          "intensity of incident light",
          "wavelength",
          "stopping potential"
        ],
        "a": "B",
        "e": "I_sat ∝ intensity (for ν > ν₀)."
      },
      {
        "q": "Photoelectric current increases with:",
        "o": [
          "increased intensity of light",
          "increased frequency",
          "increased wavelength",
          "increased stopping potential"
        ],
        "a": "A",
        "e": "More intensity → more photons → more electrons."
      },
      {
        "q": "Slope of K_max vs frequency graph is:",
        "o": [
          "h",
          "φ₀",
          "e",
          "h/e"
        ],
        "a": "A",
        "e": "Slope = h (Planck's constant)."
      },
      {
        "q": "Intercept on frequency axis of K_max vs ν graph is:",
        "o": [
          "h",
          "φ₀",
          "ν₀ (threshold frequency)",
          "e"
        ],
        "a": "C",
        "e": "ν-intercept = threshold frequency."
      },
      {
        "q": "Intercept on K_max axis of K_max vs ν graph is:",
        "o": [
          "h",
          "−φ₀",
          "φ₀",
          "0"
        ],
        "a": "B",
        "e": "Extrapolated intercept = −φ₀."
      },
      {
        "q": "The slope of V₀ vs ν graph is:",
        "o": [
          "h/e",
          "e/h",
          "h",
          "φ₀"
        ],
        "a": "A",
        "e": "Slope = h/e."
      },
      {
        "q": "Work function in eV when φ₀ = 3.2 × 10⁻¹⁹ J is:",
        "o": [
          "1 eV",
          "2 eV",
          "3 eV",
          "4 eV"
        ],
        "a": "B",
        "e": "φ₀/e = 3.2×10⁻¹⁹/1.6×10⁻¹⁹ = 2 eV."
      },
      {
        "q": "1 eV equals:",
        "o": [
          "1.6 × 10⁻¹⁹ J",
          "1.6 × 10⁻¹⁶ J",
          "1.6 × 10⁻²¹ J",
          "1.6 × 10⁻²⁵ J"
        ],
        "a": "A",
        "e": "1 eV = 1.6 × 10⁻¹⁹ J."
      },
      {
        "q": "Threshold wavelength is:",
        "o": [
          "λ₀ = hc/φ₀",
          "λ₀ = hc × φ₀",
          "λ₀ = φ₀/hc",
          "λ₀ = h/φ₀"
        ],
        "a": "A",
        "e": "λ₀ = hc/φ₀."
      },
      {
        "q": "Photon is a:",
        "o": [
          "quantum of energy",
          "quantum of mass",
          "quantum of charge",
          "quantum of momentum only"
        ],
        "a": "A",
        "e": "Photon = quantum of EM radiation."
      },
      {
        "q": "Energy of photon of frequency ν is:",
        "o": [
          "hν",
          "h/ν",
          "hν²",
          "h²ν"
        ],
        "a": "A",
        "e": "E = hν."
      },
      {
        "q": "Energy of photon of wavelength λ is:",
        "o": [
          "hc/λ",
          "hλ/c",
          "h/cλ",
          "hcλ"
        ],
        "a": "A",
        "e": "E = hc/λ."
      },
      {
        "q": "Momentum of photon of wavelength λ is:",
        "o": [
          "h/λ",
          "hλ",
          "hc/λ",
          "λ/h"
        ],
        "a": "A",
        "e": "p = h/λ."
      },
      {
        "q": "Rest mass of photon is:",
        "o": [
          "zero",
          "hν/c²",
          "hν/c",
          "h/λ"
        ],
        "a": "A",
        "e": "Rest mass of photon = 0."
      },
      {
        "q": "Effective (kinetic) mass of photon of frequency ν is:",
        "o": [
          "hν/c²",
          "hν/c",
          "hν",
          "c²/hν"
        ],
        "a": "A",
        "e": "m = E/c² = hν/c²."
      },
      {
        "q": "Angular momentum of photon is:",
        "o": [
          "h/2π",
          "h",
          "2πh",
          "h/π"
        ],
        "a": "A",
        "e": "Photon spin angular momentum = h/2π."
      },
      {
        "q": "Photon is:",
        "o": [
          "positively charged",
          "negatively charged",
          "neutral",
          "depends on frequency"
        ],
        "a": "C",
        "e": "Photon is uncharged."
      },
      {
        "q": "Speed of all photons in vacuum is:",
        "o": [
          "3 × 10⁸ m/s",
          "varies with energy",
          "varies with frequency",
          "zero"
        ],
        "a": "A",
        "e": "All photons travel at c in vacuum."
      },
      {
        "q": "Number of photons emitted per second from 100 W source of 500 nm light is about:",
        "o": [
          "2.5 × 10²⁰",
          "2.5 × 10¹⁸",
          "2.5 × 10²²",
          "2.5 × 10¹⁶"
        ],
        "a": "A",
        "e": "n = Pλ/hc = 100×500×10⁻⁹/(6.63×10⁻³⁴×3×10⁸) ≈ 2.5×10²⁰."
      },
      {
        "q": "A 100 W bulb emits light of 600 nm. Number of photons emitted per second:",
        "o": [
          "~3 × 10²⁰",
          "~3 × 10²⁰×10⁶",
          "~3 × 10¹⁹",
          "~3 × 10²¹"
        ],
        "a": "A",
        "e": "n = Pλ/hc ≈ 3 × 10²⁰."
      },
      {
        "q": "Intensity of light depends on:",
        "o": [
          "number of photons per second",
          "frequency only",
          "amplitude only",
          "wavelength only"
        ],
        "a": "A",
        "e": "Intensity ∝ photon flux."
      },
      {
        "q": "Photoelectric emission is instantaneous because:",
        "o": [
          "photon transfers energy in single event",
          "electrons are fast",
          "metal heats up quickly",
          "cathode is warm"
        ],
        "a": "A",
        "e": "One photon transfers energy to one electron instantly."
      },
      {
        "q": "In photoelectric effect, one photon ejects:",
        "o": [
          "one electron",
          "two electrons",
          "zero electrons",
          "all electrons"
        ],
        "a": "A",
        "e": "1 photon : 1 electron."
      },
      {
        "q": "If frequency of incident light is doubled but intensity is halved, K_max:",
        "o": [
          "same",
          "decreases",
          "increases",
          "depends on metal"
        ],
        "a": "C",
        "e": "K_max = hν − φ₀; ν doubled → K_max increases (intensity doesn't affect K_max)."
      },
      {
        "q": "If intensity doubled but frequency unchanged, K_max:",
        "o": [
          "doubles",
          "halves",
          "unchanged",
          "zero"
        ],
        "a": "C",
        "e": "K_max independent of intensity."
      },
      {
        "q": "If intensity doubled but frequency unchanged, photocurrent:",
        "o": [
          "doubles",
          "halves",
          "unchanged",
          "zero"
        ],
        "a": "A",
        "e": "Photocurrent ∝ intensity."
      },
      {
        "q": "The unit of Planck's constant is:",
        "o": [
          "J·s",
          "J/s",
          "J·m",
          "N·s/m"
        ],
        "a": "A",
        "e": "h → J·s."
      },
      {
        "q": "Value of Planck's constant is:",
        "o": [
          "6.626 × 10⁻³⁴ J·s",
          "6.626 × 10⁻²⁸ J·s",
          "6.626 × 10⁻⁴⁰ J·s",
          "6.626 × 10⁻¹⁹ J·s"
        ],
        "a": "A",
        "e": "h = 6.626 × 10⁻³⁴ J·s."
      },
      {
        "q": "de Broglie wavelength of a particle is given by:",
        "o": [
          "λ = h/mv",
          "λ = mv/h",
          "λ = hmv",
          "λ = h/v"
        ],
        "a": "A",
        "e": "λ = h/(mv)."
      },
      {
        "q": "de Broglie relation is:",
        "o": [
          "λ = h/p",
          "λ = hp",
          "λ = p/h",
          "λ = h²/p"
        ],
        "a": "A",
        "e": "λ = h/p."
      },
      {
        "q": "de Broglie wavelength of an electron accelerated through potential V is:",
        "o": [
          "λ = h/√(2meV)",
          "λ = √(2meV)/h",
          "λ = h/meV",
          "λ = √(h/meV)"
        ],
        "a": "A",
        "e": "λ = h/√(2meV)."
      },
      {
        "q": "de Broglie wavelength of a particle of kinetic energy K is:",
        "o": [
          "λ = h/√(2mK)",
          "λ = h/√(mK)",
          "λ = √(2mK)/h",
          "λ = √(h/2mK)"
        ],
        "a": "A",
        "e": "λ = h/√(2mK)."
      },
      {
        "q": "de Broglie wavelength of a particle in terms of temperature T (thermal):",
        "o": [
          "λ = h/√(3mkT)",
          "λ = h/√(mkT)",
          "λ = √(3mkT)/h",
          "λ = h/3mkT"
        ],
        "a": "A",
        "e": "λ = h/√(3mkT)."
      },
      {
        "q": "de Broglie wavelength of a macroscopic object is:",
        "o": [
          "observable",
          "negligible",
          "infinite",
          "zero"
        ],
        "a": "B",
        "e": "For large mass, λ ≈ 10⁻³⁴ m → undetectable."
      },
      {
        "q": "For same kinetic energy, de Broglie wavelength of proton compared to electron is:",
        "o": [
          "larger",
          "smaller",
          "same",
          "zero"
        ],
        "a": "B",
        "e": "λ ∝ 1/√m → proton (heavier) has smaller λ."
      },
      {
        "q": "For same momentum, de Broglie wavelength of proton compared to electron is:",
        "o": [
          "larger",
          "smaller",
          "same",
          "zero"
        ],
        "a": "C",
        "e": "λ = h/p → same p → same λ."
      },
      {
        "q": "Ratio of de Broglie wavelengths of α-particle and proton with same K.E.:",
        "o": [
          "1:1",
          "1:2",
          "2:1",
          "1:4"
        ],
        "a": "B",
        "e": "λ ∝ 1/√m → α/proton = 1/2."
      },
      {
        "q": "Ratio of de Broglie wavelengths of electron and proton with same K.E.:",
        "o": [
          "√(m_p/m_e)",
          "√(m_e/m_p)",
          "m_p/m_e",
          "1"
        ],
        "a": "A",
        "e": "λ ∝ 1/√m → λ_e/λ_p = √(m_p/m_e) ≈ 42.8."
      },
      {
        "q": "Ratio of de Broglie wavelengths of proton and electron with same accelerating potential:",
        "o": [
          "√(m_p/m_e)",
          "√(m_e/m_p)",
          "1",
          "42.8"
        ],
        "a": "B",
        "e": "λ ∝ 1/√m → proton/electron = √(m_e/m_p) ≈ 1/42.8."
      },
      {
        "q": "de Broglie wavelength of an electron at 100 V accelerating potential is about:",
        "o": [
          "1.23 Å",
          "1.23 nm",
          "1.23 pm",
          "1.23 µm"
        ],
        "a": "A",
        "e": "λ = 12.27/√V Å = 12.27/10 ≈ 1.23 Å."
      },
      {
        "q": "The relation λ = 12.27/√V Å is for:",
        "o": [
          "protons",
          "electrons",
          "neutrons",
          "α-particles"
        ],
        "a": "B",
        "e": "For electrons λ = 12.27/√V Å."
      },
      {
        "q": "de Broglie hypothesis was experimentally verified by:",
        "o": [
          "Davisson-Germer experiment",
          "Millikan oil drop",
          "Rutherford scattering",
          "Thomson experiment"
        ],
        "a": "A",
        "e": "Davisson-Germer verified de Broglie waves (electron diffraction)."
      },
      {
        "q": "G.P. Thomson's experiment also confirmed:",
        "o": [
          "wave nature of electrons",
          "particle nature of electrons",
          "charge of electron",
          "mass of electron"
        ],
        "a": "A",
        "e": "Electron diffraction → wave nature."
      },
      {
        "q": "For electron diffraction, wavelength is comparable to:",
        "o": [
          "atomic spacing in crystals",
          "size of nucleus",
          "size of electron",
          "size of atom"
        ],
        "a": "A",
        "e": "Electron λ ≈ lattice spacing → diffraction."
      },
      {
        "q": "Heisenberg uncertainty principle states:",
        "o": [
          "Δx·Δp ≥ ħ/2",
          "Δx·Δp ≥ h",
          "Δx·Δp ≥ 0",
          "Δx·ΔE ≥ h"
        ],
        "a": "A",
        "e": "Δx·Δp ≥ ħ/2 (ħ = h/2π)."
      },
      {
        "q": "Heisenberg uncertainty principle is a consequence of:",
        "o": [
          "wave nature of matter",
          "particle nature of matter",
          "charge quantization",
          "wave-particle duality only for light"
        ],
        "a": "A",
        "e": "Due to wave nature of particles."
      },
      {
        "q": "Uncertainty principle formula is:",
        "o": [
          "Δx·Δp ≥ h/4π",
          "Δx·Δp ≥ h",
          "Δx·Δp = h",
          "Δx·Δp ≤ h/4π"
        ],
        "a": "A",
        "e": "Δx·Δp ≥ h/4π."
      },
      {
        "q": "Uncertainty in position of a particle with uncertain momentum Δp is:",
        "o": [
          "Δx ≥ h/(4πΔp)",
          "Δx ≤ h/(4πΔp)",
          "Δx = h/(4πΔp)",
          "Δx = 4πΔp/h"
        ],
        "a": "A",
        "e": "Δx ≥ h/(4πΔp)."
      },
      {
        "q": "Uncertainty principle is significant for:",
        "o": [
          "macroscopic objects",
          "microscopic particles",
          "both equally",
          "none"
        ],
        "a": "B",
        "e": "Significant only for microscopic particles."
      },
      {
        "q": "Photoelectric effect can be explained by:",
        "o": [
          "wave theory of light",
          "quantum (particle) theory",
          "both wave and particle",
          "neither"
        ],
        "a": "B",
        "e": "Needs photon concept."
      },
      {
        "q": "Work function of a metal is 2 eV. Threshold frequency is about:",
        "o": [
          "4.8 × 10¹⁴ Hz",
          "5 × 10¹⁴ Hz",
          "2 × 10¹⁴ Hz",
          "1.6 × 10¹⁴ Hz"
        ],
        "a": "A",
        "e": "ν₀ = φ₀/h = 2×1.6×10⁻¹⁹/6.63×10⁻³⁴ ≈ 4.8×10¹⁴ Hz."
      },
      {
        "q": "Work function of platinum is about:",
        "o": [
          "6.3 eV",
          "2.75 eV",
          "2.3 eV",
          "4.7 eV"
        ],
        "a": "A",
        "e": "Platinum φ₀ ≈ 6.3 eV."
      },
      {
        "q": "Work function of cesium is about:",
        "o": [
          "2.14 eV",
          "5 eV",
          "6.3 eV",
          "0.5 eV"
        ],
        "a": "A",
        "e": "Cesium: φ₀ ≈ 2.14 eV (lowest → used in photocells)."
      },
      {
        "q": "Alkali metals are used in photocells because:",
        "o": [
          "low work function",
          "high work function",
          "good conductivity",
          "high melting point"
        ],
        "a": "A",
        "e": "Low φ₀ → photoelectric effect with visible light."
      },
      {
        "q": "Incident light of 400 nm on metal φ₀ = 2 eV. K_max ≈",
        "o": [
          "1.1 eV",
          "0.5 eV",
          "2 eV",
          "0 eV"
        ],
        "a": "A",
        "e": "E = hc/λ = 3.1 eV; K_max = 3.1−2 = 1.1 eV."
      },
      {
        "q": "A metal has threshold wavelength 6000 Å. Its work function is about:",
        "o": [
          "2.07 eV",
          "3 eV",
          "1.5 eV",
          "4.5 eV"
        ],
        "a": "A",
        "e": "φ₀ = hc/λ₀ = 1240/600 nm ≈ 2.07 eV."
      },
      {
        "q": "If wavelength of light is doubled, energy of each photon:",
        "o": [
          "doubled",
          "halved",
          "quadrupled",
          "unchanged"
        ],
        "a": "B",
        "e": "E = hc/λ → halved."
      },
      {
        "q": "If frequency of light is doubled, momentum of photon:",
        "o": [
          "doubled",
          "halved",
          "quadrupled",
          "unchanged"
        ],
        "a": "A",
        "e": "p = hν/c → doubled."
      },
      {
        "q": "Photoelectric current is measured by:",
        "o": [
          "ammeter",
          "galvanometer",
          "voltmeter",
          "ohmmeter"
        ],
        "a": "B",
        "e": "Galvanometer measures small current (μA)."
      },
      {
        "q": "In a photocell, cathode is made of:",
        "o": [
          "alkali metal",
          "copper",
          "iron",
          "gold"
        ],
        "a": "A",
        "e": "Alkali metal (low φ₀) for easy emission."
      },
      {
        "q": "In a photocell, anode is:",
        "o": [
          "collector of electrons",
          "emitter of electrons",
          "made of alkali metal",
          "made of platinum"
        ],
        "a": "A",
        "e": "Anode collects photoelectrons."
      },
      {
        "q": "Photocells are used in:",
        "o": [
          "burglar alarms and light meters",
          "radio broadcasting",
          "cooking",
          "refrigeration"
        ],
        "a": "A",
        "e": "Photocells in alarms, light meters, automatic doors."
      },
      {
        "q": "A photon's energy in terms of wavelength in Å: E (eV) ≈",
        "o": [
          "12400/λ(Å)",
          "1240/λ(Å)",
          "12.4/λ(Å)",
          "0.124/λ(Å)"
        ],
        "a": "A",
        "e": "E(eV) = 12400/λ(Å)."
      },
      {
        "q": "Photon of 12400 Å has energy:",
        "o": [
          "1 eV",
          "10 eV",
          "0.1 eV",
          "100 eV"
        ],
        "a": "A",
        "e": "E = 12400/12400 = 1 eV."
      },
      {
        "q": "Number of photons emitted in 1 s by 1 mW source of 12400 Å:",
        "o": [
          "~10¹⁵",
          "~10¹⁷",
          "~10¹⁹",
          "~10²¹"
        ],
        "a": "A",
        "e": "E/photon = 1 eV = 1.6×10⁻¹⁹ J; n = 10⁻³/1.6×10⁻¹⁹ ≈ 6×10¹⁵."
      },
      {
        "q": "Compton effect proves:",
        "o": [
          "particle nature of light",
          "wave nature of light",
          "wave nature of electrons",
          "particle nature of electrons"
        ],
        "a": "A",
        "e": "Compton scattering → particle nature of photons."
      },
      {
        "q": "In Compton scattering, X-ray photon collides with:",
        "o": [
          "electron",
          "proton",
          "neutron",
          "nucleus"
        ],
        "a": "A",
        "e": "Photon collides with free electron."
      },
      {
        "q": "Compton wavelength is:",
        "o": [
          "h/(m_e c)",
          "h/(2m_e c)",
          "hc/m_e",
          "h m_e c"
        ],
        "a": "A",
        "e": "λ_C = h/(m_e c) ≈ 2.43 pm."
      },
      {
        "q": "Photoelectric effect is a proof of:",
        "o": [
          "particle nature of light",
          "wave nature of light",
          "both",
          "neither"
        ],
        "a": "A",
        "e": "Instantaneous emission → particle nature."
      },
      {
        "q": "Interference is a proof of:",
        "o": [
          "particle nature",
          "wave nature",
          "both equally",
          "neither"
        ],
        "a": "B",
        "e": "Interference → wave nature."
      },
      {
        "q": "de Broglie wavelength of a ball of mass 100 g moving at 10 m/s is:",
        "o": [
          "~6.6 × 10⁻³⁴ m",
          "~6.6 × 10⁻³¹ m",
          "~6.6 × 10⁻³⁵ m",
          "~6.6 × 10⁻¹⁹ m"
        ],
        "a": "A",
        "e": "λ = h/mv = 6.63×10⁻³⁴/(0.1×10) ≈ 6.6×10⁻³⁴ m."
      },
      {
        "q": "de Broglie wavelength of an electron with velocity 2.2 × 10⁶ m/s is about:",
        "o": [
          "3.3 Å",
          "3.3 nm",
          "33 Å",
          "0.33 Å"
        ],
        "a": "A",
        "e": "λ = h/(mv) = 6.63×10⁻³⁴/(9.1×10⁻³¹ × 2.2×10⁶) ≈ 3.3×10⁻¹⁰ m = 3.3 Å."
      },
      {
        "q": "The wave nature of matter is significant for:",
        "o": [
          "small mass particles",
          "large mass objects",
          "both",
          "none"
        ],
        "a": "A",
        "e": "λ = h/(mv) — significant only for tiny particles."
      },
      {
        "q": "Heisenberg uncertainty principle involves:",
        "o": [
          "position and momentum",
          "energy and charge",
          "mass and charge",
          "velocity and charge"
        ],
        "a": "A",
        "e": "Δx·Δp ≥ ħ/2."
      },
      {
        "q": "If position is measured precisely (Δx → 0), then momentum uncertainty Δp:",
        "o": [
          "becomes zero",
          "becomes infinite",
          "becomes constant",
          "remains same"
        ],
        "a": "B",
        "e": "Δp ≥ ħ/(2Δx) → ∞."
      },
      {
        "q": "The product of uncertainties in position and momentum is:",
        "o": [
          "≥ ħ/2",
          "= 0",
          "≤ ħ/2",
          "< ħ/2"
        ],
        "a": "A",
        "e": "≥ ħ/2 (ħ = h/2π)."
      },
      {
        "q": "Electron microscope uses electron waves because:",
        "o": [
          "electron λ is much smaller than light λ",
          "electrons are faster",
          "electrons are cheaper",
          "light is not available"
        ],
        "a": "A",
        "e": "Smaller wavelength → higher resolution."
      },
      {
        "q": "Resolving power of electron microscope is high because:",
        "o": [
          "high accelerating voltage gives short λ",
          "electron is charged",
          "electron is heavier",
          "light is coloured"
        ],
        "a": "A",
        "e": "Higher V → shorter λ → better resolution."
      },
      {
        "q": "For same accelerating potential, de Broglie wavelength of electron is:",
        "o": [
          "larger than proton",
          "smaller than proton",
          "same as proton",
          "zero"
        ],
        "a": "A",
        "e": "λ ∝ 1/√m → lighter → larger λ."
      },
      {
        "q": "de Broglie wave is associated with:",
        "o": [
          "only electrons",
          "only light",
          "all moving material particles",
          "only protons"
        ],
        "a": "C",
        "e": "All moving matter has de Broglie wavelength."
      },
      {
        "q": "Which of the following has the longest de Broglie wavelength?",
        "o": [
          "Electron",
          "Proton",
          "Neutron",
          "α-particle"
        ],
        "a": "A",
        "e": "λ ∝ 1/√m → electron lightest → longest λ."
      },
      {
        "q": "Which of the following has the shortest de Broglie wavelength?",
        "o": [
          "Electron",
          "Proton",
          "Neutron",
          "α-particle"
        ],
        "a": "D",
        "e": "α-particle is heaviest → shortest λ."
      },
      {
        "q": "de Broglie wavelength of a particle at rest is:",
        "o": [
          "0",
          "infinite",
          "h/m",
          "h/2"
        ],
        "a": "B",
        "e": "p = 0 → λ = ∞."
      },
      {
        "q": "Thermal neutron wavelength at room temperature is of order:",
        "o": [
          "~1 Å",
          "~1 nm",
          "~1 pm",
          "~1 fm"
        ],
        "a": "A",
        "e": "Thermal neutrons λ ≈ 1 Å."
      },
      {
        "q": "Photoelectric effect is a one-to-one interaction because:",
        "o": [
          "one photon knocks out one electron",
          "one electron absorbs multiple photons",
          "multiple photons knock one electron",
          "electron emits photon"
        ],
        "a": "A",
        "e": "Single photon transfers energy to single electron."
      },
      {
        "q": "The classical wave theory fails to explain:",
        "o": [
          "photoelectric effect instantaneous emission",
          "interference",
          "diffraction",
          "polarisation"
        ],
        "a": "A",
        "e": "Classical wave theory predicts a delay — not observed."
      },
      {
        "q": "Millikan's experiment confirmed:",
        "o": [
          "Einstein's photoelectric equation",
          "Thomson's model",
          "Rutherford's model",
          "Bohr's model"
        ],
        "a": "A",
        "e": "Millikan verified Einstein's equation and measured h."
      },
      {
        "q": "If K_max = 0, incident frequency equals:",
        "o": [
          "threshold frequency",
          "zero",
          "2ν₀",
          "infinite"
        ],
        "a": "A",
        "e": "At ν = ν₀, K_max = 0."
      },
      {
        "q": "Threshold frequency of a metal and its work function are related by:",
        "o": [
          "φ₀ = hν₀",
          "φ₀ = h/ν₀",
          "φ₀ = ν₀/h",
          "φ₀ = hν₀²"
        ],
        "a": "A",
        "e": "φ₀ = hν₀."
      },
      {
        "q": "The stopping potential depends only on:",
        "o": [
          "frequency and work function",
          "intensity",
          "wavelength of light only",
          "area of cathode"
        ],
        "a": "A",
        "e": "eV₀ = hν − φ₀."
      },
      {
        "q": "A photon of 10 eV collides with hydrogen atom in ground state. It:",
        "o": [
          "is absorbed",
          "is not absorbed (no matching transition)",
          "is scattered elastically",
          "ionises the atom"
        ],
        "a": "B",
        "e": "Ground state needs 10.2 eV for n=1→2; 10 eV doesn't match → not absorbed."
      }
    ]
  },
  "ch12": {
    "title": "Ch 12 – Atoms",
    "questions": [
      {
        "q": "Rutherford's α-particle scattering experiment led to the discovery of:",
        "o": [
          "nucleus",
          "electron",
          "proton",
          "neutron"
        ],
        "a": "A",
        "e": "Rutherford discovered the nucleus."
      },
      {
        "q": "In Rutherford's model, most of the atom's mass is concentrated in:",
        "o": [
          "electrons",
          "nucleus",
          "orbitals",
          "empty space"
        ],
        "a": "B",
        "e": "Nucleus has almost entire mass."
      },
      {
        "q": "Size of nucleus compared to atom is:",
        "o": [
          "same",
          "much smaller",
          "much larger",
          "slightly smaller"
        ],
        "a": "B",
        "e": "Nucleus (~10⁻¹⁵ m) much smaller than atom (~10⁻¹⁰ m)."
      },
      {
        "q": "Radius of atom is of order:",
        "o": [
          "10⁻¹⁰ m",
          "10⁻¹⁵ m",
          "10⁻⁶ m",
          "10⁻² m"
        ],
        "a": "A",
        "e": "~10⁻¹⁰ m (1 Å)."
      },
      {
        "q": "Radius of nucleus is of order:",
        "o": [
          "10⁻¹⁰ m",
          "10⁻¹⁵ m",
          "10⁻⁶ m",
          "10⁻² m"
        ],
        "a": "B",
        "e": "~10⁻¹⁵ m (1 fm)."
      },
      {
        "q": "Rutherford's model failed to explain:",
        "o": [
          "stability of atom",
          "positive charge in nucleus",
          "α-scattering",
          "existence of electron"
        ],
        "a": "A",
        "e": "Classical theory predicts electron spiralling into nucleus."
      },
      {
        "q": "Rutherford's model could not explain:",
        "o": [
          "line spectrum of hydrogen",
          "α-particle deflection",
          "existence of nucleus",
          "mass of atom"
        ],
        "a": "A",
        "e": "Line spectrum needs Bohr's quantised orbits."
      },
      {
        "q": "In α-scattering, most α-particles pass undeviated because:",
        "o": [
          "nucleus is small",
          "nucleus is large",
          "electrons repel them",
          "atom is solid"
        ],
        "a": "A",
        "e": "Most space is empty → less deflection."
      },
      {
        "q": "Impact parameter is the:",
        "o": [
          "distance from nucleus at which α-particle would be aimed",
          "total path length",
          "mass of particle",
          "angle of scattering"
        ],
        "a": "A",
        "e": "Perpendicular distance of initial velocity line from nucleus."
      },
      {
        "q": "α-particles are:",
        "o": [
          "helium nuclei",
          "hydrogen nuclei",
          "electrons",
          "photons"
        ],
        "a": "A",
        "e": "α = ⁴He nucleus."
      },
      {
        "q": "Bohr model was proposed for:",
        "o": [
          "hydrogen atom only",
          "all atoms",
          "multi-electron atoms",
          "nuclei"
        ],
        "a": "A",
        "e": "Bohr model works for hydrogen and hydrogen-like ions."
      },
      {
        "q": "Bohr's first postulate states electrons revolve in:",
        "o": [
          "stable circular orbits without radiating energy",
          "spiraling orbits",
          "elliptical orbits",
          "random paths"
        ],
        "a": "A",
        "e": "Electrons revolve in non-radiating orbits."
      },
      {
        "q": "Bohr's second postulate: angular momentum is quantized as:",
        "o": [
          "L = nh/2π",
          "L = nh",
          "L = h/2πn",
          "L = n²h/2π"
        ],
        "a": "A",
        "e": "L = mvr = nh/2π."
      },
      {
        "q": "Bohr's third postulate: radiation emitted when electron:",
        "o": [
          "jumps from higher to lower orbit",
          "moves in same orbit",
          "spirals inward",
          "leaves atom"
        ],
        "a": "A",
        "e": "Emission when electron jumps from n₂ → n₁."
      },
      {
        "q": "Energy of radiation in Bohr model is:",
        "o": [
          "hν = E₂ − E₁",
          "hν = E₁ + E₂",
          "hν = E₁ × E₂",
          "hν = 0"
        ],
        "a": "A",
        "e": "hν = E₂ − E₁."
      },
      {
        "q": "For hydrogen atom, energy in nth orbit is:",
        "o": [
          "E_n = −13.6/n² eV",
          "E_n = −13.6 n² eV",
          "E_n = 13.6/n eV",
          "E_n = −13.6/n eV"
        ],
        "a": "A",
        "e": "E_n = −13.6/n² eV."
      },
      {
        "q": "Energy in ground state of hydrogen (n=1) is:",
        "o": [
          "−13.6 eV",
          "0 eV",
          "+13.6 eV",
          "−3.4 eV"
        ],
        "a": "A",
        "e": "E₁ = −13.6 eV."
      },
      {
        "q": "Energy in n=3 orbit of hydrogen:",
        "o": [
          "−1.51 eV",
          "−3.4 eV",
          "−0.85 eV",
          "−13.6 eV"
        ],
        "a": "A",
        "e": "−13.6/9 ≈ −1.51 eV."
      },
      {
        "q": "Energy in n=4 orbit of hydrogen:",
        "o": [
          "−0.85 eV",
          "−1.51 eV",
          "−3.4 eV",
          "−13.6 eV"
        ],
        "a": "A",
        "e": "−13.6/16 = −0.85 eV."
      },
      {
        "q": "Ionization energy of hydrogen atom is:",
        "o": [
          "13.6 eV",
          "3.4 eV",
          "1.51 eV",
          "10.2 eV"
        ],
        "a": "A",
        "e": "Energy to remove electron from n=1 → 13.6 eV."
      },
      {
        "q": "Ionization potential of hydrogen is:",
        "o": [
          "13.6 V",
          "3.4 V",
          "1 V",
          "10.2 V"
        ],
        "a": "A",
        "e": "13.6 V."
      },
      {
        "q": "Excitation energy from n=1 to n=2 in H:",
        "o": [
          "10.2 eV",
          "13.6 eV",
          "3.4 eV",
          "0.85 eV"
        ],
        "a": "A",
        "e": "E₂ − E₁ = −3.4 − (−13.6) = 10.2 eV."
      },
      {
        "q": "Excitation energy from n=1 to n=3:",
        "o": [
          "12.09 eV",
          "10.2 eV",
          "13.6 eV",
          "0.85 eV"
        ],
        "a": "A",
        "e": "13.6 − 1.51 = 12.09 eV."
      },
      {
        "q": "Radius of nth Bohr orbit for hydrogen is:",
        "o": [
          "r_n = 0.53 n² Å",
          "r_n = 0.53 n Å",
          "r_n = 0.53/n Å",
          "r_n = 0.53/n² Å"
        ],
        "a": "A",
        "e": "r_n = 0.529 n² Å."
      },
      {
        "q": "Radius of first Bohr orbit of hydrogen is:",
        "o": [
          "0.53 Å",
          "1.06 Å",
          "0.26 Å",
          "2.12 Å"
        ],
        "a": "A",
        "e": "r₁ = 0.53 Å."
      },
      {
        "q": "Radius of n=3 orbit of hydrogen:",
        "o": [
          "4.77 Å",
          "1.59 Å",
          "0.53 Å",
          "2.12 Å"
        ],
        "a": "A",
        "e": "0.53 × 9 ≈ 4.77 Å."
      },
      {
        "q": "Velocity of electron in nth orbit of hydrogen:",
        "o": [
          "v_n = (2.2 × 10⁶)/n m/s",
          "v_n = 2.2 × 10⁶ × n m/s",
          "v_n = 2.2 × 10⁶/n² m/s",
          "v_n = c/n"
        ],
        "a": "A",
        "e": "v_n ∝ 1/n → v₁ = 2.2 × 10⁶ m/s."
      },
      {
        "q": "Velocity of electron in first Bohr orbit is about:",
        "o": [
          "2.2 × 10⁶ m/s",
          "c/137",
          "Both A and B",
          "3 × 10⁸ m/s"
        ],
        "a": "C",
        "e": "v₁ ≈ 2.2 × 10⁶ m/s = c/137."
      },
      {
        "q": "v/c for electron in first Bohr orbit:",
        "o": [
          "1/137",
          "1/100",
          "1/10",
          "1"
        ],
        "a": "A",
        "e": "Fine structure constant ≈ 1/137."
      },
      {
        "q": "Time period of electron in nth Bohr orbit:",
        "o": [
          "T_n ∝ n³",
          "T_n ∝ n",
          "T_n ∝ 1/n³",
          "T_n ∝ n²"
        ],
        "a": "A",
        "e": "T_n ∝ n³."
      },
      {
        "q": "Frequency of revolution of electron in nth orbit:",
        "o": [
          "f_n ∝ 1/n³",
          "f_n ∝ n³",
          "f_n ∝ n",
          "f_n ∝ 1/n"
        ],
        "a": "A",
        "e": "f_n ∝ 1/n³."
      },
      {
        "q": "Kinetic energy of electron in nth orbit of H:",
        "o": [
          "K = +13.6/n² eV",
          "K = −13.6/n² eV",
          "K = +27.2/n² eV",
          "K = −27.2/n² eV"
        ],
        "a": "A",
        "e": "K = +13.6/n² eV."
      },
      {
        "q": "Potential energy of electron in nth orbit of H:",
        "o": [
          "U = −27.2/n² eV",
          "U = −13.6/n² eV",
          "U = +27.2/n² eV",
          "U = +13.6/n² eV"
        ],
        "a": "A",
        "e": "U = −27.2/n² eV."
      },
      {
        "q": "Total energy of electron in nth orbit of H:",
        "o": [
          "E = −13.6/n² eV",
          "E = +13.6/n² eV",
          "E = −27.2/n² eV",
          "E = 0"
        ],
        "a": "A",
        "e": "E = −13.6/n² eV."
      },
      {
        "q": "Relation between K, U and E for electron in orbit:",
        "o": [
          "E = −K, K = −U/2",
          "E = K, K = U",
          "E = U, K = 0",
          "E = 2K = U"
        ],
        "a": "A",
        "e": "E = −K, K = −U/2."
      },
      {
        "q": "Binding energy of electron in nth orbit of H:",
        "o": [
          "13.6/n² eV",
          "27.2/n² eV",
          "13.6/n eV",
          "n² × 13.6 eV"
        ],
        "a": "A",
        "e": "BE = |E| = 13.6/n² eV."
      },
      {
        "q": "Angular momentum of electron in nth orbit:",
        "o": [
          "mvr = nh/2π",
          "mvr = nh",
          "mvr = h/2π",
          "mvr = n²h/2π"
        ],
        "a": "A",
        "e": "mvr = nh/2π."
      },
      {
        "q": "For hydrogen atom, total energy is negative because:",
        "o": [
          "electron is bound to nucleus",
          "electron is free",
          "energy is quantized",
          "angular momentum is quantized"
        ],
        "a": "A",
        "e": "Negative energy → bound system."
      },
      {
        "q": "de Broglie wavelength of electron in nth Bohr orbit:",
        "o": [
          "λ = 2πr_n/n",
          "λ = 2πr_n × n",
          "λ = 2πr_n",
          "λ = πr_n/n"
        ],
        "a": "A",
        "e": "Orbit circumference = nλ → λ = 2πr_n/n."
      },
      {
        "q": "Bohr's quantisation condition is equivalent to:",
        "o": [
          "standing wave pattern around nucleus",
          "free wave propagation",
          "particle collision",
          "electron emission"
        ],
        "a": "A",
        "e": "2πr = nλ (standing wave)."
      },
      {
        "q": "For hydrogen-like ion with atomic number Z, energy in nth orbit:",
        "o": [
          "E_n = −13.6 Z²/n² eV",
          "E_n = −13.6 Z/n² eV",
          "E_n = −13.6/n² eV",
          "E_n = −13.6 Z²/n eV"
        ],
        "a": "A",
        "e": "E_n = −13.6 Z²/n² eV."
      },
      {
        "q": "Radius of nth orbit of hydrogen-like ion:",
        "o": [
          "r_n = 0.53 n²/(Z) Å",
          "r_n = 0.53 n² Z Å",
          "r_n = 0.53 n/(Z) Å",
          "r_n = 0.53 Z/n² Å"
        ],
        "a": "A",
        "e": "r_n = 0.53 n²/(Z) Å."
      },
      {
        "q": "For He⁺ (Z=2), ground state energy is:",
        "o": [
          "−54.4 eV",
          "−13.6 eV",
          "−27.2 eV",
          "−6.8 eV"
        ],
        "a": "A",
        "e": "−13.6 × 4 = −54.4 eV."
      },
      {
        "q": "For Li²⁺ (Z=3), ground state energy is:",
        "o": [
          "−122.4 eV",
          "−54.4 eV",
          "−13.6 eV",
          "−27.2 eV"
        ],
        "a": "A",
        "e": "−13.6 × 9 = −122.4 eV."
      },
      {
        "q": "For He⁺, first Bohr radius is:",
        "o": [
          "0.265 Å",
          "0.53 Å",
          "1.06 Å",
          "2.12 Å"
        ],
        "a": "A",
        "e": "0.53/2 ≈ 0.265 Å."
      },
      {
        "q": "Rydberg formula for hydrogen spectral lines:",
        "o": [
          "1/λ = R(1/n₁² − 1/n₂²)",
          "1/λ = R(1/n₂² − 1/n₁²)",
          "1/λ = R(n₁² − n₂²)",
          "1/λ = R n₁n₂"
        ],
        "a": "A",
        "e": "1/λ = R(1/n₁² − 1/n₂²) for n₂ > n₁."
      },
      {
        "q": "Value of Rydberg constant R is about:",
        "o": [
          "1.097 × 10⁷ m⁻¹",
          "1.097 × 10⁻⁷ m⁻¹",
          "3.29 × 10¹⁵ Hz",
          "1.6 × 10⁻¹⁹ J"
        ],
        "a": "A",
        "e": "R ≈ 1.097 × 10⁷ m⁻¹."
      },
      {
        "q": "Rydberg constant in terms of energy is:",
        "o": [
          "13.6 eV",
          "27.2 eV",
          "3.4 eV",
          "1.51 eV"
        ],
        "a": "A",
        "e": "R × hc = 13.6 eV."
      },
      {
        "q": "Spectral series of hydrogen in which n₁ = 1 is:",
        "o": [
          "Lyman",
          "Balmer",
          "Paschen",
          "Brackett"
        ],
        "a": "A",
        "e": "Lyman series → n₁ = 1, UV region."
      },
      {
        "q": "Spectral series of hydrogen in which n₁ = 2 is:",
        "o": [
          "Lyman",
          "Balmer",
          "Paschen",
          "Brackett"
        ],
        "a": "B",
        "e": "Balmer series → n₁ = 2, visible region."
      },
      {
        "q": "Spectral series in which n₁ = 3 is:",
        "o": [
          "Lyman",
          "Balmer",
          "Paschen",
          "Brackett"
        ],
        "a": "C",
        "e": "Paschen → n₁ = 3, IR region."
      },
      {
        "q": "Spectral series in which n₁ = 4 is:",
        "o": [
          "Paschen",
          "Brackett",
          "Pfund",
          "Humphreys"
        ],
        "a": "B",
        "e": "Brackett → n₁ = 4, IR region."
      },
      {
        "q": "Spectral series in which n₁ = 5 is:",
        "o": [
          "Brackett",
          "Pfund",
          "Humphreys",
          "Balmer"
        ],
        "a": "B",
        "e": "Pfund → n₁ = 5, IR region."
      },
      {
        "q": "Spectral series in which n₁ = 6 is:",
        "o": [
          "Pfund",
          "Humphreys",
          "Brackett",
          "Paschen"
        ],
        "a": "B",
        "e": "Humphreys → n₁ = 6, far IR."
      },
      {
        "q": "Lyman series lies in which region?",
        "o": [
          "Ultraviolet",
          "Visible",
          "Infrared",
          "Microwave"
        ],
        "a": "A",
        "e": "Lyman series → UV."
      },
      {
        "q": "Balmer series lies in which region?",
        "o": [
          "Ultraviolet",
          "Visible",
          "Infrared",
          "Microwave"
        ],
        "a": "B",
        "e": "Balmer series → visible."
      },
      {
        "q": "Paschen series lies in which region?",
        "o": [
          "UV",
          "Visible",
          "Infrared",
          "Gamma"
        ],
        "a": "C",
        "e": "Paschen series → IR."
      },
      {
        "q": "First line of Lyman series is called:",
        "o": [
          "Lyman-α",
          "Lyman-β",
          "Lyman-γ",
          "Ly-∞"
        ],
        "a": "A",
        "e": "Lyman-α (n=2→1)."
      },
      {
        "q": "Wavelength of Lyman-α is about:",
        "o": [
          "1216 Å",
          "6563 Å",
          "4861 Å",
          "912 Å"
        ],
        "a": "A",
        "e": "Lyman-α ≈ 1216 Å (UV)."
      },
      {
        "q": "First line of Balmer series is called:",
        "o": [
          "H-α",
          "H-β",
          "H-γ",
          "H-δ"
        ],
        "a": "A",
        "e": "H-α (n=3→2) at 6563 Å."
      },
      {
        "q": "Wavelength of H-α line of Balmer series is:",
        "o": [
          "6563 Å",
          "4861 Å",
          "4340 Å",
          "4102 Å"
        ],
        "a": "A",
        "e": "H-α ≈ 6563 Å (red)."
      },
      {
        "q": "H-β line of Balmer series lies in:",
        "o": [
          "Blue-green region",
          "Red region",
          "UV region",
          "IR region"
        ],
        "a": "A",
        "e": "H-β at 4861 Å (blue-green)."
      },
      {
        "q": "Which Balmer line is closest to visible blue?",
        "o": [
          "H-β",
          "H-α",
          "H-γ",
          "H-δ"
        ],
        "a": "A",
        "e": "H-β (4861 Å) blue-green."
      },
      {
        "q": "The series limit of Lyman series is:",
        "o": [
          "912 Å",
          "1216 Å",
          "6563 Å",
          "3646 Å"
        ],
        "a": "A",
        "e": "n₂=∞ → 912 Å."
      },
      {
        "q": "The series limit of Balmer series is:",
        "o": [
          "3646 Å",
          "6563 Å",
          "912 Å",
          "4861 Å"
        ],
        "a": "A",
        "e": "n₂=∞ → ~3646 Å."
      },
      {
        "q": "Number of spectral lines possible when electron jumps from n=4 to n=1:",
        "o": [
          "6",
          "4",
          "3",
          "10"
        ],
        "a": "A",
        "e": "n(n−1)/2 = 4×3/2 = 6."
      },
      {
        "q": "Number of spectral lines when electron jumps from n=5 to n=1:",
        "o": [
          "10",
          "5",
          "3",
          "4"
        ],
        "a": "A",
        "e": "5×4/2 = 10."
      },
      {
        "q": "Number of lines in Balmer series from n=5 (visible lines):",
        "o": [
          "3",
          "4",
          "5",
          "2"
        ],
        "a": "A",
        "e": "Transitions 5→2, 4→2, 3→2 = 3 lines."
      },
      {
        "q": "Which series of hydrogen is completely in UV region?",
        "o": [
          "Lyman",
          "Balmer",
          "Paschen",
          "Pfund"
        ],
        "a": "A",
        "e": "Lyman → all lines in UV."
      },
      {
        "q": "Longest wavelength line of Lyman series is:",
        "o": [
          "Lyman-α",
          "Lyman-β",
          "Lyman limit",
          "Ly-γ"
        ],
        "a": "A",
        "e": "n=2→1 (smallest energy gap)."
      },
      {
        "q": "Shortest wavelength line of Lyman series is:",
        "o": [
          "Lyman limit",
          "Lyman-α",
          "Lyman-β",
          "Ly-γ"
        ],
        "a": "A",
        "e": "Series limit (n=∞→1)."
      },
      {
        "q": "Energy difference between n=1 and n=2 of hydrogen:",
        "o": [
          "10.2 eV",
          "13.6 eV",
          "3.4 eV",
          "0.85 eV"
        ],
        "a": "A",
        "e": "10.2 eV."
      },
      {
        "q": "Energy difference between n=2 and n=3 of hydrogen:",
        "o": [
          "1.89 eV",
          "10.2 eV",
          "3.4 eV",
          "0.85 eV"
        ],
        "a": "A",
        "e": "−1.51 − (−3.4) = 1.89 eV (H-α)."
      },
      {
        "q": "Energy of H-α photon is about:",
        "o": [
          "1.89 eV",
          "10.2 eV",
          "13.6 eV",
          "3.4 eV"
        ],
        "a": "A",
        "e": "H-α (3→2) ≈ 1.89 eV."
      },
      {
        "q": "Which transition produces longest wavelength in Balmer?",
        "o": [
          "3→2",
          "4→2",
          "5→2",
          "∞→2"
        ],
        "a": "A",
        "e": "Smallest energy gap → longest λ."
      },
      {
        "q": "Which transition produces shortest wavelength in Balmer?",
        "o": [
          "∞→2",
          "3→2",
          "4→2",
          "5→2"
        ],
        "a": "A",
        "e": "Series limit."
      },
      {
        "q": "Hydrogen atom can emit a photon of energy:",
        "o": [
          "10.2 eV",
          "5 eV",
          "8 eV",
          "15 eV"
        ],
        "a": "A",
        "e": "10.2 eV matches n=2→1 transition."
      },
      {
        "q": "The ionization energy of He⁺ is:",
        "o": [
          "54.4 eV",
          "13.6 eV",
          "27.2 eV",
          "6.8 eV"
        ],
        "a": "A",
        "e": "Z² × 13.6 = 54.4 eV."
      },
      {
        "q": "The ionization energy of Li²⁺ is:",
        "o": [
          "122.4 eV",
          "54.4 eV",
          "13.6 eV",
          "27.2 eV"
        ],
        "a": "A",
        "e": "Z² × 13.6 = 122.4 eV."
      },
      {
        "q": "Wavelength emitted by hydrogen during n=2→1 transition:",
        "o": [
          "1216 Å",
          "6563 Å",
          "912 Å",
          "4861 Å"
        ],
        "a": "A",
        "e": "Lyman-α ≈ 1216 Å."
      },
      {
        "q": "A hydrogen atom in ground state absorbs 10.2 eV photon. The electron moves to:",
        "o": [
          "n=2",
          "n=3",
          "n=4",
          "n=∞"
        ],
        "a": "A",
        "e": "10.2 eV → n=2."
      },
      {
        "q": "A hydrogen atom in n=2 absorbs 1.89 eV photon. Electron moves to:",
        "o": [
          "n=3",
          "n=4",
          "n=2",
          "n=∞"
        ],
        "a": "A",
        "e": "n=2→3 needs 1.89 eV."
      },
      {
        "q": "The wavelength of first line of Balmer series (H-α) in Å:",
        "o": [
          "6563",
          "4861",
          "4340",
          "4102"
        ],
        "a": "A",
        "e": "6563 Å."
      },
      {
        "q": "Number of possible spectral lines when electrons are in n=3:",
        "o": [
          "3",
          "4",
          "5",
          "6"
        ],
        "a": "A",
        "e": "3(3−1)/2 = 3."
      },
      {
        "q": "For electron in n=1 orbit, speed is:",
        "o": [
          "Maximum",
          "Minimum",
          "Zero",
          "Same as n=2"
        ],
        "a": "A",
        "e": "v ∝ 1/n → max at n=1."
      },
      {
        "q": "For electron in higher n, kinetic energy:",
        "o": [
          "Decreases",
          "Increases",
          "Same",
          "Zero"
        ],
        "a": "A",
        "e": "K = 13.6/n² eV → decreases."
      },
      {
        "q": "For electron in higher n, potential energy:",
        "o": [
          "Increases (less negative)",
          "Decreases (more negative)",
          "Same",
          "Zero"
        ],
        "a": "A",
        "e": "U = −27.2/n² eV → approaches 0."
      },
      {
        "q": "When electron jumps from n=2 to n=1, energy is:",
        "o": [
          "Emitted",
          "Absorbed",
          "No change",
          "Doubled"
        ],
        "a": "A",
        "e": "Emission (E₂ > E₁, so energy is released)."
      },
      {
        "q": "When electron jumps from n=1 to n=2, energy is:",
        "o": [
          "Absorbed",
          "Emitted",
          "No change",
          "Zero"
        ],
        "a": "A",
        "e": "Absorption."
      },
      {
        "q": "Bohr model could not explain:",
        "o": [
          "fine structure of hydrogen spectrum",
          "hydrogen spectrum",
          "ionization energy",
          "Bohr radius"
        ],
        "a": "A",
        "e": "Could not explain fine structure and Zeeman effect."
      },
      {
        "q": "Sommerfeld extended Bohr model to include:",
        "o": [
          "elliptical orbits",
          "spherical orbits",
          "random orbits",
          "magnetic orbits"
        ],
        "a": "A",
        "e": "Sommerfeld introduced elliptical orbits."
      },
      {
        "q": "Zeeman effect refers to splitting of spectral lines in:",
        "o": [
          "magnetic field",
          "electric field",
          "both",
          "neither"
        ],
        "a": "A",
        "e": "Zeeman effect → magnetic field."
      },
      {
        "q": "Stark effect refers to splitting of spectral lines in:",
        "o": [
          "electric field",
          "magnetic field",
          "gravitational field",
          "both"
        ],
        "a": "A",
        "e": "Stark effect → electric field."
      },
      {
        "q": "Fine structure of hydrogen spectrum is explained by:",
        "o": [
          "relativistic corrections and spin",
          "Newton's theory",
          "Rutherford's model",
          "Thomson's model"
        ],
        "a": "A",
        "e": "Fine structure needs relativistic + spin corrections."
      },
      {
        "q": "The Bohr magneton is:",
        "o": [
          "eh/4πm",
          "eh/2πm",
          "eh/m",
          "h/em"
        ],
        "a": "A",
        "e": "μ_B = eh/4πm."
      },
      {
        "q": "The value of Bohr magneton is about:",
        "o": [
          "9.27 × 10⁻²⁴ J/T",
          "9.27 × 10⁻²⁷ J/T",
          "1.6 × 10⁻¹⁹ J/T",
          "6.6 × 10⁻³⁴ J/T"
        ],
        "a": "A",
        "e": "μ_B ≈ 9.27 × 10⁻²⁴ J/T."
      },
      {
        "q": "Which of the following atoms are hydrogen-like?",
        "o": [
          "He⁺, Li²⁺, Be³⁺",
          "H₂, O₂, N₂",
          "Na, K, Li",
          "He, Ne, Ar"
        ],
        "a": "A",
        "e": "Single-electron ions → hydrogen-like."
      },
      {
        "q": "The energy required to ionise a hydrogen atom from its first excited state (n=2) is:",
        "o": [
          "3.4 eV",
          "13.6 eV",
          "10.2 eV",
          "1.51 eV"
        ],
        "a": "A",
        "e": "From n=2, electron needs 3.4 eV to escape."
      },
      {
        "q": "A photon of energy 12.09 eV is absorbed by a hydrogen atom in ground state. The electron moves to:",
        "o": [
          "n=2",
          "n=3",
          "n=4",
          "n=∞"
        ],
        "a": "B",
        "e": "E₃ − E₁ = 12.09 eV → n=3."
      },
      {
        "q": "The wavelength of the series limit of the Lyman series is:",
        "o": [
          "912 Å",
          "1216 Å",
          "6563 Å",
          "3646 Å"
        ],
        "a": "A",
        "e": "Lyman limit = 912 Å."
      }
    ]
  },
  "ch13": {
    "title": "Ch 13 – Nuclei",
    "questions": [
      {
        "q": "Radius of nucleus is given by:",
        "o": [
          "R = R₀ A^(1/3)",
          "R = R₀ A^(1/2)",
          "R = R₀ A",
          "R = R₀/A"
        ],
        "a": "A",
        "e": "R = R₀ A^(1/3), R₀ ≈ 1.2 fm."
      },
      {
        "q": "Value of R₀ in nuclear radius formula:",
        "o": [
          "1.2 fm",
          "1.2 Å",
          "1.2 pm",
          "1.2 nm"
        ],
        "a": "A",
        "e": "R₀ ≈ 1.2 fm."
      },
      {
        "q": "Nuclear radius of ²⁷Al (A = 27):",
        "o": [
          "~3.6 fm",
          "~1.2 fm",
          "~27 fm",
          "~10 fm"
        ],
        "a": "A",
        "e": "R = 1.2 × 27^(1/3) = 1.2 × 3 = 3.6 fm."
      },
      {
        "q": "Nuclear volume is proportional to:",
        "o": [
          "A",
          "A²",
          "A^(1/3)",
          "A^(2/3)"
        ],
        "a": "A",
        "e": "V ∝ R³ ∝ A."
      },
      {
        "q": "Nuclear density is:",
        "o": [
          "independent of mass number",
          "proportional to A",
          "inversely proportional to A",
          "proportional to A²"
        ],
        "a": "A",
        "e": "ρ = mass/volume ≈ constant."
      },
      {
        "q": "Nuclear density is of order:",
        "o": [
          "2.3 × 10¹⁷ kg/m³",
          "2.3 × 10³ kg/m³",
          "2.3 × 10⁷ kg/m³",
          "2.3 × 10²⁷ kg/m³"
        ],
        "a": "A",
        "e": "≈ 2.3 × 10¹⁷ kg/m³."
      },
      {
        "q": "Nuclear force is:",
        "o": [
          "short range",
          "long range",
          "infinite range",
          "depends on charge"
        ],
        "a": "A",
        "e": "Nuclear force acts only over ~few fm."
      },
      {
        "q": "Range of nuclear force is about:",
        "o": [
          "10⁻¹⁵ m",
          "10⁻¹⁰ m",
          "10⁻⁶ m",
          "10⁻²⁰ m"
        ],
        "a": "A",
        "e": "~1 fm (10⁻¹⁵ m)."
      },
      {
        "q": "Nuclear force is:",
        "o": [
          "charge independent",
          "charge dependent",
          "Coulomb type",
          "gravitational type"
        ],
        "a": "A",
        "e": "Same between p-p, n-n, p-n (charge-independent)."
      },
      {
        "q": "Nuclear force is:",
        "o": [
          "strongest force in nature",
          "weakest force",
          "same as Coulomb force",
          "zero"
        ],
        "a": "A",
        "e": "Strongest short-range force."
      },
      {
        "q": "Nuclear force is:",
        "o": [
          "attractive at very short range, repulsive at extremely short range",
          "always attractive",
          "always repulsive",
          "zero"
        ],
        "a": "A",
        "e": "Attractive at ~1 fm; repulsive core at <0.5 fm."
      },
      {
        "q": "Nuclear force is:",
        "o": [
          "spin dependent",
          "spin independent",
          "depends on mass",
          "depends on gravity"
        ],
        "a": "A",
        "e": "Nuclear force depends on spin orientation."
      },
      {
        "q": "Nuclear forces are mediated by:",
        "o": [
          "mesons (pions)",
          "photons",
          "gluons only",
          "gravitons"
        ],
        "a": "A",
        "e": "Yukawa's meson exchange theory."
      },
      {
        "q": "Mass defect Δm is defined as:",
        "o": [
          "Δm = [Zm_p + (A−Z)m_n] − M_nucleus",
          "Δm = M_nucleus − [Zm_p + (A−Z)m_n]",
          "Δm = Zm_p + (A−Z)m_n",
          "Δm = M_nucleus"
        ],
        "a": "A",
        "e": "Difference between mass of nucleons and mass of nucleus."
      },
      {
        "q": "Binding energy is related to mass defect by:",
        "o": [
          "BE = Δm·c²",
          "BE = Δm/c²",
          "BE = Δm·c",
          "BE = Δm²c²"
        ],
        "a": "A",
        "e": "BE = Δm × c²."
      },
      {
        "q": "Binding energy per nucleon curve peaks at:",
        "o": [
          "A ≈ 56 (Fe)",
          "A ≈ 4 (He)",
          "A ≈ 235 (U)",
          "A ≈ 1 (H)"
        ],
        "a": "A",
        "e": "BE/A max ≈ 8.8 MeV at A ≈ 56."
      },
      {
        "q": "Max binding energy per nucleon is about:",
        "o": [
          "8.8 MeV",
          "2.2 MeV",
          "13.6 MeV",
          "20 MeV"
        ],
        "a": "A",
        "e": "~8.8 MeV for Fe-56."
      },
      {
        "q": "Binding energy per nucleon for ⁴He is about:",
        "o": [
          "7.1 MeV",
          "8.8 MeV",
          "2.2 MeV",
          "28 MeV"
        ],
        "a": "A",
        "e": "≈ 7.07 MeV."
      },
      {
        "q": "Binding energy of ⁴He is about:",
        "o": [
          "28.3 MeV",
          "7.1 MeV",
          "8.8 MeV",
          "13.6 MeV"
        ],
        "a": "A",
        "e": "BE = 4 × 7.07 ≈ 28.3 MeV."
      },
      {
        "q": "The sharp peak of He in BE/A curve indicates:",
        "o": [
          "α-particle is unusually stable",
          "α-particle is unstable",
          "He is radioactive",
          "He has no binding"
        ],
        "a": "A",
        "e": "α-particle's high stability."
      },
      {
        "q": "Nuclear fission is the splitting of:",
        "o": [
          "heavy nucleus into lighter nuclei",
          "light nuclei into heavy nucleus",
          "electron into photon",
          "atom into ions"
        ],
        "a": "A",
        "e": "Heavy nucleus splits into medium nuclei."
      },
      {
        "q": "Nuclear fusion is the combining of:",
        "o": [
          "light nuclei into heavier nucleus",
          "heavy nucleus into lighter",
          "electron with proton",
          "atom with photon"
        ],
        "a": "A",
        "e": "Light nuclei fuse into heavier."
      },
      {
        "q": "Nuclear fission produces:",
        "o": [
          "energy and neutrons",
          "only protons",
          "only electrons",
          "no energy"
        ],
        "a": "A",
        "e": "Releases energy + neutrons."
      },
      {
        "q": "Typical fission energy per U-235 nucleus:",
        "o": [
          "~200 MeV",
          "~931 MeV",
          "~8.8 MeV",
          "~1 eV"
        ],
        "a": "A",
        "e": "≈ 200 MeV per fission."
      },
      {
        "q": "Nuclear fusion in the Sun produces:",
        "o": [
          "He from H",
          "U from Th",
          "H from He",
          "C from U"
        ],
        "a": "A",
        "e": "4H → He + energy."
      },
      {
        "q": "The energy source of stars is:",
        "o": [
          "nuclear fusion",
          "nuclear fission",
          "chemical reaction",
          "gravitational collapse only"
        ],
        "a": "A",
        "e": "Fusion of hydrogen into helium."
      },
      {
        "q": "For fusion, temperature required is of order:",
        "o": [
          "10⁷ K",
          "10² K",
          "10¹⁵ K",
          "10⁴ K"
        ],
        "a": "A",
        "e": "≈ 10⁷ K (needed to overcome Coulomb barrier)."
      },
      {
        "q": "Thermonuclear fusion occurs at:",
        "o": [
          "high temperature",
          "low temperature",
          "room temperature",
          "absolute zero"
        ],
        "a": "A",
        "e": "High temperature → fusion."
      },
      {
        "q": "Which is a controlled fusion device?",
        "o": [
          "Tokamak",
          "Cyclotron",
          "Cloud chamber",
          "Geiger counter"
        ],
        "a": "A",
        "e": "Tokamak → controlled fusion."
      },
      {
        "q": "Nuclear reactor uses:",
        "o": [
          "controlled fission",
          "controlled fusion",
          "uncontrolled fission",
          "radioactive decay"
        ],
        "a": "A",
        "e": "Controlled fission chain reaction."
      },
      {
        "q": "Moderator in nuclear reactor:",
        "o": [
          "slows down neutrons",
          "speeds up neutrons",
          "absorbs neutrons",
          "emits neutrons"
        ],
        "a": "A",
        "e": "Moderator slows fast neutrons to thermal."
      },
      {
        "q": "Common moderators used in reactors:",
        "o": [
          "graphite, heavy water, light water",
          "iron, copper, aluminium",
          "lead, steel",
          "plastic only"
        ],
        "a": "A",
        "e": "Graphite, D₂O, H₂O."
      },
      {
        "q": "Control rods in reactor are made of:",
        "o": [
          "cadmium or boron",
          "uranium",
          "graphite",
          "lead"
        ],
        "a": "A",
        "e": "Cd/B absorbs neutrons to control reaction."
      },
      {
        "q": "Fuel in most nuclear reactors:",
        "o": [
          "²³⁵U",
          "²³⁸U",
          "²³²Th",
          "⁴He"
        ],
        "a": "A",
        "e": "U-235 is fissile fuel."
      },
      {
        "q": "U-235 must be enriched to about:",
        "o": [
          "2–4%",
          "0.7%",
          "50%",
          "90%"
        ],
        "a": "A",
        "e": "Reactor grade: ~2–4% U-235."
      },
      {
        "q": "Chain reaction is possible because fission produces:",
        "o": [
          "more neutrons",
          "more protons",
          "more electrons",
          "more photons"
        ],
        "a": "A",
        "e": "Released neutrons trigger further fissions."
      },
      {
        "q": "Critical mass is:",
        "o": [
          "minimum mass of fissile material for chain reaction",
          "maximum safe mass",
          "mass of one nucleus",
          "mass of moderator"
        ],
        "a": "A",
        "e": "Minimum fissile mass to sustain chain reaction."
      },
      {
        "q": "In a nuclear reactor, coolant is used to:",
        "o": [
          "remove heat from core",
          "slow neutrons",
          "absorb neutrons",
          "enrich fuel"
        ],
        "a": "A",
        "e": "Transfers heat for steam generation."
      },
      {
        "q": "Radioactivity is the spontaneous emission of:",
        "o": [
          "α, β, γ radiations",
          "only α",
          "only β",
          "only γ"
        ],
        "a": "A",
        "e": "Spontaneous emission of α/β/γ."
      },
      {
        "q": "Radioactivity is a:",
        "o": [
          "nuclear phenomenon",
          "chemical phenomenon",
          "electrical phenomenon",
          "thermal phenomenon"
        ],
        "a": "A",
        "e": "Depends on nucleus, not electron cloud."
      },
      {
        "q": "Radioactivity is independent of:",
        "o": [
          "temperature and pressure",
          "nature of nucleus",
          "mass number",
          "radioactive material"
        ],
        "a": "A",
        "e": "Independent of T, P and chemical state."
      },
      {
        "q": "α-particle is:",
        "o": [
          "⁴₂He nucleus",
          "electron",
          "proton",
          "neutron"
        ],
        "a": "A",
        "e": "α = He-4 nucleus."
      },
      {
        "q": "Charge on α-particle is:",
        "o": [
          "+2e",
          "+e",
          "−e",
          "0"
        ],
        "a": "A",
        "e": "α → +2e charge."
      },
      {
        "q": "Mass of α-particle is:",
        "o": [
          "4 u",
          "1 u",
          "2 u",
          "0"
        ],
        "a": "A",
        "e": "≈ 4 u."
      },
      {
        "q": "β-particle is:",
        "o": [
          "fast electron",
          "⁴He nucleus",
          "proton",
          "photon"
        ],
        "a": "A",
        "e": "β⁻ = electron; β⁺ = positron."
      },
      {
        "q": "β⁻ decay involves emission of:",
        "o": [
          "electron and antineutrino",
          "positron and neutrino",
          "proton",
          "γ-ray"
        ],
        "a": "A",
        "e": "β⁻ → e⁻ + ν̄."
      },
      {
        "q": "In α-decay, mass number and atomic number change as:",
        "o": [
          "A→A−4, Z→Z−2",
          "A→A−2, Z→Z−1",
          "A→A−4, Z→Z+2",
          "A→A, Z→Z−1"
        ],
        "a": "A",
        "e": "α emission: A−4, Z−2."
      },
      {
        "q": "In β⁻ decay:",
        "o": [
          "A→A, Z→Z+1",
          "A→A−4, Z→Z−2",
          "A→A, Z→Z−1",
          "A→A+1, Z→Z+1"
        ],
        "a": "A",
        "e": "β⁻ decay: n → p + e⁻ + ν̄; A same, Z increases by 1."
      },
      {
        "q": "In γ-decay:",
        "o": [
          "A and Z unchanged",
          "A−4, Z−2",
          "A, Z+1",
          "A, Z−1"
        ],
        "a": "A",
        "e": "γ emission → only energy released; no change in A, Z."
      },
      {
        "q": "γ-rays are:",
        "o": [
          "high-energy photons",
          "electrons",
          "protons",
          "helium nuclei"
        ],
        "a": "A",
        "e": "γ = high-energy EM photons."
      },
      {
        "q": "Penetrating power order (highest to lowest):",
        "o": [
          "γ > β > α",
          "α > β > γ",
          "β > γ > α",
          "γ > α > β"
        ],
        "a": "A",
        "e": "γ most penetrating."
      },
      {
        "q": "Ionising power order (highest to lowest):",
        "o": [
          "α > β > γ",
          "γ > β > α",
          "β > α > γ",
          "γ > α > β"
        ],
        "a": "A",
        "e": "α most ionising."
      },
      {
        "q": "Which radiation is deflected least in a magnetic field?",
        "o": [
          "α",
          "β",
          "γ",
          "same for all"
        ],
        "a": "C",
        "e": "γ (neutral) → undeflected."
      },
      {
        "q": "Which radiation has maximum velocity?",
        "o": [
          "γ",
          "α",
          "β",
          "same"
        ],
        "a": "A",
        "e": "γ travels at c."
      },
      {
        "q": "α-particles emitted from a radioactive source have:",
        "o": [
          "discrete energies",
          "continuous spectrum",
          "no energy",
          "zero velocity"
        ],
        "a": "A",
        "e": "Discrete energies."
      },
      {
        "q": "β-spectrum is:",
        "o": [
          "continuous",
          "discrete",
          "line spectrum",
          "no spectrum"
        ],
        "a": "A",
        "e": "Continuous (due to neutrino sharing energy)."
      },
      {
        "q": "The existence of neutrino was proposed by:",
        "o": [
          "Pauli",
          "Bohr",
          "Rutherford",
          "Einstein"
        ],
        "a": "A",
        "e": "Pauli to explain continuous β-spectrum."
      },
      {
        "q": "Decay law: N = N₀e^(−λt), where λ is:",
        "o": [
          "decay constant",
          "half life",
          "mean life",
          "activity"
        ],
        "a": "A",
        "e": "λ = decay constant."
      },
      {
        "q": "Activity A =",
        "o": [
          "λN",
          "N/λ",
          "λ/N",
          "λN²"
        ],
        "a": "A",
        "e": "A = λN."
      },
      {
        "q": "Unit of activity in SI:",
        "o": [
          "becquerel (Bq)",
          "curie (Ci)",
          "roentgen",
          "rad"
        ],
        "a": "A",
        "e": "1 Bq = 1 decay/second."
      },
      {
        "q": "1 curie equals:",
        "o": [
          "3.7 × 10¹⁰ Bq",
          "3.7 × 10⁶ Bq",
          "3.7 × 10³ Bq",
          "3.7 × 10¹⁴ Bq"
        ],
        "a": "A",
        "e": "1 Ci = 3.7 × 10¹⁰ Bq."
      },
      {
        "q": "Half-life T₁/₂ is related to λ by:",
        "o": [
          "T₁/₂ = ln2/λ = 0.693/λ",
          "T₁/₂ = λ/0.693",
          "T₁/₂ = 1/λ",
          "T₁/₂ = λ²"
        ],
        "a": "A",
        "e": "T₁/₂ = 0.693/λ."
      },
      {
        "q": "Mean life τ is related to λ by:",
        "o": [
          "τ = 1/λ",
          "τ = λ",
          "τ = 1/λ²",
          "τ = λ²"
        ],
        "a": "A",
        "e": "τ = 1/λ."
      },
      {
        "q": "Relation between mean life and half-life:",
        "o": [
          "τ = T₁/₂/0.693",
          "τ = 0.693 T₁/₂",
          "τ = T₁/₂",
          "τ = 2T₁/₂"
        ],
        "a": "A",
        "e": "τ ≈ T₁/₂/0.693 = 1.44 T₁/₂."
      },
      {
        "q": "After 3 half-lives, fraction of nuclei remaining:",
        "o": [
          "1/8",
          "1/3",
          "1/2",
          "1/6"
        ],
        "a": "A",
        "e": "(1/2)³ = 1/8."
      },
      {
        "q": "After 4 half-lives, fraction remaining:",
        "o": [
          "1/16",
          "1/8",
          "1/4",
          "1/2"
        ],
        "a": "A",
        "e": "(1/2)⁴ = 1/16."
      },
      {
        "q": "Fraction decayed after 2 half-lives:",
        "o": [
          "3/4",
          "1/4",
          "1/2",
          "1/8"
        ],
        "a": "A",
        "e": "1 − 1/4 = 3/4."
      },
      {
        "q": "A radioactive sample has half-life 10 days. After 40 days, fraction remaining:",
        "o": [
          "1/16",
          "1/8",
          "1/4",
          "1/2"
        ],
        "a": "A",
        "e": "4 half-lives → 1/16."
      },
      {
        "q": "A sample has activity 1000 Bq. After 3 half-lives, activity:",
        "o": [
          "125 Bq",
          "250 Bq",
          "500 Bq",
          "1000 Bq"
        ],
        "a": "A",
        "e": "1000/8 = 125 Bq."
      },
      {
        "q": "Number of nuclei decayed in one mean life:",
        "o": [
          "63.2%",
          "50%",
          "36.8%",
          "100%"
        ],
        "a": "A",
        "e": "N = N₀/e ≈ 36.8% remain → 63.2% decayed."
      },
      {
        "q": "Number of nuclei remaining after one mean life:",
        "o": [
          "1/e of original",
          "1/2 of original",
          "1/4 of original",
          "1/10 of original"
        ],
        "a": "A",
        "e": "N = N₀/e."
      },
      {
        "q": "Radioactive decay is a:",
        "o": [
          "random (statistical) process",
          "deterministic process",
          "reversible process",
          "chemical process"
        ],
        "a": "A",
        "e": "Decay is statistical for a given sample."
      },
      {
        "q": "Half-life of a radioactive isotope is independent of:",
        "o": [
          "amount of sample",
          "nature of isotope",
          "temperature",
          "pressure"
        ],
        "a": "A",
        "e": "Independent of quantity, T, P."
      },
      {
        "q": "A radioactive sample has half-life 5 min. How long to go from 8g to 1g?",
        "o": [
          "15 min",
          "10 min",
          "20 min",
          "5 min"
        ],
        "a": "A",
        "e": "3 half-lives: 8→4→2→1 = 15 min."
      },
      {
        "q": "The isotope used for carbon dating is:",
        "o": [
          "¹⁴C",
          "¹²C",
          "²³⁵U",
          "⁴He"
        ],
        "a": "A",
        "e": "C-14 (half life ≈ 5730 yr)."
      },
      {
        "q": "Half-life of C-14 is about:",
        "o": [
          "5730 years",
          "1000 years",
          "100 years",
          "1 million years"
        ],
        "a": "A",
        "e": "≈ 5730 years."
      },
      {
        "q": "Age of a fossil with 25% C-14 remaining:",
        "o": [
          "~11460 years",
          "~5730 years",
          "~25000 years",
          "~1000 years"
        ],
        "a": "A",
        "e": "2 half-lives → 11460 yr."
      },
      {
        "q": "Isotopes have:",
        "o": [
          "same Z, different A",
          "same A, different Z",
          "same Z and A",
          "different Z and A"
        ],
        "a": "A",
        "e": "Same Z, different A."
      },
      {
        "q": "Isobars have:",
        "o": [
          "same A, different Z",
          "same Z, different A",
          "same Z and A",
          "same neutrons"
        ],
        "a": "A",
        "e": "Same A, different Z."
      },
      {
        "q": "Isotones have:",
        "o": [
          "same number of neutrons",
          "same number of protons",
          "same A",
          "same Z"
        ],
        "a": "A",
        "e": "Same N = A−Z."
      },
      {
        "q": "Which of the following are isotopes?",
        "o": [
          "¹H, ²H, ³H",
          "¹⁴C, ¹⁴N",
          "¹⁴C, ¹⁴O",
          "⁴He, ⁷Li"
        ],
        "a": "A",
        "e": "Hydrogen isotopes: H, D, T."
      },
      {
        "q": "A nuclear reaction ²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + X. X is:",
        "o": [
          "¹₀n",
          "¹₁p",
          "⁰₁e",
          "⁴₂He"
        ],
        "a": "A",
        "e": "Neutron: A=1, Z=0."
      },
      {
        "q": "In nuclear reaction, which quantities are conserved?",
        "o": [
          "Mass-energy, charge, momentum",
          "only mass",
          "only charge",
          "only momentum"
        ],
        "a": "A",
        "e": "All three conserved."
      },
      {
        "q": "Q-value of nuclear reaction is:",
        "o": [
          "energy released or absorbed",
          "charge of nucleus",
          "mass of nucleus",
          "half life"
        ],
        "a": "A",
        "e": "Q = Δm·c²."
      },
      {
        "q": "If Q > 0, the reaction is:",
        "o": [
          "exothermic (energy released)",
          "endothermic",
          "neutral",
          "chemical"
        ],
        "a": "A",
        "e": "Q > 0 → energy released."
      },
      {
        "q": "If Q < 0, the reaction is:",
        "o": [
          "endothermic (energy absorbed)",
          "exothermic",
          "neutral",
          "chemical"
        ],
        "a": "A",
        "e": "Q < 0 → energy absorbed."
      },
      {
        "q": "Which of the following is a nuclear reaction?",
        "o": [
          "Artificial transmutation",
          "Combustion of coal",
          "Electrolysis of water",
          "Rusting of iron"
        ],
        "a": "A",
        "e": "Transmutation changes nucleus."
      },
      {
        "q": "Artificial transmutation was first performed by:",
        "o": [
          "Rutherford",
          "Bohr",
          "Einstein",
          "Curie"
        ],
        "a": "A",
        "e": "Rutherford (1919)."
      },
      {
        "q": "The reaction ¹⁴N + α → ¹⁷O + p was performed by:",
        "o": [
          "Rutherford",
          "Chadwick",
          "Curie",
          "Fermi"
        ],
        "a": "A",
        "e": "Rutherford's artificial transmutation."
      },
      {
        "q": "Neutron was discovered by:",
        "o": [
          "Chadwick",
          "Rutherford",
          "Thomson",
          "Goldstein"
        ],
        "a": "A",
        "e": "Chadwick (1932)."
      },
      {
        "q": "The reaction for neutron discovery: ⁹Be + α → ¹²C + ?",
        "o": [
          "n (neutron)",
          "p (proton)",
          "e (electron)",
          "γ (gamma)"
        ],
        "a": "A",
        "e": "⁹Be + ⁴He → ¹²C + ¹n."
      },
      {
        "q": "Nuclear fission of U-235 is triggered by:",
        "o": [
          "slow neutron",
          "fast neutron",
          "proton",
          "electron"
        ],
        "a": "A",
        "e": "Thermal (slow) neutrons."
      },
      {
        "q": "U-238 fissions readily with:",
        "o": [
          "fast neutrons",
          "slow neutrons",
          "thermal neutrons",
          "protons"
        ],
        "a": "A",
        "e": "U-238 requires fast neutrons."
      },
      {
        "q": "In fission of U-235, average neutrons released per fission:",
        "o": [
          "2–3",
          "1",
          "5",
          "10"
        ],
        "a": "A",
        "e": "About 2.5 neutrons per fission."
      },
      {
        "q": "Fission fragments are:",
        "o": [
          "radioactive",
          "stable",
          "always identical",
          "protons"
        ],
        "a": "A",
        "e": "Fission fragments are radioactive."
      },
      {
        "q": "The energy released in fusion is due to:",
        "o": [
          "mass defect in fusion",
          "ionization",
          "excitation",
          "electron transitions"
        ],
        "a": "A",
        "e": "Mass defect converted to energy."
      },
      {
        "q": "Energy released in the fusion 4¹H → ⁴He:",
        "o": [
          "~26.7 MeV",
          "~931 MeV",
          "~200 MeV",
          "~13.6 eV"
        ],
        "a": "A",
        "e": "≈ 26.7 MeV."
      },
      {
        "q": "In the Sun, the proton-proton chain reaction produces:",
        "o": [
          "⁴He and energy",
          "²³⁵U",
          "¹⁴C",
          "⁶⁰Co"
        ],
        "a": "A",
        "e": "pp chain → He + energy."
      },
      {
        "q": "Energy released per nucleon in fusion (H → He):",
        "o": [
          "~7 MeV",
          "~931 MeV",
          "~200 MeV",
          "~1 eV"
        ],
        "a": "A",
        "e": "≈ 26.7/4 ≈ 6.7 MeV per nucleon."
      },
      {
        "q": "The mass density of nuclear matter is independent of:",
        "o": [
          "mass number",
          "charge",
          "temperature",
          "pressure"
        ],
        "a": "A",
        "e": "Nuclear density ≈ constant ~2.3 × 10¹⁷ kg/m³."
      }
    ]
  },
  "ch14": {
    "title": "Ch 14 – Semiconductor Electronics",
    "questions": [
      {
        "q": "Energy band gap in conductors is:",
        "o": [
          "zero or overlapping",
          "~1 eV",
          "~5 eV",
          "> 5 eV"
        ],
        "a": "A",
        "e": "Conduction band overlaps valence band in conductors."
      },
      {
        "q": "Energy band gap in insulators is:",
        "o": [
          "> 5 eV",
          "~1 eV",
          "zero",
          "0.1 eV"
        ],
        "a": "A",
        "e": "Insulators: Eg > 5 eV (diamond ~6 eV)."
      },
      {
        "q": "Energy band gap in semiconductors is:",
        "o": [
          "~1 eV",
          "~10 eV",
          "zero",
          "0.01 eV"
        ],
        "a": "A",
        "e": "Semiconductors: Eg ≈ 1 eV (Si 1.1 eV, Ge 0.7 eV)."
      },
      {
        "q": "Band gap of silicon is about:",
        "o": [
          "1.1 eV",
          "0.7 eV",
          "1.43 eV",
          "3 eV"
        ],
        "a": "A",
        "e": "Si: Eg ≈ 1.1 eV."
      },
      {
        "q": "Band gap of germanium is about:",
        "o": [
          "0.7 eV",
          "1.1 eV",
          "1.43 eV",
          "3 eV"
        ],
        "a": "A",
        "e": "Ge: Eg ≈ 0.7 eV."
      },
      {
        "q": "Band gap of GaAs is about:",
        "o": [
          "1.43 eV",
          "1.1 eV",
          "0.7 eV",
          "3 eV"
        ],
        "a": "A",
        "e": "GaAs: Eg ≈ 1.43 eV."
      },
      {
        "q": "In an intrinsic semiconductor, number of electrons equals:",
        "o": [
          "number of holes",
          "twice the holes",
          "half the holes",
          "zero holes"
        ],
        "a": "A",
        "e": "n_e = n_h in intrinsic."
      },
      {
        "q": "Intrinsic semiconductor at 0 K behaves as:",
        "o": [
          "insulator",
          "conductor",
          "superconductor",
          "semiconductor"
        ],
        "a": "A",
        "e": "No free carriers at 0 K → insulator."
      },
      {
        "q": "Doping means:",
        "o": [
          "adding impurities to pure semiconductor",
          "removing impurities",
          "melting semiconductor",
          "freezing semiconductor"
        ],
        "a": "A",
        "e": "Adding controlled impurities → extrinsic."
      },
      {
        "q": "Pentavalent impurity for n-type:",
        "o": [
          "P, As, Sb, Bi",
          "B, Al, Ga, In",
          "C, Si, Ge",
          "Na, K, Li"
        ],
        "a": "A",
        "e": "Pentavalent → donor → n-type."
      },
      {
        "q": "Trivalent impurity for p-type:",
        "o": [
          "B, Al, Ga, In",
          "P, As, Sb",
          "C, Si, Ge",
          "Na, K, Li"
        ],
        "a": "A",
        "e": "Trivalent → acceptor → p-type."
      },
      {
        "q": "In n-type semiconductor, majority carriers are:",
        "o": [
          "electrons",
          "holes",
          "both equal",
          "protons"
        ],
        "a": "A",
        "e": "n-type → electrons majority."
      },
      {
        "q": "In p-type semiconductor, majority carriers are:",
        "o": [
          "holes",
          "electrons",
          "both equal",
          "neutrons"
        ],
        "a": "A",
        "e": "p-type → holes majority."
      },
      {
        "q": "Fermi level in n-type semiconductor is:",
        "o": [
          "close to conduction band",
          "close to valence band",
          "in the middle",
          "outside band"
        ],
        "a": "A",
        "e": "n-type: E_F near conduction band."
      },
      {
        "q": "Fermi level in p-type semiconductor is:",
        "o": [
          "close to valence band",
          "close to conduction band",
          "in the middle",
          "outside"
        ],
        "a": "A",
        "e": "p-type: E_F near valence band."
      },
      {
        "q": "Number of free electrons in an intrinsic semiconductor per unit volume is:",
        "o": [
          "n_i",
          "2n_i",
          "n_i²",
          "0"
        ],
        "a": "A",
        "e": "Equal to holes = n_i."
      },
      {
        "q": "Mass action law: n_e × n_h =",
        "o": [
          "n_i²",
          "n_i",
          "2n_i",
          "0"
        ],
        "a": "A",
        "e": "n_e·n_h = n_i²."
      },
      {
        "q": "In extrinsic semiconductor, conductivity is:",
        "o": [
          "higher than intrinsic",
          "lower than intrinsic",
          "same as intrinsic",
          "zero"
        ],
        "a": "A",
        "e": "Doping increases conductivity."
      },
      {
        "q": "p-n junction is formed by:",
        "o": [
          "joining p-type and n-type semiconductors",
          "melting p-type and n-type",
          "cutting a semiconductor",
          "doping only one side"
        ],
        "a": "A",
        "e": "Joining p and n semiconductors."
      },
      {
        "q": "Depletion region in a p-n junction has:",
        "o": [
          "no mobile charge carriers",
          "many free electrons",
          "many holes",
          "excess protons"
        ],
        "a": "A",
        "e": "Depletion region lacks mobile carriers."
      },
      {
        "q": "Barrier potential of a silicon p-n junction is about:",
        "o": [
          "0.7 V",
          "0.3 V",
          "1.1 V",
          "5 V"
        ],
        "a": "A",
        "e": "Si: ~0.7 V."
      },
      {
        "q": "Barrier potential of a germanium p-n junction is about:",
        "o": [
          "0.3 V",
          "0.7 V",
          "1.1 V",
          "5 V"
        ],
        "a": "A",
        "e": "Ge: ~0.3 V."
      },
      {
        "q": "Width of depletion layer in a p-n junction:",
        "o": [
          "~10⁻⁶ m",
          "~10⁻¹⁰ m",
          "~10⁻² m",
          "~1 m"
        ],
        "a": "A",
        "e": "≈ 1 μm."
      },
      {
        "q": "In forward bias, the p-n junction offers:",
        "o": [
          "low resistance",
          "high resistance",
          "infinite resistance",
          "zero resistance"
        ],
        "a": "A",
        "e": "Forward → low resistance → current flows."
      },
      {
        "q": "In reverse bias, the p-n junction offers:",
        "o": [
          "high resistance",
          "low resistance",
          "zero resistance",
          "negative resistance"
        ],
        "a": "A",
        "e": "Reverse → high resistance → negligible current."
      },
      {
        "q": "In forward bias, the width of depletion region:",
        "o": [
          "decreases",
          "increases",
          "remains same",
          "becomes zero"
        ],
        "a": "A",
        "e": "Forward bias narrows depletion region."
      },
      {
        "q": "In reverse bias, the width of depletion region:",
        "o": [
          "increases",
          "decreases",
          "remains same",
          "becomes zero"
        ],
        "a": "A",
        "e": "Reverse bias widens depletion region."
      },
      {
        "q": "Forward current in a diode is due to:",
        "o": [
          "majority carriers",
          "minority carriers",
          "both equally",
          "only protons"
        ],
        "a": "A",
        "e": "Forward current → majority carriers."
      },
      {
        "q": "Reverse saturation current is due to:",
        "o": [
          "minority carriers",
          "majority carriers",
          "both",
          "electrons only"
        ],
        "a": "A",
        "e": "Reverse current → minority carriers."
      },
      {
        "q": "Reverse current in a diode depends on:",
        "o": [
          "temperature",
          "forward voltage",
          "size of diode",
          "colour"
        ],
        "a": "A",
        "e": "Reverse current strongly depends on temperature."
      },
      {
        "q": "A diode is used as:",
        "o": [
          "rectifier",
          "amplifier",
          "oscillator",
          "transformer"
        ],
        "a": "A",
        "e": "Diode → rectifier."
      },
      {
        "q": "Half-wave rectifier uses:",
        "o": [
          "one diode",
          "two diodes",
          "four diodes",
          "no diode"
        ],
        "a": "A",
        "e": "Half-wave: 1 diode."
      },
      {
        "q": "Full-wave rectifier (center-tap) uses:",
        "o": [
          "two diodes",
          "one diode",
          "four diodes",
          "six diodes"
        ],
        "a": "A",
        "e": "Center-tap full wave: 2 diodes."
      },
      {
        "q": "Bridge rectifier uses:",
        "o": [
          "four diodes",
          "two diodes",
          "one diode",
          "three diodes"
        ],
        "a": "A",
        "e": "Bridge: 4 diodes."
      },
      {
        "q": "In half-wave rectifier, output frequency = input frequency ×",
        "o": [
          "1",
          "2",
          "1/2",
          "4"
        ],
        "a": "A",
        "e": "Half-wave output freq = input freq."
      },
      {
        "q": "In full-wave rectifier, output frequency = input frequency ×",
        "o": [
          "2",
          "1",
          "1/2",
          "4"
        ],
        "a": "A",
        "e": "Full-wave output freq = 2 × input freq."
      },
      {
        "q": "Ripple factor of half-wave rectifier is:",
        "o": [
          "1.21",
          "0.48",
          "0.5",
          "2"
        ],
        "a": "A",
        "e": "Half-wave ripple factor ≈ 1.21."
      },
      {
        "q": "Ripple factor of full-wave rectifier is:",
        "o": [
          "0.48",
          "1.21",
          "0.5",
          "2"
        ],
        "a": "A",
        "e": "Full-wave ripple factor ≈ 0.48."
      },
      {
        "q": "Rectification efficiency of half-wave rectifier is about:",
        "o": [
          "40.6%",
          "81.2%",
          "100%",
          "50%"
        ],
        "a": "A",
        "e": "Half-wave max efficiency ≈ 40.6%."
      },
      {
        "q": "Rectification efficiency of full-wave rectifier is about:",
        "o": [
          "81.2%",
          "40.6%",
          "100%",
          "50%"
        ],
        "a": "A",
        "e": "Full-wave max efficiency ≈ 81.2%."
      },
      {
        "q": "A filter in a rectifier circuit is used to:",
        "o": [
          "reduce ripple",
          "increase ripple",
          "rectify",
          "amplify"
        ],
        "a": "A",
        "e": "Filter smooths rectified output."
      },
      {
        "q": "Capacitor filter in a rectifier:",
        "o": [
          "smooths output voltage",
          "amplifies",
          "rectifies",
          "oscillates"
        ],
        "a": "A",
        "e": "Capacitor filter smooths DC."
      },
      {
        "q": "Zener diode is always used in:",
        "o": [
          "reverse bias",
          "forward bias",
          "zero bias",
          "AC bias"
        ],
        "a": "A",
        "e": "Zener operates in reverse breakdown."
      },
      {
        "q": "Zener breakdown occurs at:",
        "o": [
          "a sharp reverse voltage",
          "forward voltage",
          "zero voltage",
          "negative current"
        ],
        "a": "A",
        "e": "Sharp breakdown voltage V_Z."
      },
      {
        "q": "In Zener breakdown, current increases sharply with:",
        "o": [
          "almost constant voltage",
          "increasing voltage",
          "zero voltage",
          "no change"
        ],
        "a": "A",
        "e": "Voltage constant at V_Z."
      },
      {
        "q": "Zener diode is used as:",
        "o": [
          "voltage regulator",
          "rectifier",
          "amplifier",
          "oscillator"
        ],
        "a": "A",
        "e": "Zener → voltage regulator."
      },
      {
        "q": "Avalanche breakdown occurs in:",
        "o": [
          "lightly doped diodes at high reverse voltage",
          "heavily doped diodes at low reverse voltage",
          "forward biased diodes",
          "only LEDs"
        ],
        "a": "A",
        "e": "Avalanche → lightly doped, high V; Zener → heavily doped, low V."
      },
      {
        "q": "LED stands for:",
        "o": [
          "Light Emitting Diode",
          "Light Energy Diode",
          "Linear Emission Diode",
          "Low Energy Diode"
        ],
        "a": "A",
        "e": "Light Emitting Diode."
      },
      {
        "q": "LED is always used in:",
        "o": [
          "forward bias",
          "reverse bias",
          "zero bias",
          "AC only"
        ],
        "a": "A",
        "e": "LEDs operate in forward bias."
      },
      {
        "q": "LED is made of:",
        "o": [
          "direct band gap semiconductors",
          "indirect band gap semiconductors",
          "metals",
          "insulators"
        ],
        "a": "A",
        "e": "Direct band gap (GaAs, GaP) for light emission."
      },
      {
        "q": "Colour of LED depends on:",
        "o": [
          "band gap of material",
          "temperature",
          "current only",
          "size"
        ],
        "a": "A",
        "e": "Eg determines λ of emitted light."
      },
      {
        "q": "Photodiode is used in:",
        "o": [
          "reverse bias",
          "forward bias",
          "zero bias",
          "AC only"
        ],
        "a": "A",
        "e": "Photodiode operates in reverse bias."
      },
      {
        "q": "In a photodiode, reverse current increases with:",
        "o": [
          "intensity of light",
          "forward voltage",
          "resistance",
          "temperature only"
        ],
        "a": "A",
        "e": "More light → more carriers → more reverse current."
      },
      {
        "q": "Solar cell is based on:",
        "o": [
          "photovoltaic effect",
          "photoelectric emission",
          "thermoelectric effect",
          "piezoelectric effect"
        ],
        "a": "A",
        "e": "Solar cell → photovoltaic effect."
      },
      {
        "q": "Solar cell is a:",
        "o": [
          "p-n junction without external bias",
          "reverse biased diode",
          "transistor",
          "Zener diode"
        ],
        "a": "A",
        "e": "Solar cell = p-n junction operating without external bias."
      },
      {
        "q": "Solar cell generates emf when:",
        "o": [
          "solar radiation falls on p-n junction",
          "reverse biased",
          "forward biased",
          "heated"
        ],
        "a": "A",
        "e": "Photovoltaic generation."
      },
      {
        "q": "Solar cell is made of:",
        "o": [
          "Si or GaAs",
          "Ge or Cu",
          "Al or Fe",
          "C or B"
        ],
        "a": "A",
        "e": "Si (Eg 1.1 eV) and GaAs (Eg 1.43 eV) are ideal."
      },
      {
        "q": "Which of the following is not a semiconductor device?",
        "o": [
          "Transformer",
          "Diode",
          "Transistor",
          "LED"
        ],
        "a": "A",
        "e": "Transformer is electromagnetic device."
      },
      {
        "q": "A transistor has how many terminals?",
        "o": [
          "3",
          "2",
          "4",
          "1"
        ],
        "a": "A",
        "e": "Emitter, Base, Collector."
      },
      {
        "q": "A transistor has how many junctions?",
        "o": [
          "2",
          "1",
          "3",
          "4"
        ],
        "a": "A",
        "e": "Two p-n junctions."
      },
      {
        "q": "In a transistor, emitter is:",
        "o": [
          "heavily doped",
          "lightly doped",
          "moderately doped",
          "undoped"
        ],
        "a": "A",
        "e": "Emitter heavily doped to inject carriers."
      },
      {
        "q": "In a transistor, base is:",
        "o": [
          "thin and lightly doped",
          "thick and heavily doped",
          "thick and lightly doped",
          "thin and heavily doped"
        ],
        "a": "A",
        "e": "Base is thin and lightly doped."
      },
      {
        "q": "In a transistor, collector is:",
        "o": [
          "moderately doped and larger in size",
          "thin and lightly doped",
          "heavily doped",
          "small in size"
        ],
        "a": "A",
        "e": "Collector is moderately doped, larger to dissipate heat."
      },
      {
        "q": "Transistor works as an amplifier in:",
        "o": [
          "active region",
          "saturation region",
          "cut-off region",
          "breakdown region"
        ],
        "a": "A",
        "e": "Active region → amplification."
      },
      {
        "q": "In a transistor amplifier, input is applied at:",
        "o": [
          "base-emitter junction (forward bias)",
          "collector-base junction (reverse bias)",
          "emitter-collector",
          "base-collector"
        ],
        "a": "A",
        "e": "Input at forward-biased BE junction; output at reverse-biased CB."
      },
      {
        "q": "Emitter current I_E equals:",
        "o": [
          "I_B + I_C",
          "I_B − I_C",
          "I_C − I_B",
          "I_B × I_C"
        ],
        "a": "A",
        "e": "I_E = I_B + I_C."
      },
      {
        "q": "Relation: α =",
        "o": [
          "I_C/I_E",
          "I_E/I_C",
          "I_C/I_B",
          "I_B/I_C"
        ],
        "a": "A",
        "e": "α = I_C/I_E (current gain in CB)."
      },
      {
        "q": "Relation: β =",
        "o": [
          "I_C/I_B",
          "I_B/I_C",
          "I_C/I_E",
          "I_E/I_C"
        ],
        "a": "A",
        "e": "β = I_C/I_B (current gain in CE)."
      },
      {
        "q": "Relation between α and β:",
        "o": [
          "β = α/(1−α)",
          "β = α/(1+α)",
          "β = α",
          "β = 1−α"
        ],
        "a": "A",
        "e": "β = α/(1−α)."
      },
      {
        "q": "Relation between β and γ (current gain CC):",
        "o": [
          "γ = 1+β",
          "γ = 1−β",
          "γ = β",
          "γ = β/(1+β)"
        ],
        "a": "A",
        "e": "γ = 1+β."
      },
      {
        "q": "Transistor configurations: CB has:",
        "o": [
          "current gain < 1",
          "current gain > 1",
          "voltage gain < 1",
          "power gain > 100"
        ],
        "a": "A",
        "e": "CB current gain α < 1; voltage gain high."
      },
      {
        "q": "Which configuration is best for voltage amplification?",
        "o": [
          "Common emitter",
          "Common base",
          "Common collector",
          "Any"
        ],
        "a": "A",
        "e": "CE has high voltage and power gain."
      },
      {
        "q": "Which configuration is best for impedance matching?",
        "o": [
          "Common collector",
          "Common emitter",
          "Common base",
          "Any"
        ],
        "a": "A",
        "e": "CC (emitter follower) → impedance matching."
      },
      {
        "q": "Which configuration has highest power gain?",
        "o": [
          "Common emitter",
          "Common base",
          "Common collector",
          "all equal"
        ],
        "a": "A",
        "e": "CE has highest power gain."
      },
      {
        "q": "Transistor as a switch works between:",
        "o": [
          "cut-off and saturation",
          "active and saturation",
          "cut-off and active",
          "only active"
        ],
        "a": "A",
        "e": "Switch → cut-off (OFF) and saturation (ON)."
      },
      {
        "q": "In cut-off region, transistor behaves as:",
        "o": [
          "open switch",
          "closed switch",
          "amplifier",
          "resistor"
        ],
        "a": "A",
        "e": "Cut-off → open switch (no current)."
      },
      {
        "q": "In saturation region, transistor behaves as:",
        "o": [
          "closed switch",
          "open switch",
          "amplifier",
          "resistor"
        ],
        "a": "A",
        "e": "Saturation → closed switch."
      },
      {
        "q": "Which logic gate has output always HIGH except when all inputs HIGH?",
        "o": [
          "NAND",
          "AND",
          "OR",
          "NOR"
        ],
        "a": "A",
        "e": "NAND = NOT(AND)."
      },
      {
        "q": "Which logic gate has output always LOW except when all inputs LOW?",
        "o": [
          "NOR",
          "OR",
          "AND",
          "NAND"
        ],
        "a": "A",
        "e": "NOR = NOT(OR)."
      },
      {
        "q": "Boolean expression for OR gate:",
        "o": [
          "Y = A + B",
          "Y = A·B",
          "Y = (A·B)'",
          "Y = (A+B)'"
        ],
        "a": "A",
        "e": "OR: Y = A + B."
      },
      {
        "q": "Boolean expression for AND gate:",
        "o": [
          "Y = A·B",
          "Y = A + B",
          "Y = (A·B)'",
          "Y = (A+B)'"
        ],
        "a": "A",
        "e": "AND: Y = A·B."
      },
      {
        "q": "Boolean expression for NOT gate:",
        "o": [
          "Y = A'",
          "Y = A",
          "Y = A·A",
          "Y = A + A"
        ],
        "a": "A",
        "e": "NOT: Y = Ā."
      },
      {
        "q": "Boolean expression for XOR gate:",
        "o": [
          "Y = A⊕B = AB' + A'B",
          "Y = AB",
          "Y = A+B",
          "Y = A·B'"
        ],
        "a": "A",
        "e": "XOR = A·B' + A'·B."
      },
      {
        "q": "Boolean expression for XNOR gate:",
        "o": [
          "Y = (A⊕B)' = AB + A'B'",
          "Y = AB",
          "Y = A+B",
          "Y = AB'"
        ],
        "a": "A",
        "e": "XNOR = AB + A'B'."
      },
      {
        "q": "NOR gate is formed by:",
        "o": [
          "OR followed by NOT",
          "AND followed by NOT",
          "NOT followed by OR",
          "NOT followed by AND"
        ],
        "a": "A",
        "e": "NOR = OR + NOT."
      },
      {
        "q": "NAND gate is formed by:",
        "o": [
          "AND followed by NOT",
          "OR followed by NOT",
          "NOT + AND",
          "NOT + OR"
        ],
        "a": "A",
        "e": "NAND = AND + NOT."
      },
      {
        "q": "Which gate is called universal gate?",
        "o": [
          "NAND",
          "AND",
          "OR",
          "XOR"
        ],
        "a": "A",
        "e": "NAND is universal; also NOR."
      },
      {
        "q": "Number of NAND gates needed for NOT gate:",
        "o": [
          "1",
          "2",
          "3",
          "4"
        ],
        "a": "A",
        "e": "1 NAND with both inputs tied = NOT."
      },
      {
        "q": "Number of NAND gates needed for OR gate:",
        "o": [
          "3",
          "1",
          "2",
          "4"
        ],
        "a": "A",
        "e": "3 NAND gates → OR."
      },
      {
        "q": "Truth table of AND: (0,0),(0,1),(1,0),(1,1) →",
        "o": [
          "0,0,0,1",
          "0,1,1,1",
          "0,1,1,0",
          "1,1,1,1"
        ],
        "a": "A",
        "e": "AND output HIGH only when both inputs HIGH."
      },
      {
        "q": "Truth table of OR:",
        "o": [
          "0,1,1,1",
          "0,0,0,1",
          "0,1,1,0",
          "1,1,1,1"
        ],
        "a": "A",
        "e": "OR output HIGH if any input HIGH."
      },
      {
        "q": "Truth table of NOT:",
        "o": [
          "1,0",
          "0,1",
          "0,0",
          "1,1"
        ],
        "a": "A",
        "e": "NOT inverts input."
      },
      {
        "q": "Truth table of XOR:",
        "o": [
          "0,1,1,0",
          "0,0,0,1",
          "0,1,1,1",
          "1,1,1,1"
        ],
        "a": "A",
        "e": "XOR → output HIGH when inputs differ."
      },
      {
        "q": "Truth table of XNOR:",
        "o": [
          "1,0,0,1",
          "0,1,1,0",
          "0,0,0,1",
          "1,1,1,1"
        ],
        "a": "A",
        "e": "XNOR → output HIGH when inputs same."
      },
      {
        "q": "Half adder can be made using:",
        "o": [
          "XOR and AND gates",
          "XOR only",
          "OR only",
          "NOT only"
        ],
        "a": "A",
        "e": "Sum = XOR; Carry = AND."
      },
      {
        "q": "In a half adder, sum =",
        "o": [
          "A⊕B",
          "A·B",
          "A+B",
          "A'B"
        ],
        "a": "A",
        "e": "Sum = XOR of A and B."
      },
      {
        "q": "In a half adder, carry =",
        "o": [
          "A·B",
          "A⊕B",
          "A+B",
          "A'B"
        ],
        "a": "A",
        "e": "Carry = AND of A and B."
      },
      {
        "q": "Logic gate with two inputs A = 0, B = 1. AND output:",
        "o": [
          "0",
          "1",
          "A",
          "B"
        ],
        "a": "A",
        "e": "AND: 0·1 = 0."
      },
      {
        "q": "Logic gate with A = 1, B = 0. OR output:",
        "o": [
          "1",
          "0",
          "A",
          "B"
        ],
        "a": "A",
        "e": "OR: 1+0 = 1."
      },
      {
        "q": "NAND gate with A = 0, B = 0. Output:",
        "o": [
          "1",
          "0",
          "A",
          "B"
        ],
        "a": "A",
        "e": "NAND: (0·0)' = 0' = 1."
      }
    ]
  },
  "ch15": {
    "title": "Ch 15 – Communication Systems",
    "questions": [
      {
        "q": "Communication system consists of:",
        "o": [
          "transmitter, channel, receiver",
          "only transmitter",
          "only receiver",
          "only channel"
        ],
        "a": "A",
        "e": "Three basic blocks: transmitter → channel → receiver."
      },
      {
        "q": "Transducer converts:",
        "o": [
          "one form of energy into another",
          "digital to analog only",
          "analog to digital only",
          "voltage to current"
        ],
        "a": "A",
        "e": "Transducer changes one form of energy to another."
      },
      {
        "q": "A microphone is a:",
        "o": [
          "transducer",
          "amplifier",
          "modulator",
          "antenna"
        ],
        "a": "A",
        "e": "Microphone converts sound → electrical signal."
      },
      {
        "q": "A loudspeaker is a:",
        "o": [
          "transducer",
          "amplifier",
          "modulator",
          "antenna"
        ],
        "a": "A",
        "e": "Loudspeaker converts electrical → sound."
      },
      {
        "q": "The information signal is also called:",
        "o": [
          "baseband signal",
          "carrier signal",
          "modulated signal",
          "noise"
        ],
        "a": "A",
        "e": "Original message signal = baseband signal."
      },
      {
        "q": "Bandwidth of a signal is:",
        "o": [
          "range of frequencies present in signal",
          "amplitude of signal",
          "power of signal",
          "speed of signal"
        ],
        "a": "A",
        "e": "Frequency range of the signal."
      },
      {
        "q": "Bandwidth of a baseband signal for speech is about:",
        "o": [
          "2.8 kHz",
          "20 Hz",
          "20 kHz",
          "1 MHz"
        ],
        "a": "A",
        "e": "Speech: 300 Hz–3 kHz → BW ≈ 2.8 kHz."
      },
      {
        "q": "Audible frequency range for humans:",
        "o": [
          "20 Hz – 20 kHz",
          "20 kHz – 200 kHz",
          "0 – 20 Hz",
          "1 MHz – 1 GHz"
        ],
        "a": "A",
        "e": "Audible: 20 Hz to 20 kHz."
      },
      {
        "q": "Bandwidth of music signal:",
        "o": [
          "20 Hz – 20 kHz",
          "300 Hz – 3 kHz",
          "30 MHz – 300 MHz",
          "1 MHz – 10 MHz"
        ],
        "a": "A",
        "e": "Music: full audible range ~20 kHz."
      },
      {
        "q": "Bandwidth of video signal:",
        "o": [
          "~4.2 MHz",
          "2.8 kHz",
          "20 kHz",
          "300 MHz"
        ],
        "a": "A",
        "e": "Video: ~4.2 MHz."
      },
      {
        "q": "Bandwidth of TV signal:",
        "o": [
          "~6 MHz",
          "~4.2 MHz",
          "~2.8 kHz",
          "~300 MHz"
        ],
        "a": "A",
        "e": "TV signal bandwidth ≈ 6 MHz."
      },
      {
        "q": "Ground wave propagation is used for:",
        "o": [
          "AM radio (medium wave)",
          "TV",
          "FM radio",
          "satellite"
        ],
        "a": "A",
        "e": "Ground wave → AM broadcast (MW)."
      },
      {
        "q": "Ground wave propagation frequency range:",
        "o": [
          "~500 kHz – 2 MHz",
          "~30 MHz – 300 MHz",
          "~1 GHz – 10 GHz",
          "~30 Hz – 300 Hz"
        ],
        "a": "A",
        "e": "Ground wave: 500 kHz–2 MHz."
      },
      {
        "q": "Sky wave propagation uses:",
        "o": [
          "ionospheric reflection",
          "ground reflection",
          "satellite relay",
          "fibre"
        ],
        "a": "A",
        "e": "Sky wave reflects from ionosphere."
      },
      {
        "q": "Sky wave propagation frequency range:",
        "o": [
          "~3 MHz – 30 MHz",
          "~500 kHz – 2 MHz",
          "~30 GHz – 300 GHz",
          "~30 Hz – 300 Hz"
        ],
        "a": "A",
        "e": "Sky waves: HF (3–30 MHz)."
      },
      {
        "q": "Critical frequency in sky wave propagation:",
        "o": [
          "highest frequency reflected by ionosphere at normal incidence",
          "lowest frequency for reflection",
          "frequency of ground wave",
          "frequency of satellite"
        ],
        "a": "A",
        "e": "f_c = 9√N_max."
      },
      {
        "q": "Maximum usable frequency (MUF) is:",
        "o": [
          "f_c/cosθ",
          "f_c × cosθ",
          "f_c × θ",
          "f_c/cos²θ"
        ],
        "a": "A",
        "e": "MUF = f_c / cosθ."
      },
      {
        "q": "Space wave propagation is used for:",
        "o": [
          "VHF, UHF and satellite communication",
          "AM broadcast",
          "long wave",
          "sky wave"
        ],
        "a": "A",
        "e": "Space wave: VHF, UHF, microwave."
      },
      {
        "q": "Space wave propagation frequency range:",
        "o": [
          "above 30 MHz",
          "below 30 kHz",
          "30 Hz – 300 Hz",
          "500 kHz – 2 MHz"
        ],
        "a": "A",
        "e": "Space wave: > 30 MHz."
      },
      {
        "q": "Line-of-sight communication requires:",
        "o": [
          "direct wave path between transmitter and receiver",
          "ground reflection",
          "ionospheric reflection",
          "fibre cable"
        ],
        "a": "A",
        "e": "No obstruction between TX and RX."
      },
      {
        "q": "Maximum range of space wave depends on:",
        "o": [
          "height of antenna",
          "frequency only",
          "power only",
          "receiver type"
        ],
        "a": "A",
        "e": "d = √(2Rh_t) + √(2Rh_r)."
      },
      {
        "q": "Communication satellites are usually:",
        "o": [
          "geostationary",
          "polar",
          "low earth orbit only",
          "sun-synchronous"
        ],
        "a": "A",
        "e": "Geostationary → 24 h period, appears fixed."
      },
      {
        "q": "Time period of a geostationary satellite is:",
        "o": [
          "24 hours",
          "12 hours",
          "90 minutes",
          "48 hours"
        ],
        "a": "A",
        "e": "24 h."
      },
      {
        "q": "Height of geostationary satellite above Earth's surface:",
        "o": [
          "36000 km",
          "3600 km",
          "360 km",
          "36 km"
        ],
        "a": "A",
        "e": "≈ 36000 km."
      },
      {
        "q": "A geostationary satellite orbits above:",
        "o": [
          "equator",
          "poles",
          "tropic of cancer",
          "tropic of capricorn"
        ],
        "a": "A",
        "e": "Equatorial orbit."
      },
      {
        "q": "Number of geostationary satellites required for global coverage:",
        "o": [
          "3",
          "1",
          "2",
          "5"
        ],
        "a": "A",
        "e": "3 satellites 120° apart cover most of Earth."
      },
      {
        "q": "Satellite communication uses:",
        "o": [
          "microwave frequencies",
          "audible frequencies",
          "radio only",
          "ultraviolet"
        ],
        "a": "A",
        "e": "Microwaves (GHz) for satellite links."
      },
      {
        "q": "Uplink in satellite communication:",
        "o": [
          "Earth → satellite",
          "satellite → Earth",
          "satellite → satellite",
          "Earth → Earth"
        ],
        "a": "A",
        "e": "Earth station → satellite (uplink)."
      },
      {
        "q": "Downlink in satellite communication:",
        "o": [
          "satellite → Earth",
          "Earth → satellite",
          "satellite → satellite",
          "Earth → Earth"
        ],
        "a": "A",
        "e": "Satellite → Earth station."
      },
      {
        "q": "Optical fibre communication uses:",
        "o": [
          "infrared or visible light",
          "microwaves",
          "radio waves",
          "sound waves"
        ],
        "a": "A",
        "e": "Carrier is light (IR/visible)."
      },
      {
        "q": "Optical fibre works on:",
        "o": [
          "total internal reflection",
          "refraction",
          "diffraction",
          "reflection"
        ],
        "a": "A",
        "e": "TIR at core-cladding boundary."
      },
      {
        "q": "Optical fibre core has:",
        "o": [
          "higher refractive index than cladding",
          "lower RI than cladding",
          "same RI as cladding",
          "zero RI"
        ],
        "a": "A",
        "e": "Core RI > cladding RI."
      },
      {
        "q": "Optical fibre advantages include:",
        "o": [
          "large bandwidth and low loss",
          "high loss",
          "low bandwidth",
          "only short distance"
        ],
        "a": "A",
        "e": "High bandwidth, low attenuation, EMI-free."
      },
      {
        "q": "Attenuation in optical fibre is measured in:",
        "o": [
          "dB/km",
          "dB/m",
          "dB",
          "dBm"
        ],
        "a": "A",
        "e": "dB/km."
      },
      {
        "q": "Modulation is needed because:",
        "o": [
          "low-frequency signals cannot be transmitted efficiently over long distances",
          "all signals need to be digitized",
          "it increases noise",
          "signals are already strong"
        ],
        "a": "A",
        "e": "Modulation mixes signal with high-freq carrier."
      },
      {
        "q": "Modulation helps in:",
        "o": [
          "reducing antenna size and efficient transmission",
          "increasing noise",
          "reducing bandwidth",
          "blocking signal"
        ],
        "a": "A",
        "e": "Small antenna, efficient transmission."
      },
      {
        "q": "Types of modulation:",
        "o": [
          "AM, FM, PM",
          "AM and FM only",
          "FM and PM only",
          "analog and digital only"
        ],
        "a": "A",
        "e": "Amplitude, frequency, phase modulation."
      },
      {
        "q": "In amplitude modulation (AM):",
        "o": [
          "amplitude of carrier varies with signal",
          "frequency of carrier varies",
          "phase of carrier varies",
          "carrier is switched off"
        ],
        "a": "A",
        "e": "AM → amplitude varies."
      },
      {
        "q": "In frequency modulation (FM):",
        "o": [
          "frequency of carrier varies with signal",
          "amplitude of carrier varies",
          "phase of carrier varies",
          "carrier is off"
        ],
        "a": "A",
        "e": "FM → frequency varies."
      },
      {
        "q": "In phase modulation (PM):",
        "o": [
          "phase of carrier varies with signal",
          "amplitude varies",
          "frequency varies",
          "carrier constant"
        ],
        "a": "A",
        "e": "PM → phase varies."
      },
      {
        "q": "Modulation index of AM is:",
        "o": [
          "μ = A_m/A_c",
          "μ = A_c/A_m",
          "μ = A_m × A_c",
          "μ = A_m + A_c"
        ],
        "a": "A",
        "e": "μ = A_m/A_c (mod amplitude / carrier amplitude)."
      },
      {
        "q": "For AM, modulation index range is:",
        "o": [
          "0 ≤ μ ≤ 1",
          "0 ≤ μ ≤ ∞",
          "μ ≥ 1",
          "μ < 0"
        ],
        "a": "A",
        "e": "Practical AM: 0 to 1."
      },
      {
        "q": "If μ > 1 in AM:",
        "o": [
          "over-modulation → distortion",
          "signal becomes perfect",
          "no change",
          "noise disappears"
        ],
        "a": "A",
        "e": "Over-modulation causes distortion."
      },
      {
        "q": "Maximum amplitude A_max of AM wave:",
        "o": [
          "A_c + A_m",
          "A_c − A_m",
          "A_c × A_m",
          "A_c/A_m"
        ],
        "a": "A",
        "e": "A_max = A_c + A_m."
      },
      {
        "q": "Minimum amplitude A_min of AM wave:",
        "o": [
          "A_c − A_m",
          "A_c + A_m",
          "A_c × A_m",
          "A_c/A_m"
        ],
        "a": "A",
        "e": "A_min = A_c − A_m."
      },
      {
        "q": "Modulation index from A_max, A_min:",
        "o": [
          "μ = (A_max − A_min)/(A_max + A_min)",
          "μ = (A_max + A_min)/(A_max − A_min)",
          "μ = A_max/A_min",
          "μ = A_max·A_min"
        ],
        "a": "A",
        "e": "μ = (A_max − A_min)/(A_max + A_min)."
      },
      {
        "q": "If A_max = 12 V, A_min = 4 V. μ =",
        "o": [
          "0.5",
          "1",
          "0.33",
          "0.75"
        ],
        "a": "A",
        "e": "μ = (12−4)/(12+4) = 8/16 = 0.5."
      },
      {
        "q": "If A_max = 10 V, A_min = 2 V. μ =",
        "o": [
          "0.67",
          "0.5",
          "0.33",
          "1"
        ],
        "a": "A",
        "e": "μ = 8/12 ≈ 0.67."
      },
      {
        "q": "AM bandwidth is:",
        "o": [
          "2f_m",
          "f_m",
          "f_m/2",
          "4f_m"
        ],
        "a": "A",
        "e": "BW = 2 × signal frequency."
      },
      {
        "q": "Sidebands in AM:",
        "o": [
          "upper and lower sidebands",
          "only upper",
          "only lower",
          "no sidebands"
        ],
        "a": "A",
        "e": "USB (f_c + f_m) and LSB (f_c − f_m)."
      },
      {
        "q": "Carrier frequency in AM is:",
        "o": [
          "f_c (constant)",
          "varies",
          "removed",
          "doubled"
        ],
        "a": "A",
        "e": "Carrier frequency remains constant in AM."
      },
      {
        "q": "Upper sideband frequency in AM:",
        "o": [
          "f_c + f_m",
          "f_c − f_m",
          "f_c",
          "f_m"
        ],
        "a": "A",
        "e": "USB = f_c + f_m."
      },
      {
        "q": "Lower sideband frequency in AM:",
        "o": [
          "f_c − f_m",
          "f_c + f_m",
          "f_c",
          "f_m"
        ],
        "a": "A",
        "e": "LSB = f_c − f_m."
      },
      {
        "q": "AM signal contains:",
        "o": [
          "carrier, USB and LSB",
          "only carrier",
          "only USB",
          "only LSB"
        ],
        "a": "A",
        "e": "Carrier + two sidebands."
      },
      {
        "q": "Power in AM wave is:",
        "o": [
          "P_c(1 + μ²/2)",
          "P_c",
          "P_c·μ",
          "P_c/μ"
        ],
        "a": "A",
        "e": "P_total = P_c(1 + μ²/2)."
      },
      {
        "q": "If μ = 1 in AM, total power equals:",
        "o": [
          "1.5 P_c",
          "P_c",
          "2 P_c",
          "0.5 P_c"
        ],
        "a": "A",
        "e": "P_total = P_c(1 + 0.5) = 1.5 P_c."
      },
      {
        "q": "AM is used in:",
        "o": [
          "medium wave radio broadcast",
          "TV video only",
          "fibre optics",
          "satellite only"
        ],
        "a": "A",
        "e": "AM radio broadcast."
      },
      {
        "q": "FM stands for:",
        "o": [
          "Frequency Modulation",
          "Frequency Multiplier",
          "Fast Modulation",
          "Fixed Modulation"
        ],
        "a": "A",
        "e": "FM = Frequency Modulation."
      },
      {
        "q": "FM frequency range in India:",
        "o": [
          "88–108 MHz",
          "530–1600 kHz",
          "30–300 MHz",
          "1–10 GHz"
        ],
        "a": "A",
        "e": "FM radio: 88–108 MHz."
      },
      {
        "q": "FM is preferred over AM because:",
        "o": [
          "less noise",
          "more noise",
          "smaller bandwidth",
          "longer range"
        ],
        "a": "A",
        "e": "FM → noise immunity high."
      },
      {
        "q": "FM bandwidth is:",
        "o": [
          "~200 kHz",
          "~10 kHz",
          "~2 MHz",
          "~30 MHz"
        ],
        "a": "A",
        "e": "FM channel bandwidth ≈ 200 kHz."
      },
      {
        "q": "Frequency deviation in FM:",
        "o": [
          "varies with signal amplitude",
          "constant",
          "zero",
          "varies with signal frequency"
        ],
        "a": "A",
        "e": "Δf ∝ signal amplitude."
      },
      {
        "q": "Modulation index of FM is:",
        "o": [
          "Δf/f_m",
          "f_m/Δf",
          "Δf × f_m",
          "Δf + f_m"
        ],
        "a": "A",
        "e": "β = Δf/f_m."
      },
      {
        "q": "Modulation is done at:",
        "o": [
          "transmitter",
          "receiver",
          "channel",
          "antenna only"
        ],
        "a": "A",
        "e": "Transmitter performs modulation."
      },
      {
        "q": "Demodulation is done at:",
        "o": [
          "receiver",
          "transmitter",
          "channel",
          "satellite"
        ],
        "a": "A",
        "e": "Receiver extracts original signal."
      },
      {
        "q": "Demodulation is also called:",
        "o": [
          "detection",
          "modulation",
          "amplification",
          "filtering"
        ],
        "a": "A",
        "e": "Detection = demodulation."
      },
      {
        "q": "Modem performs:",
        "o": [
          "modulation and demodulation",
          "only modulation",
          "only demodulation",
          "amplification"
        ],
        "a": "A",
        "e": "MOdulator + DEModulator."
      },
      {
        "q": "A repeater is used to:",
        "o": [
          "amplify and regenerate signal",
          "modulate only",
          "demodulate only",
          "block signal"
        ],
        "a": "A",
        "e": "Repeater amplifies/regenerates → extends range."
      },
      {
        "q": "Noise in communication refers to:",
        "o": [
          "unwanted signal",
          "wanted signal",
          "modulated signal",
          "carrier"
        ],
        "a": "A",
        "e": "Unwanted disturbances."
      },
      {
        "q": "Signal-to-noise ratio (SNR) is:",
        "o": [
          "signal power / noise power",
          "noise/signal",
          "signal × noise",
          "signal + noise"
        ],
        "a": "A",
        "e": "SNR = P_s/P_n; higher SNR → better quality."
      },
      {
        "q": "Analog signal is:",
        "o": [
          "continuous in time and amplitude",
          "discrete",
          "binary only",
          "digital only"
        ],
        "a": "A",
        "e": "Analog → continuous."
      },
      {
        "q": "Digital signal is:",
        "o": [
          "discrete (0 and 1)",
          "continuous",
          "analog only",
          "sinusoidal"
        ],
        "a": "A",
        "e": "Digital → discrete levels (binary)."
      },
      {
        "q": "Analog-to-digital conversion requires:",
        "o": [
          "sampling and quantization",
          "only amplification",
          "only modulation",
          "only filtering"
        ],
        "a": "A",
        "e": "Sampling → quantization → encoding."
      },
      {
        "q": "Sampling theorem: sampling frequency ≥",
        "o": [
          "2 × highest signal frequency",
          "highest signal frequency",
          "half signal frequency",
          "10 × signal frequency"
        ],
        "a": "A",
        "e": "Nyquist: f_s ≥ 2f_max."
      },
      {
        "q": "Nyquist rate is:",
        "o": [
          "2 × highest frequency",
          "highest frequency",
          "4 × highest frequency",
          "half the frequency"
        ],
        "a": "A",
        "e": "Nyquist rate = 2f_max."
      },
      {
        "q": "Fax stands for:",
        "o": [
          "Facsimile Telegraphy",
          "Fast Access Transmission",
          "Full Access Transfer",
          "File Access Transfer"
        ],
        "a": "A",
        "e": "FAX = Facsimile."
      },
      {
        "q": "FAX transmits:",
        "o": [
          "images of documents",
          "only sound",
          "only video",
          "only text"
        ],
        "a": "A",
        "e": "Scans document and transmits image."
      },
      {
        "q": "Internet is a:",
        "o": [
          "global network of networks",
          "single computer",
          "radio station",
          "satellite only"
        ],
        "a": "A",
        "e": "Network of interconnected networks."
      },
      {
        "q": "WWW was invented by:",
        "o": [
          "Tim Berners-Lee",
          "John Logie Baird",
          "Marconi",
          "Graham Bell"
        ],
        "a": "A",
        "e": "Tim Berners-Lee (1989)."
      },
      {
        "q": "Email stands for:",
        "o": [
          "Electronic mail",
          "Extended mail",
          "Extra mail",
          "Express mail"
        ],
        "a": "A",
        "e": "Electronic mail."
      },
      {
        "q": "Remote sensing uses:",
        "o": [
          "satellites to gather information about Earth",
          "only ground stations",
          "fibre cables",
          "microwaves only"
        ],
        "a": "A",
        "e": "Satellites collect data remotely."
      },
      {
        "q": "GPS stands for:",
        "o": [
          "Global Positioning System",
          "Global Power System",
          "General Positioning System",
          "Global Phone System"
        ],
        "a": "A",
        "e": "Global Positioning System."
      },
      {
        "q": "GPS uses:",
        "o": [
          "satellites to determine location",
          "radio towers only",
          "fibre optics",
          "microwave ovens"
        ],
        "a": "A",
        "e": "Satellite-based navigation."
      },
      {
        "q": "Fibre optic communication uses:",
        "o": [
          "light as carrier",
          "radio waves",
          "microwaves only",
          "sound"
        ],
        "a": "A",
        "e": "Light carrier."
      },
      {
        "q": "Infrared remote control uses:",
        "o": [
          "IR radiation",
          "visible light",
          "UV",
          "microwaves"
        ],
        "a": "A",
        "e": "IR remote."
      },
      {
        "q": "Bluetooth uses:",
        "o": [
          "UHF radio waves",
          "infrared",
          "visible light",
          "microwaves"
        ],
        "a": "A",
        "e": "Bluetooth → 2.4 GHz UHF."
      },
      {
        "q": "Wi-Fi uses:",
        "o": [
          "radio waves (2.4/5 GHz)",
          "infrared",
          "visible light",
          "microwaves only"
        ],
        "a": "A",
        "e": "Wi-Fi: 2.4 GHz / 5 GHz."
      },
      {
        "q": "Mobile communication uses:",
        "o": [
          "microwave/UHF radio waves",
          "sound waves",
          "UV light",
          "infrared"
        ],
        "a": "A",
        "e": "Mobile → UHF/microwave."
      },
      {
        "q": "Cellular network is based on:",
        "o": [
          "dividing area into cells with base stations",
          "single large transmitter",
          "satellite only",
          "fibre only"
        ],
        "a": "A",
        "e": "Cells with frequency reuse."
      },
      {
        "q": "The unit of bandwidth is:",
        "o": [
          "hertz (Hz)",
          "watt",
          "ampere",
          "volt"
        ],
        "a": "A",
        "e": "Bandwidth in Hz."
      },
      {
        "q": "The bandwidth of a signal in communication is:",
        "o": [
          "difference between highest and lowest frequency",
          "sum of frequencies",
          "product of frequencies",
          "average frequency"
        ],
        "a": "A",
        "e": "BW = f_high − f_low."
      },
      {
        "q": "Attenuation means:",
        "o": [
          "loss of signal strength during transmission",
          "amplification",
          "modulation",
          "distortion only"
        ],
        "a": "A",
        "e": "Signal loses strength → attenuation."
      },
      {
        "q": "Amplification means:",
        "o": [
          "increasing signal strength",
          "decreasing signal strength",
          "filtering",
          "modulating"
        ],
        "a": "A",
        "e": "Amplifier increases amplitude."
      },
      {
        "q": "Frequency translation/mixing involves:",
        "o": [
          "shifting signal to different frequency",
          "amplifying only",
          "filtering only",
          "modulating only"
        ],
        "a": "A",
        "e": "Mixer shifts frequency band."
      },
      {
        "q": "In a radio receiver, tuning is achieved by:",
        "o": [
          "LC resonant circuit",
          "battery",
          "speaker",
          "antenna only"
        ],
        "a": "A",
        "e": "LC circuit selects carrier frequency."
      },
      {
        "q": "A transistor in a receiver is used as:",
        "o": [
          "amplifier",
          "modulator",
          "antenna",
          "switch"
        ],
        "a": "A",
        "e": "Amplifier in receiver."
      },
      {
        "q": "The function of antenna in communication is:",
        "o": [
          "radiating or receiving EM waves",
          "generating sound",
          "amplifying",
          "modulating"
        ],
        "a": "A",
        "e": "Antenna → EM wave transmitter/receiver."
      },
      {
        "q": "Antenna length is typically:",
        "o": [
          "λ/4 or λ/2",
          "λ²",
          "10λ",
          "100λ"
        ],
        "a": "A",
        "e": "Resonant antennas: λ/4 or λ/2."
      },
      {
        "q": "Ground wave propagation works best at:",
        "o": [
          "low to medium frequency",
          "very high frequency",
          "microwave",
          "optical"
        ],
        "a": "A",
        "e": "Ground wave → MF."
      },
      {
        "q": "Sky wave propagation is NOT useful for:",
        "o": [
          "frequencies above ~30 MHz",
          "frequencies below 30 MHz",
          "night-time transmission",
          "medium wave"
        ],
        "a": "A",
        "e": "Above 30 MHz → passes through ionosphere."
      }
    ]
  }
};
