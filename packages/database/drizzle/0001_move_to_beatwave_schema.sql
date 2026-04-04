CREATE SCHEMA IF NOT EXISTS "beatwave";
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'user'
 ) THEN
  ALTER TABLE "public"."user" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'verification'
 ) THEN
  ALTER TABLE "public"."verification" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'account'
 ) THEN
  ALTER TABLE "public"."account" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'session'
 ) THEN
  ALTER TABLE "public"."session" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'Artists'
 ) THEN
  ALTER TABLE "public"."Artists" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'Albuns'
 ) THEN
  ALTER TABLE "public"."Albuns" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'Tracks'
 ) THEN
  ALTER TABLE "public"."Tracks" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'follows'
 ) THEN
  ALTER TABLE "public"."follows" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'ratings'
 ) THEN
  ALTER TABLE "public"."ratings" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'logs'
 ) THEN
  ALTER TABLE "public"."logs" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'favorites'
 ) THEN
  ALTER TABLE "public"."favorites" SET SCHEMA "beatwave";
 END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 IF EXISTS (
  SELECT 1
  FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'tracks_order'
 ) THEN
  ALTER TABLE "public"."tracks_order" SET SCHEMA "beatwave";
 END IF;
END $$;
