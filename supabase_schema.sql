-- Buat tabel profiles
create table public.profiles (
  user_id uuid references auth.users not null primary key,
  plan text default 'free',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Setup Row Level Security (RLS) untuk profiles
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on profiles for select
  using ( auth.uid() = user_id );

create policy "Users can update own profile"
  on profiles for update
  using ( auth.uid() = user_id );

-- Trigger untuk insert otomatis ke profiles saat user baru register
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (user_id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- Buat tabel transactions
create table public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  tanggal text not null,
  model text not null,
  tipe text not null,
  distributor text not null,
  inter_negara text,
  harga_beli numeric not null,
  harga_jual numeric not null,
  keterangan text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Setup Row Level Security (RLS) untuk transactions
alter table public.transactions enable row level security;

create policy "Users can view own transactions"
  on transactions for select
  using ( auth.uid() = user_id );

create policy "Users can insert own transactions"
  on transactions for insert
  with check ( auth.uid() = user_id );

create policy "Users can update own transactions"
  on transactions for update
  using ( auth.uid() = user_id );

create policy "Users can delete own transactions"
  on transactions for delete
  using ( auth.uid() = user_id );
