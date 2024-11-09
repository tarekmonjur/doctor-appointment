import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import DoctorAppointment from './../explore_components/doctorprofile_components/doctorappointmentbottom/DoctorApppointment';
import Global_Styles from '../../utils/Global_Styles';
import { Ionicons } from '@expo/vector-icons';
import {
  setBooking,
  useGetDoctorDetailsQuery,
  useGetBookingQuery,
} from './../../store/slices';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import {
  AlertNotification,
  ALERT_DIALOG,
  ALERT_WARNING,
  ALERT_DANGER,
  ALERT_TOAST,
  ALERT_SUCCESS,
} from './../AlertNotification';

const RescheduleBooking = ({ item, onClose }) => {
  const dispatch = useDispatch();

  const { data: doctor, isLoading: doctorLoading } = useGetDoctorDetailsQuery({
    id: item?.doctor_id,
    params: {},
  });
  const { data: booking, isLoading: bookingLoading } = useGetBookingQuery(
    item?.booking_id,
  );

  useEffect(() => {
    if (booking?.booking_id) {
      console.log('booking', booking?.date, booking?.slot);
      dispatch(
        setBooking({
          ...booking,
          date: new Date(booking?.date).getDate(),
        }),
      );
    }
  }, [booking]);

  const handleReschedule = (bookingPayload) => {
    console.log(bookingPayload);
    AlertNotification({
      title: 'test.',
      textBody: 'Please select a service.',
      variant: ALERT_DIALOG,
      type: ALERT_WARNING,
      button: 'Close',
    });
  };

  return (
    <View style={{...styles.modalContent, height: doctorLoading || bookingLoading ? '20%' : '90%'}}>
      <AlertNotificationRoot
        colors={[
          {
            card: 'white',
            label: 'black',
            warning: Global_Styles.PrimaryColour,
          },
        ]}
      >
        <View style={styles.modalHeader}>
          <View style={styles.doctorInfoContainer}>
            <Text style={styles.doctorName}>{doctor?.display_name}</Text>
            <Text style={styles.designation}>
              {doctor?.expertiseList?.join(', ') || doctor?.title}
            </Text>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close-outline" size={28} color={'white'}></Ionicons>
          </TouchableOpacity>
        </View>

        <DoctorAppointment
          isLoading={doctorLoading || bookingLoading}
          doctor={{ ...(item?.doctor || {}), ...doctor }}
          onReschedule={handleReschedule}
        />
      </AlertNotificationRoot>
    </View>
  );
};

const Reschedule = ({ onClose, item }) => {
  return (
    <Modal transparent={true} animationType="slide">
      <View style={styles.modalContainer}>
        <RescheduleBooking item={item} onClose={onClose} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
    margin: 0,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    elevation: 10,
    flexDirection: 'row',
    height: '20%',
    alignItems: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Global_Styles.PrimaryColour,
    paddingTop: 20,
    paddingBottom: 20,
    marginBottom: 15,
    height: 90,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 15,
    zIndex: 1,
  },
  doctorInfoContainer: {
    backgroundColor: Global_Styles.PrimaryColour, // Example background color
    paddingTop: 20,
    width: 'auto',
    alignItems: 'center',
  },
  doctorName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: 'white',
  },
  designation: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
});

export default Reschedule;
