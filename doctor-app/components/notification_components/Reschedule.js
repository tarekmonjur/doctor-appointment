import React, { useEffect, useState, memo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import Modal from 'react-native-modal';
import DoctorAppointment from './../explore_components/doctorprofile_components/doctorappointmentbottom/DoctorApppointment';
import Global_Styles from '../../utils/Global_Styles';
import { Ionicons } from '@expo/vector-icons';
import { setBooking, useGetDoctorDetailsQuery } from './../../store/slices';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import {
  AlertNotification,
  ALERT_DIALOG,
  ALERT_WARNING,
  ALERT_DANGER,
  ALERT_TOAST,
  ALERT_SUCCESS,
} from './../AlertNotification';

const Reschedule = ({ isVisible, onClose, item }) => {
  const dispatch = useDispatch();

  const { data, isLoading } = useGetDoctorDetailsQuery({
    id: item?.doctor_id || 'UcdN5WY2JQdSzVK6cOXtIcAlA2n1',
    params: {},
  });

  useEffect(() => {
    dispatch(
      setBooking({
        service: { service_id: 2424234 },
      }),
    );
  }, []);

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
    <>
      <Modal
        isVisible={isVisible}
        onBackdropPress={onClose}
        style={styles.bottomModal}
      >
        <View
          style={{
            ...styles.modalContent,
            ...{ height: isLoading ? '20%' : '90%' },
          }}
        >
          <AlertNotificationRoot
            colors={[
              {
                card: 'white',
                label: 'black',
                warning: Global_Styles.PrimaryColour,
              },
            ]}
          >
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons
                name="close-outline"
                size={28}
                color={'white'}
              ></Ionicons>
            </TouchableOpacity>
            <View style={styles.doctorInfoContainer}>
              {/* <Image source={doctorImage} style={styles.doctorImage} /> */}
              <Text style={styles.doctorName}>Doctor name1</Text>
            </View>
            <DoctorAppointment
            isLoading={isLoading}
            doctor={{ ...(item?.doctor || {}), ...data }}
            onReschedule={handleReschedule}
          />
          </AlertNotificationRoot>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  bottomModal: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    flexDirection: 'row',
    height: '20%',
    backgroundColor: 'white',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
    paddingTop: 10,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 15,
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    color: 'white',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  doctorInfoContainer: {
    backgroundColor: Global_Styles.PrimaryColour, // Example background color
    paddingTop: 30,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    borderBottomEndRadius: 40,
    borderBottomLeftRadius: 40,
    bottom: 10,
  },
  doctorImage: {
    width: 80,
    height: 80,
    borderRadius: 30,
    marginBottom: 20,
    backgroundColor: 'white',
    padding: 40,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'white',
  },
  ratingContainer: {
    flex: 1,
    // position: 'relative',
    // width: '100%',
    // alignItems: 'center',
    // paddingHorizontal: 20,
  },
  reviewInput: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 20,
    width: '100%',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  submitButton: {
    backgroundColor: Global_Styles.PrimaryColour,
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 20,
    marginBottom: 30,
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default memo(Reschedule);
