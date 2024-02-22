import { KeyboardType, ViewStyle } from 'react-native';

interface OTPTextViewProps {
  tintColor?: string;
  inputType?: string;
  containerStyle?: ViewStyle;
  textInputStyle?: any;
  defaultValue?: string;
  offTintColor?: string;
  borderRadius?: number;
  inputCount: number | 0;
  keyboardType: KeyboardType;
  inputCellLength: number | 1;
  handleTextChange: (text: string) => void;
}

type TimerPropsType = {
  timer: number;
  data?: {};
  message: string | '';
};
