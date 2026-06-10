import type { EquationDefinition } from "../types";

export const EQUATIONS: EquationDefinition[] = [
  { id: "identity", name: "Identity", formula: "f(x) = x", description: "The simplest faithful map.", rarity: "Common", insightRequired: 10 },
  { id: "quadratic", name: "Quadratic", formula: "f(x) = x²", description: "Curvature enters the library.", rarity: "Common", insightRequired: 500, nodeRequired: "calculus1" },
  { id: "euler", name: "Euler's Identity", formula: "eⁱπ + 1 = 0", description: "Five constants, one perfect relation.", rarity: "Rare", insightRequired: 5000, nodeRequired: "complexAnalysis" },
  { id: "bayes", name: "Bayes' Theorem", formula: "P(A|B) = P(B|A)P(A)/P(B)", description: "Belief updated by evidence.", rarity: "Uncommon", insightRequired: 12000, nodeRequired: "probability" },
  { id: "fourier", name: "Fourier Transform", formula: "F(ξ) = ∫ f(x)e⁻²πⁱˣξ dx", description: "Every signal becomes a spectrum.", rarity: "Rare", insightRequired: 80000, nodeRequired: "differentialEquations" },
  { id: "gauss", name: "Gaussian Integral", formula: "∫ e⁻ˣ² dx = √π", description: "An area that appears everywhere.", rarity: "Uncommon", insightRequired: 200000, nodeRequired: "realAnalysis" },
  { id: "noether", name: "Noether's Theorem", formula: "symmetry ⇔ conservation", description: "Every symmetry conceals a conserved quantity.", rarity: "Rare", insightRequired: 1e6, nodeRequired: "abstractAlgebra", papersRequired: 1 },
  { id: "cauchy", name: "Cauchy Integral", formula: "f(a) = 1/(2πi) ∮ f(z)/(z-a) dz", description: "A contour knows everything inside it.", rarity: "Rare", insightRequired: 1e7, nodeRequired: "complexAnalysis" },
  { id: "heat", name: "Heat Equation", formula: "∂u/∂t = α∇²u", description: "Diffusion written as destiny.", rarity: "Uncommon", insightRequired: 5e7, nodeRequired: "differentialEquations" },
  { id: "riemann", name: "Riemann Zeta Function", formula: "ζ(s) = Σ n⁻ˢ", description: "The primes whisper through analysis.", rarity: "Legendary", insightRequired: 1e9, nodeRequired: "algebraicGeometry", papersRequired: 3 },
  { id: "navier", name: "Navier–Stokes", formula: "ρ(Du/Dt) = −∇p + μ∇²u + f", description: "The motion of fluids, barely contained.", rarity: "Legendary", insightRequired: 1e11, nodeRequired: "chaosTheory", papersRequired: 5 },
  { id: "schrodinger", name: "Schrödinger Equation", formula: "iℏ ∂ψ/∂t = Ĥψ", description: "A wavefunction evolves.", rarity: "Legendary", insightRequired: 1e13, nodeRequired: "functionalAnalysis", fieldsRequired: 1 },
  { id: "yangmills", name: "Yang–Mills Action", formula: "S = −¼ ∫ FᵃμνFᵃμν d⁴x", description: "Geometry becomes force.", rarity: "Legendary", insightRequired: 1e15, fieldsRequired: 1 },
  { id: "poincare", name: "Poincaré Conjecture", formula: "π₁(M) = 0 ⇒ M ≅ S³", description: "A legendary shape, finally understood.", rarity: "Legendary", insightRequired: 1e18, nodeRequired: "topology", fieldsRequired: 2 },
  { id: "mandelbrot", name: "Mandelbrot Iteration", formula: "zₙ₊₁ = zₙ² + c", description: "Infinite complexity from one recurrence.", rarity: "Rare", insightRequired: 1e20, nodeRequired: "chaosTheory", fieldsRequired: 2 },
  { id: "lagrangian", name: "Euler–Lagrange", formula: "d/dt(∂L/∂q̇) − ∂L/∂q = 0", description: "Nature follows an extremum.", rarity: "Rare", insightRequired: 1e22, nodeRequired: "optimization", fieldsRequired: 3 },
  { id: "golden-ratio", name: "Golden Ratio", formula: "φ = (1 + √5) / 2", description: "A rare proportion earned under scarce funding.", rarity: "Rare", insightRequired: Number.MAX_VALUE },
  { id: "ramanujan", name: "Ramanujan's Series", formula: "1/π = (2√2/9801) Σ (4k)!(1103+26390k)/(k!)⁴396⁴ᵏ", description: "An astonishing convergence found through adversity.", rarity: "Legendary", insightRequired: Number.MAX_VALUE },
  { id: "godel", name: "Gödel Sentence", formula: "G ↔ ¬Prov(⌜G⌝)", description: "A system discovers the edge of what it can prove.", rarity: "Legendary", insightRequired: Number.MAX_VALUE },
];
