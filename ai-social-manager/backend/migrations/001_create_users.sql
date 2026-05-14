-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE user_plan AS ENUM ('starter', 'growth', 'pro');
CREATE TYPE business_type AS ENUM ('restaurant', 'boutique', 'salon', 'property', 'electronics', 'other');
CREATE TYPE brand_tone AS ENUM ('professional', 'funny', 'inspirational', 'casual');
CREATE TYPE language_preference AS ENUM ('urdu', 'english', 'mix');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password TEXT NOT NULL,
    name VARCHAR(255),
    phone VARCHAR(20),
    plan user_plan DEFAULT 'starter',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE businesses (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type business_type DEFAULT 'other',
    city VARCHAR(100),
    logo_url TEXT,
    primary_color VARCHAR(20),
    secondary_color VARCHAR(20),
    tone brand_tone DEFAULT 'professional',
    language_pref language_preference DEFAULT 'english',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_businesses_user_id ON businesses(user_id);
