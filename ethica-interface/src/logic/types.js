/** Colour and glossary lemma of each node type. */
export const TYPES = {
  Pars: { color: "#2c3e50" },
  Sectio: { color: "#5b6b7a" },
  Definitio: { color: "#29708d", lemma: "definitio" },
  Explicatio: { color: "#5f8a4f", lemma: "explicatio" },
  Axioma: { color: "#2d8a82", lemma: "axioma" },
  Postulatum: { color: "#8a7f1c", lemma: "postulatum" },
  Propositio: { color: "#b8322a", lemma: "propositio" },
  Demonstratio: { color: "#b8592c", lemma: "demonstratio" },
  Aliter: { color: "#c9471f", lemma: "aliter" },
  Corollarium: { color: "#1f8a5a", lemma: "corollarium" },
  Scholium: { color: "#6655ad", lemma: "scholium" },
  Lemma: { color: "#b0475d", lemma: "lemma" },
  Caput: { color: "#82654d", lemma: "caput" },
  Finis: { color: "#4a68b0" },
};

/** Types whose text is short and stated in full even when folded. */
export const ENUNCIATIONS = new Set(["Definitio", "Axioma", "Postulatum", "Propositio", "Lemma", "Corollarium", "Caput"]);

/** Types the reader can hide to see the bare chain of propositions. */
export const DEPENDENT_TYPES = ["Explicatio", "Demonstratio", "Aliter", "Corollarium", "Scholium"];
