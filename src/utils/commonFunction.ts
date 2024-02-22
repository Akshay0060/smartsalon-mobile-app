const login=()=>{
    return(
        console.log("firstsalon")
    )
}
export default login;

import { Alert, Linking } from 'react-native';
import Snackbar from 'react-native-snackbar';

import ImagePicker from 'react-native-image-crop-picker';
import { COLORS } from '@smartsalon/themes/colors';
// import { COLORS } from '@courier/themes/colors';
// import { $http } from '@courier/api/services/apiServices';

const showSnackbar = (title: string, color?: string) => {
  if (title !== '' && title !== undefined && title !== null) {
    Snackbar.show({
      text: title,
      duration: 2000,
      numberOfLines: 3,
      textColor: COLORS.WHITE,
      backgroundColor: color ? color : COLORS.RUBY_RED,
      // fontFamily: fontFamily.HelveticaBold,
      action: {
        text: 'Close',
        textColor: COLORS.WHITE,
        onPress: () => {
          Snackbar.dismiss();
        },
      },
    });
  }
};

const removeEmojis = (string: string) => {
  // emoji regex from the emoji-regex library
  const regex =
    /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;

  return string?.replace(regex, '');
};

const dropFormatNumber = (num: string, mobileNo: string) => {
  return num.match(/\d/g)?.join('') ?? mobileNo; // returns all digit character
};

const phoneNumberformatter = (mobileNo: string, number: string) => {
  let maskedNumber = '';
  if (dropFormatNumber(mobileNo, number).length <= 17) {
    let cleanedNumber = '' + mobileNo.replace(/^\+1|\D/g, '');
    for (let i = 0; i < cleanedNumber.length; i++) {
      if (i === 0) {
        maskedNumber = '+1 (';
      } else if (i === 3) {
        maskedNumber = maskedNumber + ') ';
      } else if (i === 6) {
        maskedNumber = maskedNumber + '-';
      }
      maskedNumber = maskedNumber + cleanedNumber[i];
    }
  }
  return maskedNumber;
};

// const setAuthorizationToken = (token: string) => {
//   if (token) {
//     $http.defaults.headers.Authorization = `Bearer ${token}`;
//   }
// };

/**
 *
 * @param onSucess
 * @param onFailure
 */
const imagepickerdetails: any = {
  width: 300,
  height: 300,
  cropping: true,
  mediaType: 'photo',
  showCropFrame: true,
  showCropGuidelines: false,
  freeStyleCropEnabled: true,
  cropperToolbarColor: COLORS.WHITE,
  cropperStatusBarColor: COLORS.BLACK,
  cropperActiveWidgetColor: COLORS.BLACK,
  cropperToolbarWidgetColor: COLORS.BLACK,
};
// async function galleryPick() {
//   try {
//     const result: any = await ImagePicker.openPicker(imagepickerdetails);
//     console.log('inside galleryPick');
//     const parts = result.path.split('/');
//     const fileName = parts[parts.length - 1];
//     const imageDetails = {
//       name: fileName,
//       path: result.path,
//       type: result.mime,
//     };
//     return imageDetails;
//   } catch (error: { message: string }) {
//     if (error?.message === 'User did not grant library permission.') {
//       Alert.alert(
//         'Gallery Permission Denied!',
//         'Please Allow Gallery Permission',
//         [
//           {
//             text: 'Cancel',
//             onPress: () => null,
//             style: 'cancel',
//           },
//           { text: 'Setting', onPress: () => Linking.openSettings() },
//         ],
//         { cancelable: true },
//       );
//       return error?.message;
//     }
//   }
// }

// async function OpenCamera() {
//   try {
//     const result: any = await ImagePicker.openCamera(imagepickerdetails);
//     const parts = result.path.split('/');
//     const fileName = parts[parts.length - 1];
//     const imageDetails = {
//       name: fileName,
//       path: result?.path,
//       type: result?.mime,
//     };
//     return imageDetails;
//   } catch (error: any) {
//     if (error.message === 'User did not grant camera permission.') {
//       Alert.alert(
//         'Camera Permission Denied!',
//         'Please Allow Camera Permission',
//         [
//           { text: 'Cancel', onPress: () => null, style: 'cancel' },
//           { text: 'Setting', onPress: () => Linking.openSettings() },
//         ],
//         { cancelable: true },
//       );
//       return error?.message;
//     }
//   }
// }

// const removeEmptyFields = (data: any) => {
//   for (const key in data) {
//     const value = data[key];
//     if (typeof value === 'string' && value.trim() === '') {
//       if (key === 'bio') {
//         break;
//       }
//       delete data[key];
//     }
//     if (Array.isArray(value) && value.length === 0) {
//       delete data[key];
//     }
//   }
//   return data;
// };
const calculateTotalMrp = (ProductItem:any) => {
  return ProductItem.reduce((acc:any, item:any) => {
    return acc + (item.mrp * item.quantity);
  }, 0);
}
const calculateTotalPrice=(ProductItem:any)=>{
  return ProductItem.reduce((acc:any, item:any)=>{
    return acc + (item.price * item.quantity);
  },0)
}


export {
  // OpenCamera,
  // galleryPick,
  showSnackbar,
  removeEmojis,
  dropFormatNumber,
  calculateTotalMrp,
  calculateTotalPrice
  // phoneNumberformatter,
  // setAuthorizationToken,
  // removeEmptyFields,
};