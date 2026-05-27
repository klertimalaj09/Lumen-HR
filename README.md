# Enterprise HR Management System

Një platformë "Enterprise" për menaxhimin e aseteve njerëzore, financave operacionale dhe projekteve të korporatës. E ndërtuar për saktësi, performancë, dhe me një estetikë luksoze, platforma mbledh në një vend të vetëm gjithçka që i duhet një kompanie moderne.

## Karakteristikat Kryesore
- **Pasqyra Qendrore (Dashboard):** Metrika dinamike dhe raporte vizuale për buxhetet dhe stafet aktive, që lexohen direkt nga databaza në kohë reale.
- **Menaxhimi i Departamenteve & Punonjësve:** Ndërfaqe interaktive për transferime rolesh, punësime të reja dhe ristrukturime.
- **Portofoli i Projekteve:** Alokimi inteligjent i stafit dhe ndjekja rigoroze e buxheteve për çdo projekt.
- **Financat & Listë-pagesat:** Llogaritje automatike e pagave neto direkt nga server-i (PostgreSQL Generated Columns).
- **Siguri "Windows Hello":** Integrimi i WebAuthn për aprovimin e veprimeve kritike përmes kamerës (biometrik) ose me kod PIN `0000`.

## Teknologjitë e Përdorura
- **Frontend:** React, Vite
- **Styling:** Tailwind CSS v4, Framer Motion
- **Database & Backend:** Supabase (PostgreSQL)
- **Siguria:** Web Authentication API (WebAuthn)
- **Routing:** React Router DOM
- **Ikona:** Lucide React

## Konfigurimi dhe Instalimi

1. Klononi këtë repozitori.
2. Instaloni varësitë (dependencies):
   ```bash
   npm install
   ```
3. Krijoni një skedar `.env.local` në dosjen kryesore dhe shtoni të dhënat e Supabase:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. Nisni serverin e zhvillimit:
   ```bash
   npm run dev
   ```

## Databaza (Supabase)
Sigurohuni të ekzekutoni skriptin e gjenerimit të databazës (`database_setup.sql`) dhe skriptin e mbushjes me të dhëna (`seed_data.sql`) në panelin **SQL Editor** në Supabase. Kjo do të krijojë tabelat: `departamentet`, `punonjesit`, `projektet`, `punonjes_projekt`, dhe `pagat`.

## Deploy në Vercel
Ky projekt është gati për tu publikuar (deploy) në Vercel:
1. Sigurohuni që kodi është "push"-uar në GitHub.
2. Lidhni repozitorin tuaj në Vercel.
3. Në cilësimet e projektit në Vercel, shtoni **Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Publikoni!
