import React, { useState } from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import './Bookings.css';
import { CURRENCY_SYMBOL } from './../../types/const';
import ConfirmModal from '../common/ConfirmModal';
import Loading from './../common/Loading';
import Reschedule from './Reschedule';
import { useUpdateBookingMutation } from './../../store/slices';
import { formatTime } from './../../lib/utils';

const BookingCard = ({ booking }) => {
  const [confirm, setConfirm] = useState({
    title: '',
    open: false,
    reschedule: false,
  });
  const [updateBooking, updateBookingResult] = useUpdateBookingMutation();
  let buttonAction = null;

  const isExpireDate = (bookingDate) => {
    const now = new Date();
    const today = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    );
    bookingDate = new Date(bookingDate);
    return bookingDate.toISOString() < today.toISOString();
  };

  const handleBooking = (action) => {
    const payload = {
      id: booking?.booking_id,
      data: {
        status: action,
      },
    };
    updateBooking(payload);
    setConfirm({ open: false });
  };

  switch (booking?.status) {
    case 'pending':
      if (isExpireDate(booking?.date)) {
        buttonAction = () => (
          <Button
            variant="primary"
            className="mx-2"
            size="sm"
            onClick={() =>
              setConfirm({
                open: true,
                title: 'Reschedule Booking',
                children: 'Are you sure want to reschedule this booking?',
                confirmButton: 'Yes, Reschedule',
                onConfirm: () => setConfirm({ open: false, reschedule: true }),
              })
            }
          >
            <Loading
              loading={
                updateBookingResult?.isLoading &&
                updateBookingResult.originalArgs?.data?.action === 'reschedule'
              }
            >
              Reschedule
            </Loading>
          </Button>
        );
      } else {
        buttonAction = () => (
          <Button
            variant="primary"
            className="mx-2"
            size="sm"
            onClick={() =>
              setConfirm({
                open: true,
                title: 'Confirm Booking',
                body: 'Are you sure want to confirm this booking?',
                confirmButton: 'Yes, Confirm',
                onConfirm: () => handleBooking('confirm'),
              })
            }
          >
            <Loading
              loading={
                updateBookingResult?.isLoading &&
                updateBookingResult.originalArgs?.data?.action === 'confirm'
              }
            >
              Confirm
            </Loading>
          </Button>
        );
      }
      break;
    case 'confirmed':
      buttonAction = () => (
        <Button
          variant="primary"
          className="mx-2"
          size="sm"
          onClick={() =>
            setConfirm({
              open: true,
              title: 'Reschedule Booking',
              confirmButton: 'Yes, Reschedule',
              children: 'Are you sure want to reschedule this booking?',
              onConfirm: () => setConfirm({ open: false, reschedule: true }),
            })
          }
        >
          <Loading
            loading={
              updateBookingResult?.isLoading &&
              updateBookingResult.originalArgs?.data?.action === 'cancel'
            }
          >
            Reschedule
          </Loading>
        </Button>
      );
      break;
    default:
      buttonAction = null;
  }

  return (
    <Card className="mb-3" style={{ width: '100%' }}>
      {confirm?.reschedule ? (
        <Reschedule booking={booking}></Reschedule>
      ) : (
        <ConfirmModal {...confirm} onClose={() => setConfirm({ open: false })}>
          {confirm?.children}
        </ConfirmModal>
      )}

      <Card.Body>
        <Row>
          <Col xs={8}>
            <Card.Title className="card-title">
              {booking?.customer.display_name}
            </Card.Title>
            <Card.Text className="card-text">
              {booking.date},{' '}
              <span className="text-capitalize">{booking?.slot?.day}</span>,{' '}
              {formatTime(booking?.slot?.start_time)} -{' '}
              {formatTime(booking?.slot?.end_time)}
            </Card.Text>
            <Card.Text className="card-text">
              {booking?.service?.name} - ({CURRENCY_SYMBOL}
              {booking?.service?.price_amount})
            </Card.Text>
          </Col>
          <Col xs={4} className="text-right">
            {buttonAction && buttonAction()}
            {['pending', 'confirm'].includes(booking?.status) && (
              <Button
                variant="danger"
                size="sm"
                onClick={() =>
                  setConfirm({
                    open: true,
                    type: 'danger',
                    title: 'Cancel Booking',
                    confirmButton: 'Yes, Cancel',
                    body: 'Are you sure want to cancel this booking?',
                    onConfirm: () => handleBooking('cancel'),
                  })
                }
              >
                <Loading
                  loading={
                    updateBookingResult?.isLoading &&
                    updateBookingResult.originalArgs?.data?.action === 'cancel'
                  }
                >
                  Cancel
                </Loading>
              </Button>
            )}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default BookingCard;
