export type modifier = "Alt"|"Control"|"Shift";
export type button = "left"|"right"|"middle";
export interface FillOptions{
force: boolean,
noWaitAfter: boolean,
timeout: number,

}
export interface ClickOptions extends FillOptions{
    delay: number;
    clickCount: number;
    

}

export const defaultFillOptions: FillOptions={

    force: true,
    noWaitAfter: true,
    timeout: 60000,

}