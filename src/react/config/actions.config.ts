import actionsData from "@/assets/actions.json";

export type OutcomeOption = {
  id: string;
  label: string;
};

export type OutcomeGroup = {
  id: string;
  label: string;
  options: OutcomeOption[];
};

export type Action = {
  id: string;
  label: string;
  outcomeGroups: OutcomeGroup[];
};

export const ACTIONS: Action[] = actionsData as Action[];
