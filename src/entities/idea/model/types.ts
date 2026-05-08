export type Idea = {
  id: string;
  title: string;
  description: string;
  status: 'draft' | 'active' | 'done';
};
