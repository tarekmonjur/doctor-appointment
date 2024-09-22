import { ALERT_TYPE, Dialog, Toast } from 'react-native-alert-notification';

export function AlertNotification({
  title,
  textBody,
  variant,
  type,
  button,
  onPress,
  onShow,
  onHide,
  autoClose = true,
}) {
  switch (variant) {
    case AlertVarient.DIALOG:
      Dialog.show({
        type: type ?? ALERT_TYPE.SUCCESS,
        title,
        textBody,
        button,
        onPressButton: () => {
          if (button && button.toLocaleLowerCase() === 'close') {
            Dialog.hide();
          }
          if (onPress) {
            onPress();
          }
        },
        onHide,
        autoClose,
        onShow,
      });
      break;
    case AlertVarient.TOAST:
      Toast.show({
        type: type ?? ALERT_TYPE.SUCCESS,
        title,
        textBody,
        onPress: () => {
          if (button && button.toLocaleLowerCase() === 'close') {
            Dialog.hide();
          }
          if (onPress) {
            onPress();
          }
        },
        onHide,
        autoClose,
      });
      break;
    default:
      Toast.show({
        type: type ?? ALERT_TYPE.SUCCESS,
        title,
        textBody,
        onPress: () => {
          if (button && button.toLocaleLowerCase() === 'close') {
            Dialog.hide();
          }
          if (onPress) {
            onPress();
          }
        },
        onHide,
        autoClose,
      });
      break;
  }
}
