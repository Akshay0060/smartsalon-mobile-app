interface EnterOtpProps {
    children: (
      otp: string,
      onEnterotp: (text: string) => void,
      handleVerify: () => void,
      loading: boolean,
      error: string,
    ) => React.ReactNode;
  }
  