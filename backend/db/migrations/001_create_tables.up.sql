CREATE TABLE coaches (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  sport TEXT NOT NULL,
  bio TEXT,
  experience_years INTEGER NOT NULL DEFAULT 0,
  hourly_rate DOUBLE PRECISION NOT NULL,
  location TEXT NOT NULL,
  image_url TEXT,
  rating DOUBLE PRECISION DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  sport TEXT NOT NULL,
  event_date TIMESTAMP NOT NULL,
  location TEXT NOT NULL,
  max_participants INTEGER,
  current_participants INTEGER DEFAULT 0,
  price DOUBLE PRECISION NOT NULL DEFAULT 0,
  image_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE marketplace_items (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  price DOUBLE PRECISION NOT NULL,
  condition TEXT NOT NULL,
  seller_name TEXT NOT NULL,
  location TEXT NOT NULL,
  image_url TEXT,
  sold BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE bookings (
  id BIGSERIAL PRIMARY KEY,
  coach_id BIGINT NOT NULL REFERENCES coaches(id),
  athlete_name TEXT NOT NULL,
  athlete_email TEXT NOT NULL,
  booking_date TIMESTAMP NOT NULL,
  duration_hours INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_coaches_sport ON coaches(sport);
CREATE INDEX idx_events_sport ON events(sport);
CREATE INDEX idx_events_date ON events(event_date);
CREATE INDEX idx_marketplace_category ON marketplace_items(category);
CREATE INDEX idx_marketplace_sold ON marketplace_items(sold);
