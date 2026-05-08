export type RootStackParamList = {
  Home: undefined;
  Details: {
    ideaId: string;
  };
};

export const routes = {
  home: 'Home',
  details: 'Details'
} as const;
