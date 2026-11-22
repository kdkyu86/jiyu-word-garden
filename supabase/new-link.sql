-- Use only if the family link was seen by someone else.
-- The old link stops working. Records are kept.
update public.jiyu_word_garden_family
set code = left(replace(
  gen_random_uuid()::text || gen_random_uuid()::text,
  '-', ''), 40);

select
  'https://kdkyu86.github.io/jiyu-word-garden/#family='
  || code as family_link
from public.jiyu_word_garden_family
order by created_at
limit 1;
