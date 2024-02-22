// Define an interface for the children prop
interface LoginControllerProps {
  children: (
    details: {
      email: string;
      password: string;
      showPassword: boolean;
    },
    onEnterEmail: (text: string) => void,
    onEnterPassword: (text: string) => void,
    handleSubmit: () => void,
    onEyePress: () => void,
    onForgotPasswordPress: () => void,
  ) => React.ReactNode;
}
