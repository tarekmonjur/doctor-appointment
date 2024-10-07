import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons'; // Import Ionicons from expo-icons
import FeesInformation from './FeesInformation';
import BookAppointmentButton from './BookAppointmentButton';
import { getNextDayOfWeek, formatTime } from './../../../../utils/helpers';
import { bookingSelector, setBooking } from './../../../../store/slices';

function generateDateSlot(slotDays, slots) {
  if (!slotDays?.length || !slots?.length) {
    return { months: [], dateSlots: {} };
  }

  const availableSlots = {};
  const slotDates = [];
  const months = {};
  let nextDay = 0;
  let dayIndex = 0;
  let dayRepeat = 0;
  let startDate = new Date();
  while (nextDay < 7) {
    if (!slotDays[dayIndex]) {
      dayIndex = 0;
      dayRepeat++;
      const today = new Date();
      startDate = new Date(today.setDate(today.getDate() + dayRepeat * 7));
    }
    const dayName = slotDays[dayIndex]?.toLowerCase();
    const nextDateInfo = getNextDayOfWeek(dayName, startDate);
    const daySlots = slots.filter((item) => item?.day === dayName);
    availableSlots[nextDateInfo?.day] = {
      ...nextDateInfo,
      slots: daySlots,
    };
    slotDates.push(nextDateInfo);
    months[nextDateInfo?.month_name] = nextDateInfo?.month_name;
    dayIndex++;
    nextDay++;
  }
  return { months, availableSlots, slotDates };
}

const DoctorAppointment = ({ navigation, onPressBack, doctor, isLoading }) => {
  const dispatch = useDispatch();
  const booking = useSelector(bookingSelector);
  const [slotData, setSlotData] = useState({
    months: [],
    availableSlots: {},
    slotsData: [],
    slotDates: [],
    slotParts: [],
  });

  useEffect(() => {
    const { availableSlots, months, slotDates } = generateDateSlot(
      doctor?.availability,
      doctor?.availabilitySlots,
    );

    if (availableSlots && months) {
      setSlotData({
        months: Object.values(months),
        availableSlots,
        slotsData: booking?.day
          ? [availableSlots[booking?.day] || []]
          : Object.values(availableSlots),
        slotDates: slotDates,
      });
    }
  }, [doctor?.availabilitySlots]);

  const selectSlotDate = (slotDate) => {
    const daySlots = slotData?.availableSlots[slotDate?.day];
    const slotsData = {};
    daySlots?.slots?.forEach((item) => {
      let dayPart = '';
      const hours = item?.start_time?.split(':')[0];
      if (hours < 11) {
        dayPart = 'Morning';
      }
      if (hours >= 11) {
        dayPart = 'Noon';
      }
      if (hours >= 15) {
        dayPart = 'Afternoon';
      }
      if (hours >= 18) {
        dayPart = 'Evening';
      }
      if (hours >= 21) {
        dayPart = 'Night';
      }
      slotsData[dayPart] = {
        day_part: dayPart,
      };
      if (!slotsData[dayPart]?.slots) {
        slotsData[dayPart]['slots'] = [];
      }
      slotsData[dayPart]['slots'].push(item);
    });

    setSlotData((state) => ({
      ...state,
      slotsData: Object.values(slotsData),
    }));
    dispatch(setBooking({ ...slotDate }));
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onPressBack} style={styles.backButton}>
            <Ionicons name="arrow-back-outline" size={22} />
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={{ justifyContent: 'center' }}>
            <ActivityIndicator size="small" color="black" />
          </View>
        </ScrollView>
      </View>
    );
  }

  const renderDateItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.dateItem,
        booking?.date === item?.date ? styles.dateActive : {},
      ]}
      onPress={() => selectSlotDate(item)}
    >
      <Text
        style={[
          styles.dateText,
          booking?.date === item?.date ? styles.dateActive : {},
        ]}
      >{`${item.day}\n${item.date}`}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressBack} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={22} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.monthText}>{slotData?.months?.join(', ')}</Text>
        <FlatList
          horizontal
          data={slotData?.slotDates}
          keyExtractor={(item) => item.month_name + item.date}
          renderItem={renderDateItem}
          contentContainerStyle={styles.dateList}
          showsHorizontalScrollIndicator={false}
        />

        {(slotData?.slotsData || []).map((slotItem, index) => {
          return (
            <View key={'day_part' + index}>
              <Text style={styles.slotsText}>
                {slotItem?.day_part || slotItem?.day_name} Slots
              </Text>
              <View style={styles.timeSlotsContainer}>
                {slotItem?.slots.map((slot, index) => (
                  <View key={'slot' + index} style={styles.timeSlotItem}>
                    <Text style={styles.timeSlotText}>
                      {formatTime(slot?.start_time)} -{' '}
                      {formatTime(slot?.end_time)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}

        <Text style={styles.slotsText}>Fees Information</Text>
        <FeesInformation services={doctor?.providingServices} />
      </ScrollView>
      <BookAppointmentButton
        title="Book Appointment"
        onPress={() => navigation.navigate('Payment')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 4,
    borderTopRightRadius: 65,
    borderTopLeftRadius: 65,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  backButton: {
    padding: 10,
    // backgroundColor: 'grey',
    borderRadius: 5,
  },
  backButtonText: {
    color: 'blue',
    fontSize: 16,
  },
  monthText: {
    fontSize: 18,
    fontWeight: '500',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: 'white',
  },
  dateList: {
    marginTop: 20,
    height: 55, // Adjusted height
  },
  dateItem: {
    paddingVertical: 1,
    backgroundColor: '#eee',
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    width: 60,
    borderRadius: 20,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 0,
  },
  dateText: {
    fontSize: 16,
    textAlign: 'center',
  },
  dateActive: {
    color: '#eee',
    backgroundColor: '#18A0FB',
  },
  slotsText: {
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'left',
    marginTop: 20,
  },
  timeSlotsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginHorizontal: 5,
    marginTop: 5,
  },
  timeSlotItem: {
    width: 'auto',
    margin: 5,
    padding: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    alignItems: 'center',
  },
  timeSlotText: {
    fontSize: 12,
  },
});

export default DoctorAppointment;
