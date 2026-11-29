import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Sans ça, un appareil qui rame au chargement retarde l'arrivée du portrait et du titre :
// mieux vaut une intro un peu saccadée qu'un contenu qui se fait attendre.
gsap.ticker.lagSmoothing(0);

/** Toutes les animations vivent sous cette requête : « réduire les animations » laisse la page fixe et lisible. */
export const AVEC_MOUVEMENT = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
