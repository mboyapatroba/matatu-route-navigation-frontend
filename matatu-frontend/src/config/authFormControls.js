// Form controls configuration for auth pages

export const registerFormControls = [
  {
    id: "username",
    label: "Username",
    placeholder: "Enter your username",
    componentType: "input",
    type: "text",
    validation: {
      required: "Username is required",
      minLength: {
        value: 3,
        message: "Username must be at least 3 characters",
      },
      maxLength: {
        value: 50,
        message: "Username must be at most 50 characters",
      },
    },
  },
  {
    id: "email",
    label: "Email Address",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
    validation: {
      required: "Email is required",
      pattern: {
        value: /^\S+@\S+\.\S+$/,
        message: "Please enter a valid email",
      },
    },
  },
  {
    id: "password",
    label: "Password",
    placeholder: "Create a password",
    componentType: "input",
    type: "password",
    validation: {
      required: "Password is required",
      minLength: {
        value: 6,
        message: "Password must be at least 6 characters",
      },
    },
  },
  {
    id: "role",
    label: "Account Type",
    placeholder: "Select your role",
    componentType: "select",
    type: "select",
    validation: {},
    options: [
      { id: "user", label: "Normal User" },
      { id: "admin", label: "Administrator" },
    ],
  },
];

export const loginFormControls = [
  {
    id: "email",
    label: "Email Address",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
    validation: {
      required: "Email is required",
      pattern: {
        value: /^\S+@\S+\.\S+$/,
        message: "Please enter a valid email",
      },
    },
  },
  {
    id: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
    validation: {
      required: "Password is required",
      minLength: {
        value: 6,
        message: "Password must be at least 6 characters",
      },
    },
  },
];
