CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"accountId" text NOT NULL,
	"providerId" text NOT NULL,
	"userId" text NOT NULL,
	"accessToken" text,
	"refreshToken" text,
	"idToken" text,
	"accessTokenExpiresAt" timestamp,
	"refreshTokenExpiresAt" timestamp,
	"scope" text,
	"password" text,
	"createdAt" timestamp NOT NULL,
	"updatedAt" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Albuns" (
	"id" text PRIMARY KEY NOT NULL,
	"id_spotify" varchar(255),
	"artist_id" varchar(255) NOT NULL,
	"cover" varchar(255) NOT NULL,
	"tracks_count" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"name" varchar(255) NOT NULL,
	"release_date" varchar(255),
	"artists" text[] NOT NULL,
	"tags" text[] NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Artists" (
	"id" text PRIMARY KEY NOT NULL,
	"id_spotify" varchar(255),
	"name" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "favorites" (
	"id" uuid PRIMARY KEY NOT NULL,
	"id_user" text NOT NULL,
	"id_album" text NOT NULL,
	"position" smallint,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "follows" (
	"id_following" text NOT NULL,
	"id_follower" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "follows_id_following_id_follower_pk" PRIMARY KEY("id_following","id_follower")
);
--> statement-breakpoint
CREATE TABLE "ratings" (
	"id" uuid PRIMARY KEY NOT NULL,
	"id_album" text NOT NULL,
	"id_user" text NOT NULL,
	"rating" double precision NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "logs" (
	"id" uuid PRIMARY KEY NOT NULL,
	"id_album" text NOT NULL,
	"id_user" text NOT NULL,
	"review" varchar(500),
	"rating" double precision,
	"listened_at" date NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"expiresAt" timestamp NOT NULL,
	"token" text NOT NULL,
	"createdAt" timestamp NOT NULL,
	"updatedAt" timestamp NOT NULL,
	"ipAddress" text,
	"userAgent" text,
	"userId" text NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "Tracks" (
	"id" text PRIMARY KEY NOT NULL,
	"id_spotify" varchar(255),
	"id_album" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"artists" text[] NOT NULL,
	"duration" integer NOT NULL,
	"position_original" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tracks_order" (
	"id" uuid PRIMARY KEY NOT NULL,
	"id_album" text NOT NULL,
	"id_user" text NOT NULL,
	"track_ids" text[] NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"emailVerified" boolean NOT NULL,
	"image" text,
	"createdAt" timestamp NOT NULL,
	"updatedAt" timestamp NOT NULL,
	"username" text,
	"displayUsername" text,
	CONSTRAINT "user_email_unique" UNIQUE("email"),
	CONSTRAINT "user_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expiresAt" timestamp NOT NULL,
	"createdAt" timestamp,
	"updatedAt" timestamp
);
--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Albuns" ADD CONSTRAINT "Albuns_artist_id_Artists_id_fk" FOREIGN KEY ("artist_id") REFERENCES "public"."Artists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "public"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "follows" ADD CONSTRAINT "follows_id_following_user_id_fk" FOREIGN KEY ("id_following") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "follows" ADD CONSTRAINT "follows_id_follower_user_id_fk" FOREIGN KEY ("id_follower") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ratings" ADD CONSTRAINT "ratings_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "public"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ratings" ADD CONSTRAINT "ratings_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logs" ADD CONSTRAINT "logs_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "public"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logs" ADD CONSTRAINT "logs_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Tracks" ADD CONSTRAINT "Tracks_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "public"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tracks_order" ADD CONSTRAINT "tracks_order_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "public"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tracks_order" ADD CONSTRAINT "tracks_order_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "favorites_id_user_id_album_key" ON "favorites" USING btree ("id_user","id_album");--> statement-breakpoint
CREATE UNIQUE INDEX "favorites_id_user_position_key" ON "favorites" USING btree ("id_user","position");--> statement-breakpoint
CREATE UNIQUE INDEX "ratings_id_user_id_album_key" ON "ratings" USING btree ("id_user","id_album");--> statement-breakpoint
CREATE INDEX "logs_id_album_created_at_idx" ON "logs" USING btree ("id_album","created_at");--> statement-breakpoint
CREATE INDEX "logs_id_user_created_at_idx" ON "logs" USING btree ("id_user","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "tracks_order_id_user_id_album_key" ON "tracks_order" USING btree ("id_user","id_album");