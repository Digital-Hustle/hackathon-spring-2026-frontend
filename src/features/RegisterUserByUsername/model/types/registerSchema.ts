export type RegisterByUsernameParams = {
  username: string;
  password: string;
  passwordConfirmation: string;
};

export type RegisterResponse = {
  id: string;
  username: string;
  isActive: boolean;
};
