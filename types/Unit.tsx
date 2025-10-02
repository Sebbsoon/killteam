import { Weapon } from "./Weapon"

export type Unit = {
    id: number,
    title: string,
    apl?: number,
    move?: number,
    save: number,
    wounds: number,
    weapons: Weapon[]
    abilities?: string[]

}