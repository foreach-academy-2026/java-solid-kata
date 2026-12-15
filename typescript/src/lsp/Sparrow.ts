import { Bird } from "./Bird.js";
import type { Flyable } from "./Flyable.js";

// Stratégie comportementale pour les oiseaux capables de voler.
export class Sparrow extends Bird implements Flyable {
  fly(): string {
    return "flap";
  }
}
