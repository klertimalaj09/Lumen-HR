-- SQL Script to seed the database with realistic "Big Company" dummy data

-- 1. Add more Departments
INSERT INTO departamentet (emri_departamentit, lokacioni) VALUES
('Shitjet', 'Tiranë, Kulla 1'),
('Marketingu', 'Prishtinë, Zyra Rajonale'),
('Operacionet', 'Durrës, Qendra Logjistike');

-- 2. Add Employees
INSERT INTO punonjesit (emri, mbiemri, email, roli_pozicioni, departamenti_id) VALUES
('Arben', 'Hoxha', 'arben.hoxha@lumen.al', 'Drejtor i Përgjithshëm (CEO)', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Operacionet' LIMIT 1)),
('Blerina', 'Krasniqi', 'blerina.krasniqi@lumen.al', 'Menaxhere e Burimeve Njerëzore', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Burimet Njerëzore' LIMIT 1)),
('Dritan', 'Leka', 'dritan.leka@lumen.al', 'Kryeinxhinier Softuerësh', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Teknologjia e Informacionit' LIMIT 1)),
('Ermal', 'Kola', 'ermal.kola@lumen.al', 'Zhvillues Frontend', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Teknologjia e Informacionit' LIMIT 1)),
('Fatbardha', 'Gashi', 'fatbardha.gashi@lumen.al', 'Zhvilluese Backend', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Teknologjia e Informacionit' LIMIT 1)),
('Genc', 'Abazi', 'genc.abazi@lumen.al', 'Drejtor Financiar (CFO)', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Financa' LIMIT 1)),
('Hana', 'Qerimi', 'hana.qerimi@lumen.al', 'Kontabiliste', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Financa' LIMIT 1)),
('Ilir', 'Berisha', 'ilir.berisha@lumen.al', 'Drejtor i Shitjeve', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Shitjet' LIMIT 1)),
('Jona', 'Dervishi', 'jona.dervishi@lumen.al', 'Specialiste e Shitjeve B2B', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Shitjet' LIMIT 1)),
('Kreshnik', 'Zeka', 'kreshnik.zeka@lumen.al', 'Menaxher i Marketingut', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Marketingu' LIMIT 1)),
('Lira', 'Kelmendi', 'lira.kelmendi@lumen.al', 'Specialiste e Rrjeteve Sociale', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Marketingu' LIMIT 1)),
('Mimoza', 'Cela', 'mimoza.cela@lumen.al', 'Koordinatore e Operacioneve', (SELECT departamenti_id FROM departamentet WHERE emri_departamentit = 'Operacionet' LIMIT 1));

-- 3. Add Projects
INSERT INTO projektet (emri_projektit, data_fillimit, data_perfundimit, buxheti) VALUES
('Rinovimi i Platformës Core', '2026-01-15', '2026-08-30', 250000.00),
('Fushata Digjitale Verë 2026', '2026-04-01', '2026-07-15', 75000.00),
('Migrimi në Cloud (AWS)', '2026-02-10', '2026-11-20', 180000.00),
('Zgjerimi i Tregut në Kosovë', '2026-03-01', '2027-03-01', 500000.00);

-- 4. Assign Employees to Projects (punonjes_projekt)
INSERT INTO punonjes_projekt (punonjesi_id, projekti_id, oret_e_punes_ne_jave) VALUES
((SELECT punonjesi_id FROM punonjesit WHERE email = 'dritan.leka@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Rinovimi i Platformës Core'), 20),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'ermal.kola@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Rinovimi i Platformës Core'), 40),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'fatbardha.gashi@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Rinovimi i Platformës Core'), 40),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'fatbardha.gashi@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Migrimi në Cloud (AWS)'), 20),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'kreshnik.zeka@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Fushata Digjitale Verë 2026'), 30),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'lira.kelmendi@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Fushata Digjitale Verë 2026'), 40),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'ilir.berisha@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Zgjerimi i Tregut në Kosovë'), 25),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'jona.dervishi@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Zgjerimi i Tregut në Kosovë'), 40),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'arben.hoxha@lumen.al'), (SELECT projekti_id FROM projektet WHERE emri_projektit = 'Zgjerimi i Tregut në Kosovë'), 10);

-- 5. Payroll for the last 2 months (Month 4 and 5 of 2026)
-- Month 4
INSERT INTO pagat (punonjesi_id, muaji, viti, paga_baze, bonuse, zbritje_taksa) VALUES
((SELECT punonjesi_id FROM punonjesit WHERE email = 'arben.hoxha@lumen.al'), 4, 2026, 8500.00, 1500.00, 2200.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'blerina.krasniqi@lumen.al'), 4, 2026, 3500.00, 300.00, 750.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'dritan.leka@lumen.al'), 4, 2026, 4500.00, 500.00, 1000.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'ermal.kola@lumen.al'), 4, 2026, 2800.00, 200.00, 550.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'fatbardha.gashi@lumen.al'), 4, 2026, 3000.00, 250.00, 600.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'genc.abazi@lumen.al'), 4, 2026, 5000.00, 800.00, 1200.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'hana.qerimi@lumen.al'), 4, 2026, 2200.00, 100.00, 400.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'ilir.berisha@lumen.al'), 4, 2026, 4200.00, 1200.00, 1050.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'jona.dervishi@lumen.al'), 4, 2026, 1800.00, 600.00, 350.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'kreshnik.zeka@lumen.al'), 4, 2026, 3200.00, 400.00, 650.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'lira.kelmendi@lumen.al'), 4, 2026, 1600.00, 150.00, 280.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'mimoza.cela@lumen.al'), 4, 2026, 2000.00, 100.00, 350.00);

-- Month 5
INSERT INTO pagat (punonjesi_id, muaji, viti, paga_baze, bonuse, zbritje_taksa) VALUES
((SELECT punonjesi_id FROM punonjesit WHERE email = 'arben.hoxha@lumen.al'), 5, 2026, 8500.00, 2000.00, 2300.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'blerina.krasniqi@lumen.al'), 5, 2026, 3500.00, 0.00, 700.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'dritan.leka@lumen.al'), 5, 2026, 4500.00, 800.00, 1100.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'ermal.kola@lumen.al'), 5, 2026, 2800.00, 0.00, 500.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'fatbardha.gashi@lumen.al'), 5, 2026, 3000.00, 400.00, 650.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'genc.abazi@lumen.al'), 5, 2026, 5000.00, 500.00, 1100.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'hana.qerimi@lumen.al'), 5, 2026, 2200.00, 0.00, 380.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'ilir.berisha@lumen.al'), 5, 2026, 4200.00, 1500.00, 1150.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'jona.dervishi@lumen.al'), 5, 2026, 1800.00, 800.00, 400.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'kreshnik.zeka@lumen.al'), 5, 2026, 3200.00, 200.00, 600.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'lira.kelmendi@lumen.al'), 5, 2026, 1600.00, 300.00, 320.00),
((SELECT punonjesi_id FROM punonjesit WHERE email = 'mimoza.cela@lumen.al'), 5, 2026, 2000.00, 0.00, 330.00);
