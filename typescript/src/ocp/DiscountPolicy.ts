/** Contrat commun : une politique de remise par type de client. */
export interface DiscountPolicy {
  apply(amount: number): number;
}
