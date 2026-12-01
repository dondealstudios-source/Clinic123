insert into treatments (id, slug, name, subcategories, sort_order) values
  ('clinic-skin-nail', 'skin-and-nail-care', 'Skin and Nail Care',
    array['Acne (pimples)', 'Pigmentation', 'Warts', 'Skin tags', 'Eczema', 'Psoriasis', 'Vitiligo', 'Skin allergies', 'Keloids', 'Nail concerns'], 10),
  ('clinic-hair-scalp', 'hair-and-scalp-care', 'Hair and Scalp Care',
    array['Hair loss (alopecia)', 'Dandruff', 'Platelet-rich plasma (PRP)', 'Hair boosters', 'Hair transplantation'], 20),
  ('clinic-skin-procedures', 'skin-procedures', 'Skin Procedures',
    array['Cautery (RF and EC)', 'Comedone extraction', 'Chemical peels', 'Party peels', 'Microdermabrasion', 'Derma roller', 'Skin polishing', 'Hydra facial', 'Oxy facial', 'Microblading', 'Micropigmentation', 'Skin boosters', 'Ear piercing', 'Phototherapy'], 30),
  ('clinic-laser', 'laser-treatments', 'Laser and Scar Treatments',
    array['Laser hair reduction', 'Q-switched laser for pigmentation', 'Tattoo removal', 'Laser toning', 'Acne scar treatment (CO2 laser and microneedling RF)', 'Stretch mark treatment'], 40),
  ('clinic-surgery', 'dermatologic-surgery', 'Dermatologic Surgery',
    array['Lipoma excision', 'Sebaceous cyst excision', 'Earlobe repair', 'Mole removal'], 50),
  ('clinic-ageing', 'anti-ageing-treatments', 'Anti-Ageing Treatments',
    array['Radiofrequency (RF)', 'High-intensity focused ultrasound (HIFU)', 'Botox', 'Fillers', 'Threads'], 60)
on conflict do nothing;
