
export type Source='provider'|'manual'|'estimated'|'demo'|'unavailable';
export type Kpi={label:string;value:string;sub:string;delta?:string;tone?:'green'|'amber'|'red'|'slate';source:Source;freshness:string};
export type Alert={id:string;severity:'critical'|'warning'|'info';title:string;detail:string;age:string;acknowledged?:boolean;source:Source};
export type Expense={id:string;provider:string;plan:string;amount:number;currency:string;allowance:string;usedPct:number;renewal:string;source:Source};
