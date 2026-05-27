-- SQL Script to set up the HR Management Database in Supabase

-- 1. Departments Table
CREATE TABLE IF NOT EXISTS departamentet (
  departamenti_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  emri_departamentit TEXT NOT NULL,
  lokacioni TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Employees Table
CREATE TABLE IF NOT EXISTS punonjesit (
  punonjesi_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  emri TEXT NOT NULL,
  mbiemri TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  roli_pozicioni TEXT NOT NULL,
  departamenti_id UUID REFERENCES departamentet(departamenti_id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Projects Table
CREATE TABLE IF NOT EXISTS projektet (
  projekti_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  emri_projektit TEXT NOT NULL,
  data_fillimit DATE NOT NULL,
  data_perfundimit DATE,
  buxheti DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Employee Projects (Many-to-Many Relationship)
CREATE TABLE IF NOT EXISTS punonjes_projekt (
  punonjesi_id UUID REFERENCES punonjesit(punonjesi_id) ON DELETE CASCADE,
  projekti_id UUID REFERENCES projektet(projekti_id) ON DELETE CASCADE,
  oret_e_punes_ne_jave INTEGER DEFAULT 40,
  PRIMARY KEY (punonjesi_id, projekti_id)
);

-- 5. Payroll Table
CREATE TABLE IF NOT EXISTS pagat (
  paga_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  punonjesi_id UUID REFERENCES punonjesit(punonjesi_id) ON DELETE CASCADE,
  muaji INTEGER NOT NULL CHECK (muaji >= 1 AND muaji <= 12),
  viti INTEGER NOT NULL,
  paga_baze DECIMAL(10, 2) NOT NULL,
  bonuse DECIMAL(10, 2) DEFAULT 0.00,
  zbritje_taksa DECIMAL(10, 2) DEFAULT 0.00,
  paga_neto DECIMAL(10, 2) GENERATED ALWAYS AS (paga_baze + bonuse - zbritje_taksa) STORED,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(punonjesi_id, muaji, viti)
);

-- Insert Dummy Data for Testing (Optional)
INSERT INTO departamentet (emri_departamentit, lokacioni) VALUES
('Burimet Njerëzore', 'Tiranë, Zyra Qendrore'),
('Teknologjia e Informacionit', 'Tiranë, Kulla 2'),
('Financa', 'Tiranë, Zyra Qendrore');

-- Note: To insert dummy employees, you need to copy the generated UUIDs from departamentet.
