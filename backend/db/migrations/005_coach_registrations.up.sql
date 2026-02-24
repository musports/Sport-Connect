CREATE TABLE coach_registrations (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  surname TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  club_description TEXT NOT NULL,
  sport TEXT NOT NULL,
  training_location TEXT NOT NULL,
  training_start_time TEXT NOT NULL,
  training_end_time TEXT NOT NULL,
  subscription_plan TEXT NOT NULL,
  subscription_amount DOUBLE PRECISION NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_payment',
  profile_picture_url TEXT,
  club_picture_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_coach_registrations_email ON coach_registrations(email);
CREATE INDEX idx_coach_registrations_status ON coach_registrations(status);
