import { FONTS } from '@smartsalon/themes/fonts';
import { COLORS } from '@smartsalon/themes/colors';
import { normalize } from '@smartsalon/utils/dimenssion';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  textInputStyle: {
    flex: 1,
    color: COLORS.BLACK,
    padding: normalize(0),
    height: normalize(38),
    fontSize: normalize(17),
    fontFamily: FONTS.MEDIUM,
    paddingHorizontal: normalize(12),
  },
  textInputContainer: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: normalize(56),
    borderRadius: normalize(12),
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: normalize(15),
    marginBottom: 20,
  },
});

export { styles };