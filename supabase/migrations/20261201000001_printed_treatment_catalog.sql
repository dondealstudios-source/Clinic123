-- Update the clinic's seeded categories. Keep their IDs, URLs, images, and publication settings.
update treatments as treatment
set subcategories = catalog.subcategories
from (values
  ('clinic-skin-nail', array[
    'Pimples', 'Pigmentation', 'Warts', 'Skin tags', 'Eczema', 'Psoriasis',
    'Vitiligo', 'Allergies', 'Keloids', 'Other skin problems'
  ]),
  ('clinic-hair-scalp', array['Hair fall (alopecia)', 'Dandruff']),
  ('clinic-skin-procedures', array[
    'Cautery (RF & EC)', 'Comedone extraction', 'Chemical peel', 'Party peel',
    'Microdermabrasion', 'Derma roller', 'Skin polishing', 'Hydra facial',
    'Oxy facial', 'Microblading', 'Micropigmentation', 'PRP', 'Skin boosters',
    'Hair boosters', 'Ear piercing', 'Phototherapy'
  ]),
  ('clinic-laser', array[
    'Permanent hair reduction', 'Pigmentation (Q-switched)', 'Tattoo removal',
    'Laser toning', 'Acne scars (CO2 MNRF)', 'Stretch marks (striae)'
  ]),
  ('clinic-surgery', array[
    'Lipoma excision', 'Sebaceous cyst excision', 'Earlobe repair (lobuloplasty)',
    'Mole removal', 'Hair transplantation'
  ]),
  ('clinic-ageing', array['RF', 'HIFU', 'Botox'])
) as catalog(id, subcategories)
where treatment.id = catalog.id;

insert into treatments (id, slug, name, subcategories, sort_order)
values (
  'clinic-specialties', 'specialties', 'Specialties',
  array['Skin', 'Nail', 'Hair', 'Leprosy', 'Sexually transmitted diseases'], 5
)
on conflict do nothing;
