/** Colour of each node type. */
export const TYPES = {
  Pars: { color: "#2c3e50" },
  Sectio: { color: "#5b6b7a" },
  Definitio: { color: "#29708d" },
  Explicatio: { color: "#5f8a4f" },
  Axioma: { color: "#2d8a82" },
  Postulatum: { color: "#8a7f1c" },
  Propositio: { color: "#b8322a" },
  Demonstratio: { color: "#b8592c" },
  Aliter: { color: "#c9471f" },
  Corollarium: { color: "#1f8a5a" },
  Scholium: { color: "#6655ad" },
  Lemma: { color: "#b0475d" },
  Caput: { color: "#82654d" },
  Finis: { color: "#4a68b0" },
};

/** Types whose text is short and stated in full even when folded. */
export const ENUNCIATIONS = new Set(["Definitio", "Axioma", "Postulatum", "Propositio", "Lemma", "Corollarium", "Caput"]);

/** Types the reader can hide to see the bare chain of propositions. */
export const DEPENDENT_TYPES = ["Explicatio", "Demonstratio", "Aliter", "Corollarium", "Scholium"];
