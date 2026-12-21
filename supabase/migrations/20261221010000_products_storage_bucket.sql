-- Public bucket for product photos uploaded from the admin panel.
-- Anyone can view a photo by its link; only the server (secret key) can upload or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('products', 'products', true, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;
