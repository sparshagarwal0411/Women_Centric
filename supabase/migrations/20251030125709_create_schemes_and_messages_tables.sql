/*
  # Create Schemes and Messages Tables

  1. New Tables
    - `schemes`
      - `id` (uuid, primary key) - Unique identifier for each scheme
      - `title` (text) - Name of the government scheme
      - `description` (text) - Detailed description of the scheme
      - `category` (text) - Business category (Manufacturing, Technology, etc.)
      - `eligibility` (text) - Eligibility criteria for the scheme
      - `funding_range` (text) - Range of funding available
      - `deadline` (text) - Application deadline
      - `state` (text) - State/region where scheme is applicable
      - `link` (text) - External link to official scheme page
      - `created_at` (timestamptz) - Timestamp of creation

    - `messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `mentor_id` (text) - ID of the mentor
      - `sender_name` (text) - Name of the message sender
      - `content` (text) - Message content
      - `is_own` (boolean) - Whether message is from current user
      - `created_at` (timestamptz) - Timestamp of message

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (schemes are public information)
    - Add policies for authenticated users to read/write messages
*/

-- Create schemes table
CREATE TABLE IF NOT EXISTS schemes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  eligibility text NOT NULL,
  funding_range text NOT NULL,
  deadline text NOT NULL,
  state text NOT NULL,
  link text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id text NOT NULL,
  sender_name text NOT NULL,
  content text NOT NULL,
  is_own boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Schemes policies (public read access)
CREATE POLICY "Anyone can view schemes"
  ON schemes
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Only authenticated users can insert schemes"
  ON schemes
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Messages policies
CREATE POLICY "Users can view all messages"
  ON messages
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert messages"
  ON messages
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Insert sample schemes data
INSERT INTO schemes (title, description, category, eligibility, funding_range, deadline, state, link) VALUES
  (
    'Stand-Up India Scheme',
    'Facilitates bank loans between ₹10 lakh and ₹1 crore to at least one SC/ST borrower and one woman borrower per bank branch for setting up greenfield enterprises.',
    'Manufacturing',
    'Women entrepreneurs, SC/ST entrepreneurs, Ages 18+ years',
    '₹10 lakh - ₹1 crore',
    'Open throughout the year',
    'All India',
    'https://www.standupmitra.in'
  ),
  (
    'Mudra Yojana for Women',
    'Provides loans up to ₹10 lakh to women entrepreneurs for non-corporate, non-farm small/micro enterprises.',
    'Retail',
    'Women entrepreneurs in non-farm sector',
    '₹50,000 - ₹10 lakh',
    'Rolling basis',
    'All India',
    'https://www.mudra.org.in'
  ),
  (
    'Mahila Udyam Nidhi Scheme',
    'Provides financial assistance to women entrepreneurs for setting up small-scale industries with project cost up to ₹10 lakh.',
    'Technology',
    'Women entrepreneurs with viable business plan',
    '₹2 lakh - ₹10 lakh',
    '31st March 2026',
    'Maharashtra',
    'https://www.smallb.in'
  ),
  (
    'Dena Shakti Scheme',
    'Provides term loans for setting up new enterprises or expanding existing ones in agriculture, manufacturing, retail, and service sectors.',
    'Agriculture',
    'Women entrepreneurs over 18 years',
    '₹50,000 - ₹20 lakh',
    'Open',
    'All India',
    'https://www.bankofbaroda.in'
  ),
  (
    'Annapurna Scheme',
    'Provides loans to women entrepreneurs in the food catering business.',
    'Services',
    'Women in food catering sector',
    'Up to ₹50,000',
    'Rolling basis',
    'All India',
    'https://www.sbi.co.in'
  ),
  (
    'Cent Kalyani Scheme',
    'Offers loans to women entrepreneurs for setting up small-scale industries without collateral.',
    'Handicrafts',
    'Women artisans and entrepreneurs',
    '₹1 lakh - ₹1 crore',
    'Open throughout the year',
    'Karnataka',
    'https://www.centralbankofindia.co.in'
  )
ON CONFLICT DO NOTHING;
