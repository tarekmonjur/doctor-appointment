import React, { useEffect, useState } from 'react';
import { Container, Nav, Tab, Card, Button, Row, Col } from 'react-bootstrap';
import './Bookings.css';
import { CURRENCY_SYMBOL } from './../../types/const';
import Loader from './../common/Loader';
import Loading from './../common/Loading';
import { useGetBookingsQuery } from './../../store/slices';

const Bookings = () => {
  const [key, setKey] = useState('upcoming');
  const [bookings, setBookings] = useState({
    upcoming: [],
    pending: [],
    completed: [],
    canceled: [],
  });
  const { data, isLoading } = useGetBookingsQuery({});

  useEffect(() => {
    if (data) {
      const upcoming = data.filter((item) => item?.status === 'confirmed');
      const pending = data.filter((item) => item?.status === 'pending');
      const completed = data.filter((item) => item?.status === 'completed');
      const canceled = data.filter((item) => item?.status === 'canceled');
      setBookings({
        upcoming,
        pending,
        completed,
        canceled,
      });
    }
  }, [data]);

  console.log(bookings);

  return (
    <Container className="container mt-4 d-flex flex-column justify-content-center align-items-center">
      <Loader loading={isLoading} />
      <Row className="justify-content-center" style={{ width: '100%' }}>
        <Col xs={6}>
          <h1 className="mb-4">Bookings</h1>
          <p>
            See upcoming and past events booked through your event type links.
          </p>
        </Col>
      </Row>
      <Row className="justify-content-center" style={{ width: '100%' }}>
        <Col xs={8}>
          <Tab.Container
            id="bookings-tabs"
            activeKey={key}
            onSelect={(k) => setKey(k)}
          >
            <Nav variant="tabs" className="mb-3">
              <Nav.Item>
                <Nav.Link eventKey="upcoming">
                  Upcoming ({bookings?.upcoming?.length})
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="unconfirmed">
                  Unconfirmed ({bookings?.pending?.length})
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="past">
                  Past / Completed ({bookings?.completed?.length})
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="canceled">
                  Canceled ({bookings?.canceled?.length})
                </Nav.Link>
              </Nav.Item>
            </Nav>
            <Tab.Content>
              <Tab.Pane eventKey="upcoming">
                {bookings?.upcoming?.length > 0 ? (
                  bookings?.upcoming.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))
                ) : (
                  <NoBookingsMessage title="upcoming" />
                )}
              </Tab.Pane>
              <Tab.Pane eventKey="unconfirmed">
                {bookings?.pending?.length > 0 ? (
                  bookings?.pending.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))
                ) : (
                  <NoBookingsMessage title="unconfirmed" />
                )}
              </Tab.Pane>
              <Tab.Pane eventKey="past">
                {bookings?.completed?.length > 0 ? (
                  bookings?.completed.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))
                ) : (
                  <NoBookingsMessage title="completed" />
                )}
              </Tab.Pane>
              <Tab.Pane eventKey="canceled">
                {bookings?.canceled?.length > 0 ? (
                  bookings?.canceled.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))
                ) : (
                  <NoBookingsMessage title="canceled" />
                )}
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </Col>
      </Row>
    </Container>
  );
};

const NoBookingsMessage = ({ title }) => (
  <Card
    className="text-center p-4"
    style={{ minHeight: '300px', minWidth: '400px' }}
  >
    <Card.Body>
      <Card.Title>No {title} bookings</Card.Title>
      <Card.Text>
        You have no {title} bookings. As soon as someone books a time with you
        it will show up here.
      </Card.Text>
    </Card.Body>
  </Card>
);

const BookingCard = ({ booking }) => (
  <Card className="mb-3" style={{ width: '100%' }}>
    <Card.Body>
      <Row>
        <Col xs={8}>
          <Card.Title className="card-title">
            {booking?.customer.display_name}
          </Card.Title>
          <Card.Text className="card-text">
            {booking.date},{' '}
            <span className="text-capitalize">{booking?.slot?.day}</span>,{' '}
            {booking?.slot?.start_time} - {booking?.slot?.end_time}
          </Card.Text>
          <Card.Text className="card-text">
            {booking?.service?.name} - ({CURRENCY_SYMBOL}
            {booking?.service?.price_amount})
          </Card.Text>
        </Col>
        <Col xs={4} className="text-right">
          <Button variant="primary" className="mx-2" size="sm">
            Reschedule
          </Button>
          <Button variant="danger" size="sm">
            Cancel
          </Button>
        </Col>
      </Row>
    </Card.Body>
  </Card>
);

export default Bookings;
