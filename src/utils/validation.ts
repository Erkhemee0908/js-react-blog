function lengthRules(label: string, min: number, max: number) {
  return {
    minLength: {
      value: min,
      message: `${label} must be at least ${min} characters`,
    },
    maxLength: {
      value: max,
      message: `${label} must be at most ${max} characters`,
    },
  };
}

export const usernameRules = {
  required: 'Username is required',
  ...lengthRules('Username', 3, 20),
};

export const emailRules = {
  required: 'Email is required',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Enter a valid email address',
  },
};

export const passwordLength = lengthRules('Password', 6, 40);

export const requiredText = (label: string) => ({
  validate: (value: string) => value.trim() !== '' || `${label} is required`,
});
