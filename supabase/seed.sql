-- ManyHands — seed the 9 prototype campaigns as real, live rows.
-- Run this once in the Supabase SQL editor, after schema.sql.
-- owner_id is left null (platform-owned seed data, not tied to a real user).

insert into campaigns (slug, title, category, category_label, location, icon, goal, raised, donors, organizer, relation, summary, story, status) values
('amara-surgery', 'Help Amara get the surgery she needs', 'medical', 'Medical', 'Nairobi, Kenya', '🩺', 18000, 13420, 284, 'Faith Njeri', 'Family friend',
 $$Amara is 9 and needs a second heart surgery that her family can't cover alone.$$,
 $$Amara was born with a heart condition that her family has fought since day one. After a successful first surgery two years ago, doctors at Kenyatta National Hospital say a second procedure is needed before she turns 10 — and the window is closing. Her parents have used their savings and sold what they could. This fund covers the surgery, post-op care, and the months of recovery that follow. Every contribution, large or small, gets her closer to the operating table.$$,
 'live'),

('mathare-floods', 'Rebuild after the Mathare floods', 'emergency', 'Emergency', 'Nairobi, Kenya', '🌧️', 40000, 31800, 612, 'Mathare Relief Collective', 'Community organizer',
 $$Flash floods displaced 40+ families last week. This fund covers emergency shelter, food, and rebuilding materials.$$,
 $$Heavy rains overflowed the river running through Mathare Valley, sweeping through homes built close to the bank. Over 40 families lost roofs, bedding, and in some cases everything they owned. Local organizers are coordinating temporary shelter and are now raising funds to help families rebuild with flood-resistant materials before the next rains arrive. Funds are released directly to verified households through the organizing collective.$$,
 'live'),

('firstgen-university', 'Send 12 first-gen students to university', 'education', 'Education', 'Kisumu, Kenya', '🎓', 24000, 9150, 158, 'Lake Scholars Program', 'Nonprofit organizer',
 $$Covering first-year tuition and books for 12 students who are the first in their families to attend university.$$,
 $$Every one of these 12 students earned a university place on merit. None of their families can cover first-year tuition on their own. The Lake Scholars Program has run for four years, matching donor support directly to tuition invoices and publishing a report at the end of every term so supporters can see exactly where the money went.$$,
 'live'),

('grandma-wanjiru', 'Celebrate the life of Grandma Wanjiru', 'memorial', 'Memorial', 'London, UK · for family in Nyeri, Kenya', '🕊️', 8000, 7640, 211, 'The Wanjiru Family', 'Grandchild',
 $$Honoring our grandmother with a funeral at home in Nyeri, and a scholarship in her name.$$,
 $$Grandma Wanjiru raised five children and put all of them through school on a teacher's salary. She passed peacefully last month, and her grandchildren — now scattered across three continents — are pooling resources to bring her home to Nyeri for burial and to start a small scholarship fund for girls in her village, as she always said she wanted to.$$,
 'live'),

('mathare-kitchen', 'A community kitchen for Mathare Valley', 'community', 'Community', 'Nairobi, Kenya', '🍲', 15000, 12990, 340, 'Mathare Community Kitchen', 'Community organizer',
 $$Building a permanent kitchen that serves 300 hot meals a day to families and elders.$$,
 $$For three years, volunteers have cooked meals over open fires in a borrowed yard. This fund covers a proper kitchen structure, cookware, and a water connection — turning a daily improvisation into something that can run for the next decade, rain or not.$$,
 'live'),

('street-dogs-mombasa', 'Shelter and vaccinate 200 street dogs', 'animals', 'Animals', 'Mombasa, Kenya', '🐾', 10000, 4210, 97, 'Coast Animal Rescue', 'Registered shelter',
 $$A rabies vaccination and shelter drive for Mombasa's street dog population.$$,
 $$Coast Animal Rescue runs the only shelter on this stretch of coastline. This drive funds vaccines, basic shelter repairs, and a spay-and-neuter clinic that keeps both the dog population and the disease risk to the community under control.$$,
 'live'),

('eldoret-youth-fc', 'Send the Eldoret Youth FC to Nationals', 'sports', 'Sports', 'Eldoret, Kenya', '⚽', 6000, 5800, 164, 'Coach Peter Kiptoo', 'Team coach',
 $$Covering travel, kit, and accommodation for 18 players heading to the national youth finals.$$,
 $$This under-16 team went undefeated in the Rift Valley region and qualified for Nationals for the first time in the club's history. None of the families can cover the bus fare and accommodation for a week away. Every shilling raised goes straight to travel and lodging — the club publishes receipts after the trip.$$,
 'live'),

('afrofuturist-film', 'Fund an Afrofuturist short film', 'creative', 'Creative projects', 'Lagos, Nigeria', '🎬', 20000, 6700, 89, 'Tega Oyibo', 'Filmmaker',
 $$A 20-minute short exploring a Lagos 100 years from now, shot entirely with a local crew.$$,
 $$This is a fully independent production with an all-Nigerian cast and crew. Funds cover production days, a composer, and festival submission fees. Backers at every tier get early access to the finished film before it goes to festivals.$$,
 'live'),

('turkana-solar-grid', 'A solar micro-grid for 40 homes in Turkana', 'business', 'Business support', 'Turkana, Kenya', '☀️', 35000, 21500, 203, 'Turkana Energy Cooperative', 'Community cooperative',
 $$A donation-funded solar micro-grid bringing reliable power to 40 off-grid households.$$,
 $$This is a donation campaign, not an investment — no financial return attaches to a contribution. The cooperative will own and maintain the grid once built, with a transparent fee structure to cover long-term maintenance. Early funding covers panels, batteries, and the first wiring phase.$$,
 'live');
