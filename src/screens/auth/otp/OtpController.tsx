import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {postApiData, setAuthorizationToken} from '@smartsalon/utils/services';
import {useSelector} from 'react-redux';

const OtpController = ({children}: EnterOtpProps) => {
  const navigation = useNavigation();
  const loginphoneNumber = useSelector(
    store => store?.authReducer?.userData?.phoneNumber,
  );
  console.log('loginphoneNumber', loginphoneNumber);
  const [otp, setOtp] = useState('');
  //   const { userProfile, error } = useAppSelector(
  //     (store: any) => store.authReducer,
  //   );
  //   const { loading } = useAppSelector((store: any) => store.authReducer);
  //   const dispatch = useDispatch();
  //   const { mobileNo } = userProfile;
  const onEnterotp = (text: string) => {
    setOtp(text);
    // dispatch(setError(''));
  };
  const handleVerify = async () => {
    // navigation.navigate("MyTabs")
    const data = {
      otp:+otp,
      phoneNumber:loginphoneNumber,
    };
    // authActions(data)
    if (otp) {
      postApiData(
        '/user/login',
        data,
        (res: any) => {
         
          if (res) {
            navigation.navigate('DrawerNavigation');
            console.log('getotp', res);
            setAuthorizationToken(res)
          }
        },
        (error: any) => {
          console.log('otpverification', error);
        },
      );
    }

    // let data = new FormData();
    // data.append('mobile', mobileNo);
    // data.append('otp', otp);d

    try {
      //   dispatch(verify(data));
    } catch (error) {
      //   showSnackbar(error.meaasge);
    }
  };
  return children(otp, onEnterotp, handleVerify);
};

export default OtpController;
